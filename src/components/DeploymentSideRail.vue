<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { liveDeployments } from '../data/projects'
import type { DeploymentHealth, DeploymentHealthResponse } from '../types/deployment-health'
import DeploymentDossier from './DeploymentDossier.vue'
import DeploymentStatus from './DeploymentStatus.vue'

const isArchiveOpen = ref(false)
const isChecking = ref(false)
const selectedId = ref(liveDeployments[0]?.id ?? '')
const healthById = ref<Record<string, DeploymentHealth>>({})
const lastUpdated = ref('')
const healthError = ref('')
const closeButton = ref<HTMLButtonElement | null>(null)
const archivePanel = ref<HTMLElement | null>(null)
const lastTrigger = ref<HTMLButtonElement | null>(null)
let previousBodyOverflow = ''

let refreshInterval: number | undefined

const selectedProject = computed(() => liveDeployments.find((project) => project.id === selectedId.value))
const selectedHealth = computed(() => (selectedId.value ? healthById.value[selectedId.value] : undefined))
const deploymentCount = computed(() => String(liveDeployments.length).padStart(3, '0'))

const statusCounts = computed(() => {
  const statuses = Object.values(healthById.value)

  return {
    live: statuses.filter((health) => health.status === 'LIVE').length,
    maintenance: statuses.filter((health) => health.status === 'MAINTENANCE').length,
    offline: statuses.filter((health) => health.status === 'OFFLINE').length,
  }
})

const railStatus = computed(() => {
  if (!liveDeployments.length) {
    return 'unregistered'
  }

  if (isChecking.value && !lastUpdated.value) {
    return 'checking'
  }

  if (statusCounts.value.offline) {
    return 'offline'
  }

  if (statusCounts.value.maintenance) {
    return 'maintenance'
  }

  return statusCounts.value.live === liveDeployments.length ? 'live' : 'unknown'
})

const formatTimestamp = (value: string) => {
  if (!value) {
    return liveDeployments.length ? 'AWAITING FIRST CHECK' : 'NO CONFIGURED TARGETS'
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

const isHealthResponse = (value: unknown): value is DeploymentHealthResponse => {
  if (!value || typeof value !== 'object') {
    return false
  }

  const response = value as Partial<DeploymentHealthResponse>

  return (
    Array.isArray(response.projects) &&
    typeof response.lastUpdated === 'string' &&
    response.projects.every(
      (project) =>
        typeof project.id === 'string' &&
        ['LIVE', 'MAINTENANCE', 'OFFLINE'].includes(project.status) &&
        typeof project.checkedAt === 'string' &&
        typeof project.detail === 'string' &&
        (typeof project.httpStatus === 'number' || project.httpStatus === null),
    )
  )
}

const getErrorMessage = (payload: unknown) => {
  if (payload && typeof payload === 'object' && 'error' in payload && typeof payload.error === 'string') {
    return payload.error
  }

  return 'The health service returned an invalid response.'
}

const refreshHealth = async (manual = false) => {
  if (isChecking.value || !liveDeployments.length) {
    return
  }

  isChecking.value = true
  healthError.value = ''

  try {
    const response = await fetch(`/api/deployment-health${manual ? '?refresh=1' : ''}`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    })
    const payload: unknown = await response.json()

    if (!response.ok) {
      const errorMessage = getErrorMessage(payload)
      const retryAfter =
        payload && typeof payload === 'object' && 'retryAfter' in payload && typeof payload.retryAfter === 'number'
          ? ` Try again in ${payload.retryAfter} seconds.`
          : ''
      throw new Error(`${errorMessage}${retryAfter}`)
    }

    if (!isHealthResponse(payload)) {
      throw new Error('The health service returned an invalid response.')
    }

    healthById.value = Object.fromEntries(payload.projects.map((health) => [health.id, health]))
    lastUpdated.value = payload.lastUpdated
  } catch (error) {
    healthError.value = error instanceof Error ? error.message : 'The deployment health service could not be reached.'
  } finally {
    isChecking.value = false
  }
}

const openArchive = async (trigger: HTMLButtonElement | null) => {
  lastTrigger.value = trigger
  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  isArchiveOpen.value = true
  await nextTick()
  closeButton.value?.focus()
}

const openArchiveFromRail = (event: MouseEvent) => {
  const trigger = event.currentTarget instanceof HTMLButtonElement ? event.currentTarget : null
  void openArchive(trigger)
}

const openArchiveFromMenu = (event: Event) => {
  if (event instanceof CustomEvent && event.detail instanceof HTMLButtonElement) {
    void openArchive(event.detail)
  }
}

const closeArchive = () => {
  isArchiveOpen.value = false
  document.body.style.overflow = previousBodyOverflow
  nextTick(() => lastTrigger.value?.focus())
}

const onKeydown = (event: KeyboardEvent) => {
  if (!isArchiveOpen.value) {
    return
  }

  if (event.key === 'Escape') {
    closeArchive()
    return
  }

  if (event.key !== 'Tab' || !archivePanel.value) {
    return
  }

  const focusable = archivePanel.value.querySelectorAll<HTMLElement>(
    'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
  )
  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last?.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first?.focus()
  }
}

