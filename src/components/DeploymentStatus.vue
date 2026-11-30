<script setup lang="ts">
import type { DeploymentHealth } from '../types/deployment-health'

const props = defineProps<{
  health?: DeploymentHealth
  loading?: boolean
}>()
</script>

<template>
  <span
    class="deployment-status"
    :class="{
      'is-live': props.health?.status === 'LIVE',
      'is-maintenance': props.health?.status === 'MAINTENANCE',
      'is-offline': props.health?.status === 'OFFLINE',
      'is-checking': !props.health && props.loading,
      'is-unknown': !props.health && !props.loading,
    }"
    :aria-label="`Deployment status: ${props.health?.status ?? (props.loading ? 'checking' : 'unknown')}`"
  >
    <i aria-hidden="true" />
    {{ props.health?.status ?? (props.loading ? 'CHECKING' : 'UNKNOWN') }}
  </span>
</template>
