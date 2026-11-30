<script setup lang="ts">
import { computed } from 'vue'
import type { LiveDeployment } from '../data/projects'
import type { DeploymentHealth } from '../types/deployment-health'
import DeploymentStatus from './DeploymentStatus.vue'

const props = defineProps<{
  project: LiveDeployment
  health?: DeploymentHealth
  checking: boolean
}>()

const repositoryUrl = computed(() => safeExternalUrl(props.project.repositoryUrl))

const deploymentId = (project: LiveDeployment) => `DEP-${project.id.padStart(3, '0')}`

const deploymentUrl = computed(() => safeExternalUrl(props.project.url))

function safeExternalUrl(value: string | undefined) {
  if (!value) {
    return undefined
  }

  try {
    const url = new URL(value)
    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password ? url.href : undefined
  } catch {
    return undefined
  }
}

const checkedAt = computed(() => {
  if (!props.health?.checkedAt) {
    return 'Awaiting first check'
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(props.health.checkedAt))
})
</script>

<template>
  <article class="deployment-dossier">
    <header class="deployment-dossier__header">
      <div>
        <p class="deployment-dossier__serial">DEPLOYMENT RECORD // {{ deploymentId(project) }}</p>
        <h3>{{ project.name }}</h3>
      </div>
      <span class="deployment-dossier__insignia" aria-hidden="true">✦</span>
    </header>

    <div class="deployment-dossier__status">
      <span>OPERATIONAL STATUS</span>
      <DeploymentStatus :health="health" :loading="checking" />
    </div>
    <p v-if="health" class="deployment-dossier__health-detail">{{ health.detail }}</p>

    <dl class="deployment-dossier__facts">
      <div>
        <dt>PROJECT CATEGORY</dt>
        <dd>{{ project.category || 'NOT RECORDED' }}</dd>
      </div>
      <div>
        <dt>DEPLOYMENT DATE</dt>
        <dd>{{ project.deploymentDate || 'NOT RECORDED' }}</dd>
      </div>
      <div>
        <dt>LAST HEALTH CHECK</dt>
        <dd>{{ checkedAt }}</dd>
      </div>
      <div>
        <dt>PROJECT URL</dt>
        <dd class="deployment-dossier__url">{{ project.url }}</dd>
      </div>
    </dl>

    <section class="deployment-dossier__brief">
      <h4>PROJECT SUMMARY</h4>
      <p>{{ project.missionBrief || 'Project summary not recorded.' }}</p>
    </section>
    <section class="deployment-dossier__brief">
      <h4>PROJECT DESCRIPTION</h4>
      <p>{{ project.description || 'Project description not recorded.' }}</p>
    </section>

    <div v-if="project.technologies?.length" class="deployment-dossier__technologies">
      <h4>TECHNOLOGY STACK</h4>
      <ul>
        <li v-for="technology in project.technologies" :key="technology">{{ technology }}</li>
      </ul>
    </div>
    <p v-else class="deployment-dossier__missing-link">TECHNOLOGY STACK NOT RECORDED</p>

    <footer class="deployment-dossier__actions">
      <a v-if="deploymentUrl" :href="deploymentUrl" target="_blank" rel="noreferrer noopener">VISIT PROJECT</a>
      <span v-else class="deployment-dossier__missing-link">ACCESS URL INVALID</span>
      <a v-if="repositoryUrl" :href="repositoryUrl" target="_blank" rel="noreferrer noopener">SOURCE REPOSITORY</a>
      <span v-else class="deployment-dossier__missing-link">SOURCE REPOSITORY NOT RECORDED</span>
    </footer>
  </article>
</template>