onMounted(() => {
  if (liveDeployments.length) {
    void refreshHealth()
    refreshInterval = window.setInterval(() => void refreshHealth(), 60_000)
  }

  window.addEventListener('keydown', onKeydown)
  window.addEventListener('open-deployment-registry', openArchiveFromMenu)
})

onUnmounted(() => {
  document.body.style.overflow = previousBodyOverflow

  if (refreshInterval !== undefined) {
    window.clearInterval(refreshInterval)
  }

  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('open-deployment-registry', openArchiveFromMenu)
})
</script>

<template>
  <div class="deployment-side-rails">
    <button
      type="button"
      class="deployment-side-rail deployment-side-rail--left"
      :aria-label="`Open project space, ${deploymentCount} projects registered`"
      :aria-expanded="isArchiveOpen"
      @click="openArchiveFromRail($event)"
    >
      <span class="deployment-side-rail__cog" aria-hidden="true">⚙</span>
      <span class="deployment-side-rail__label">DEPLOY</span>
      <span class="deployment-side-rail__counter">{{ deploymentCount }}</span>
      <span class="deployment-side-rail__indicator" :class="`is-${railStatus}`" aria-hidden="true"><i /></span>
    </button>

  </div>

  <Teleport to="body">
    <div v-if="isArchiveOpen" class="deployment-archive" role="dialog" aria-modal="true" aria-labelledby="deployment-archive-title">
      <button class="deployment-archive__backdrop" type="button" aria-label="Close deployment space" @click="closeArchive" />
      <section
        ref="archivePanel"
        class="deployment-archive__panel from-left"
        tabindex="-1"
      >
        <header class="deployment-archive__header">
          <div class="deployment-archive__title">
            <p class="deployment-archive__overline">+++ PROJECT SPACE ACCESS GRANTED +++</p>
              <h2 id="deployment-archive-title">PROJECT SPACE</h2>
            <p>ACTIVE PROJECT REGISTRY</p>
          </div>
          <div class="deployment-archive__header-actions">
            <button type="button" class="deployment-archive__refresh" :disabled="isChecking" @click="refreshHealth(true)">
              <i :class="{ 'is-spinning': isChecking }" aria-hidden="true">⟳</i>
              {{ isChecking ? 'CHECKING SYSTEMS' : 'REFRESH STATUS' }}
            </button>
            <button ref="closeButton" type="button" class="deployment-archive__close" aria-label="Close deployment space" @click="closeArchive">×</button>
          </div>
        </header>

        <div class="deployment-archive__statistics" aria-label="Deployment totals">
          <div><span>REGISTERED</span><strong>{{ deploymentCount }}</strong></div>
          <div class="is-live"><span>LIVE</span><strong>{{ statusCounts.live }}</strong></div>
          <div class="is-maintenance"><span>MAINTENANCE</span><strong>{{ statusCounts.maintenance }}</strong></div>
          <div class="is-offline"><span>OFFLINE</span><strong>{{ statusCounts.offline }}</strong></div>
        </div>

        <p v-if="healthError" class="deployment-archive__error" role="alert">{{ healthError }}</p>

        <div class="deployment-archive__workspace">
          <section class="deployment-registry" aria-labelledby="deployment-registry-title">
            <header class="deployment-registry__header">
              <h3 id="deployment-registry-title">PROJECT ROSTER</h3>
              <span>{{ deploymentCount }} REGISTERED</span>
            </header>

            <button
              v-for="project in liveDeployments"
              :key="project.id"
              type="button"
              class="deployment-record"
              :class="{ 'is-selected': selectedId === project.id }"
              :aria-pressed="selectedId === project.id"
              @click="selectedId = project.id"
            >
              <span class="deployment-record__insignia" aria-hidden="true">
                {{ project.name.split(' ').map((word) => word[0]).join('').slice(0, 3).toUpperCase() }}
              </span>
              <span class="deployment-record__identity">
                <span class="deployment-record__serial">DEP-{{ project.id.padStart(3, '0') }} // {{ project.category || 'CATEGORY NOT RECORDED' }}</span>
                <strong>{{ project.name }}</strong>
                <span class="deployment-record__description">{{ project.description || 'Description not recorded.' }}</span>
              </span>
              <DeploymentStatus :health="healthById[project.id]" :loading="isChecking" />
            </button>

            <div v-if="!liveDeployments.length" class="deployment-registry__empty">
              <span class="deployment-registry__empty-sigil" aria-hidden="true">⚙</span>
              <h4>NO LIVE ENDPOINTS REGISTERED</h4>
              <p>Add verified live endpoint entries to <code>liveDeployments</code> in <code>src/data/projects.ts</code>. Only configured endpoints are listed or checked.</p>
            </div>
          </section>

          <DeploymentDossier
            v-if="selectedProject"
            :project="selectedProject"
            :health="selectedHealth"
            :checking="isChecking"
          />
          <section v-else class="deployment-dossier deployment-dossier--empty" aria-label="No deployment selected">
            <span aria-hidden="true">✦</span>
            <p>PROJECT DETAILS WILL APPEAR HERE</p>
          </section>
        </div>

        <footer class="deployment-archive__footer">
          <span>LAST REGISTRY CHECK // {{ formatTimestamp(lastUpdated) }}</span>
          <span>HTTP REACHABILITY CHECK ONLY — NOT FULL APPLICATION VERIFICATION</span>
        </footer>
      </section>
    </div>
  </Teleport>
</template>
