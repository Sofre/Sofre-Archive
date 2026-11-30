import { computed, onMounted, onUnmounted, ref } from 'vue'

type StatusLine = { label: string; value: string; state: 'ok' | 'warn' }
type ArchiveMetric = { label: string; value: string; state: 'ok' | 'warn' }

const baseStatus: StatusLine[] = [
  { label: 'IDENTITY', value: 'VERIFIED', state: 'ok' },
  { label: 'SYSTEM ENGINE', value: 'NOMINAL', state: 'ok' },
  { label: 'DATABASE', value: 'CONNECTED', state: 'ok' },
  { label: 'SECURITY', value: 'AUTHORIZED', state: 'ok' },
  { label: 'SYSTEM STATUS', value: 'ONLINE', state: 'ok' },
]

const pulseTexts = ['CALIBRATING', 'SYNCED', 'MONITORING', 'STABLE']

export function useSystemStatus() {
  const now = ref(new Date())
  const pulse = ref('STABLE')
  let timerId: number | undefined

  const lines = computed<StatusLine[]>(() =>
    baseStatus.map((line) => {
      if (line.label === 'SYSTEM STATUS') {
        return { ...line, value: `ONLINE / ${pulse.value}` }
      }
      return line
    }),
  )

  const metrics = computed<ArchiveMetric[]>(() => [
    { label: 'CODE LINES WRITTEN', value: 'RECALABRATING..', state: 'warn' },
    { label: 'DIAGRAMS DRAWN', value: 'RECALABRATING..', state: 'warn' },
    { label: 'TEXTBOOKS WRITTEN', value: 'RECALABRATING..', state: 'warn' },
    { label: 'DIAGNOSTICS RUN', value: 'RECALABRATING..', state: 'warn' },
    { label: 'PROJECT DEPLOYMENTS', value: 'RECALABRATING..', state: 'warn' },
    { label: 'AGENTS ORCHESTRATED', value: 'RECALABRATING..', state: 'warn' },
  ])

  onMounted(() => {
    timerId = window.setInterval(() => {
      now.value = new Date()
      pulse.value = pulseTexts[Math.floor(Math.random() * pulseTexts.length)]
    }, 3200)
  })

  onUnmounted(() => {
    if (timerId) {
      window.clearInterval(timerId)
    }
  })

  return {
    lines,
    metrics,
    timestamp: computed(() => now.value.toISOString().replace('T', ' ').slice(0, 19)),
  }
}
