export type DeploymentStatus = 'LIVE' | 'MAINTENANCE' | 'OFFLINE'

export type DeploymentHealth = {
  id: string
  status: DeploymentStatus
  checkedAt: string
  httpStatus: number | null
  detail: string
}

export type DeploymentHealthResponse = {
  projects: DeploymentHealth[]
  lastUpdated: string
}
