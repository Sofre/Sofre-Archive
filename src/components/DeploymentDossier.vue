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
        <dt>PROJECT URL</dt>
        <dd class="deployment-dossier__url">{{ project.url }}</dd>
      </div>
      <div>
        <dt>SSL STATUS</dt>
        <dd>{{ project.sslStatus || 'NOT RECORDED' }}</dd>
      </div>
      <div>
        <dt>DEPLOYMENT SITE</dt>
        <dd>{{ project.deploymentSite || 'NOT RECORDED' }}</dd>
      </div>
      <div>
        <dt>SEO CONFIGURED</dt>
        <dd>{{ project.seoConfigured ? 'TRUE' : 'FALSE' }}</dd>
      </div>
    </dl>

    <footer class="deployment-dossier__actions">
      <a v-if="deploymentUrl" :href="deploymentUrl" target="_blank" rel="noreferrer noopener">VISIT PROJECT</a>
      <span v-else class="deployment-dossier__missing-link">ACCESS URL INVALID</span>
    </footer>
  </article>
</template>
