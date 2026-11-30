import type { IncomingMessage, ServerResponse } from 'node:http'
import { liveDeployments } from '../src/data/projects.js'
import type { DeploymentHealth, DeploymentStatus } from '../src/types/deployment-health.js'

const requestTimeoutMs = 5_000
const cacheDurationMs = 60_000
const rateWindowMs = 60_000
const maxRequestsPerWindow = 30
const manualRefreshCooldownMs = 15_000
const maxConcurrentChecks = 5

let cachedResult: { expiresAt: number; projects: DeploymentHealth[]; lastUpdated: string } | null = null
let currentCheck: Promise<{ projects: DeploymentHealth[]; lastUpdated: string }> | null = null
const requestTimesByClient = new Map<string, number[]>()
const lastManualRefreshByClient = new Map<string, number>()

const classifyStatus = (status: number): DeploymentStatus => {
  if (status >= 200 && status < 300) {
    return 'LIVE'
  }

  return status === 404 ? 'OFFLINE' : 'MAINTENANCE'
}

const requestWithTimeout = async (url: string, method: 'HEAD' | 'GET') => {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), requestTimeoutMs)

  try {
    return await fetch(url, {
      method,
      redirect: 'follow',
      signal: controller.signal,
      headers: method === 'GET' ? { Range: 'bytes=0-0' } : undefined,
    })
  } finally {
    clearTimeout(timeout)
  }
}

const checkDeployment = async (deployment: (typeof liveDeployments)[number]): Promise<DeploymentHealth> => {
  let httpStatus: number | null = null
  let detail = ''
  let status: DeploymentStatus = 'MAINTENANCE'

  try {
    const configuredUrl = new URL(deployment.url)
    if (!['http:', 'https:'].includes(configuredUrl.protocol) || configuredUrl.username || configuredUrl.password) {
      throw new Error('Configured deployment URL must be an HTTP(S) URL without embedded credentials')
    }

    let response = await requestWithTimeout(deployment.url, 'HEAD')

    if ([404, 405, 501].includes(response.status)) {
      await response.body?.cancel().catch(() => undefined)
      response = await requestWithTimeout(deployment.url, 'GET')
    }

    httpStatus = response.status
    status = classifyStatus(response.status)
    detail =
      status === 'LIVE'
        ? `HTTP ${response.status} — endpoint responded successfully`
        : status === 'OFFLINE'
          ? 'HTTP 404 — deployment URL was not found'
          : `HTTP ${response.status} — endpoint returned an unsuccessful response`
    await response.body?.cancel().catch(() => undefined)
  } catch (error) {
    detail =
      error instanceof Error && error.name === 'AbortError'
        ? `Connection timed out after ${requestTimeoutMs / 1000} seconds`
        : `Connection failed: ${error instanceof Error ? error.message : 'unknown network error'}`
  }

  return {
    id: deployment.id,
    status,
    checkedAt: new Date().toISOString(),
    httpStatus,
    detail,
  }
}

const checkAllDeployments = async () => {
  const results: DeploymentHealth[] = Array(liveDeployments.length)
  let nextIndex = 0

  const workers = Array.from({ length: Math.min(maxConcurrentChecks, liveDeployments.length) }, async () => {
    while (nextIndex < liveDeployments.length) {
      const index = nextIndex
      nextIndex += 1
      results[index] = await checkDeployment(liveDeployments[index])
    }
  })

  await Promise.all(workers)
  return results
}

const getClientKey = (request: IncomingMessage) => {
  const forwardedFor = request.headers['x-forwarded-for']
  const clientIp = Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor?.split(',')[0]
  return clientIp?.trim() || 'unknown-client'
}

const getRateLimitWait = (clientKey: string, now: number) => {
  const recentRequests = (requestTimesByClient.get(clientKey) ?? []).filter((time) => now - time < rateWindowMs)

  if (recentRequests.length >= maxRequestsPerWindow) {
    requestTimesByClient.set(clientKey, recentRequests)
    return Math.ceil((rateWindowMs - (now - recentRequests[0])) / 1000)
  }

  recentRequests.push(now)
  requestTimesByClient.set(clientKey, recentRequests)

  if (requestTimesByClient.size > 1_000) {
    const oldestClient = requestTimesByClient.keys().next().value
    if (oldestClient) {
      requestTimesByClient.delete(oldestClient)
      lastManualRefreshByClient.delete(oldestClient)
    }
  }

  return 0
}

const sendJson = (
  response: ServerResponse,
  statusCode: number,
  payload: unknown,
  cacheControl = 'no-store',
) => {
  response.statusCode = statusCode
  response.setHeader('Content-Type', 'application/json; charset=utf-8')
  response.setHeader('Cache-Control', cacheControl)
  response.end(JSON.stringify(payload))
}

const getHealthResult = async (forceRefresh: boolean) => {
  const now = Date.now()

  if (!forceRefresh && cachedResult && cachedResult.expiresAt > now) {
    return cachedResult
  }

  if (!currentCheck) {
    currentCheck = checkAllDeployments().then((projects) => ({
      projects,
      lastUpdated: new Date().toISOString(),
    }))
  }

  try {
    const result = await currentCheck
    cachedResult = { ...result, expiresAt: Date.now() + cacheDurationMs }
    return cachedResult
  } finally {
    currentCheck = null
  }
}

export default async function handler(request: IncomingMessage, response: ServerResponse) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET')
    sendJson(response, 405, { error: 'Method not allowed' })
    return
  }

  const now = Date.now()
  const clientKey = getClientKey(request)
  const retryAfter = getRateLimitWait(clientKey, now)

  if (retryAfter > 0) {
    response.setHeader('Retry-After', String(retryAfter))
    sendJson(response, 429, { error: 'Health-check rate limit reached', retryAfter })
    return
  }

  const requestUrl = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`)
  const forceRefresh = requestUrl.searchParams.get('refresh') === '1'

  if (forceRefresh) {
    const lastRefresh = lastManualRefreshByClient.get(clientKey) ?? 0

    if (now - lastRefresh < manualRefreshCooldownMs) {
      const waitSeconds = Math.ceil((manualRefreshCooldownMs - (now - lastRefresh)) / 1000)
      response.setHeader('Retry-After', String(waitSeconds))
      sendJson(response, 429, { error: 'Manual refresh cooldown active', retryAfter: waitSeconds })
      return
    }

    lastManualRefreshByClient.set(clientKey, now)
  }

  try {
    const result = await getHealthResult(forceRefresh)
    sendJson(response, 200, {
      projects: result.projects,
      lastUpdated: result.lastUpdated,
    }, forceRefresh ? 'no-store' : 'public, max-age=0, s-maxage=60, stale-while-revalidate=30')
  } catch (error) {
    console.error('Deployment health check failed', error)
    sendJson(response, 500, { error: 'Deployment health service failed' })
  }
}
