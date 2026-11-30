<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterView } from 'vue-router'
import { Monitor } from '@lucide/vue'
import ArchiveBoot from './components/ArchiveBoot.vue'
import SpiritCommandTerminal from './components/SpiritCommandTerminal.vue'
import { portfolioData } from './data/portfolio'

type InterfaceMode = 'gui' | 'terminal'
type Stage = 'legacy-boot' | 'boot' | 'ready'

const STORAGE_MODE_KEY = 'sofrecogitator.interface.mode'
const STORAGE_BOOT_KEY = 'sofrecogitator.boot.completed'

const stage = ref<Stage>('legacy-boot')
const mode = ref<InterfaceMode>('gui')
const bootLines = ref<string[]>([])
const savedMode = ref<InterfaceMode | null>(null)
const isCompact = ref(false)
let mobileQueryList: MediaQueryList | null = null

const bootScript = [
  'PORTFOLIO SYSTEM INITIALIZATION',
  '',
  '> POWER CORE: ONLINE',
  '> SYSTEM INTERFACE: STARTING',
  '> SPACE CORE: MOUNTING',
  '> KNOWLEDGE DATABASE: INDEXING',
  '> IDENTITY MATRIX: VERIFIED',
  '> NETWORK: CONNECTED',
  '',
  'SYSTEM READY',
]

const canUseTerminalMode = computed(() => !isCompact.value)
const isTerminalMode = computed(() => stage.value === 'ready' && mode.value === 'terminal' && canUseTerminalMode.value)
const showMobileSwitchBar = computed(() => false)

const updateIsCompact = () => {
  isCompact.value = window.matchMedia('(max-width: 1024px)').matches

  if (isCompact.value && mode.value === 'terminal') {
    mode.value = 'gui'
    persistMode('gui')
  }
}

const persistMode = (value: InterfaceMode) => {
  localStorage.setItem(STORAGE_MODE_KEY, value)
  localStorage.setItem(STORAGE_BOOT_KEY, 'true')
}

const runBootSequence = () => {
  stage.value = 'boot'
  bootLines.value = []

  bootScript.forEach((line, index) => {
    window.setTimeout(() => {
      bootLines.value.push(line)
      if (index === bootScript.length - 1) {
        window.setTimeout(() => {
          if (savedMode.value === 'terminal' && isCompact.value) {
            savedMode.value = 'gui'
          }

          if (savedMode.value) {
            mode.value = savedMode.value
            stage.value = 'ready'
            return
          }

          mode.value = 'gui'
          stage.value = 'ready'
        }, 220)
      }
    }, index * 110)
  })
}

const handleLegacyBootComplete = () => {
  runBootSequence()
}

const switchToTerminal = () => {
  if (isCompact.value) {
    mode.value = 'gui'
    persistMode('gui')
    stage.value = 'ready'
    return
  }

  mode.value = 'terminal'
  persistMode('terminal')
  stage.value = 'ready'
}

const switchToGui = () => {
  mode.value = 'gui'
  persistMode('gui')
  stage.value = 'ready'
}

const handleSpiritCommandRequest = () => {
  if (!canUseTerminalMode.value) {
    switchToGui()
    return
  }

  switchToTerminal()
}

const handleMechanicusInterfaceRequest = () => {
  switchToGui()
}

const handleResetInterfaceRequest = () => {
  localStorage.removeItem(STORAGE_MODE_KEY)
  localStorage.removeItem(STORAGE_BOOT_KEY)
  savedMode.value = null
  mode.value = 'gui'
  runBootSequence()
}

onMounted(() => {
  mobileQueryList = window.matchMedia('(max-width: 1024px)')
  updateIsCompact()
  mobileQueryList.addEventListener('change', updateIsCompact)

  window.addEventListener('open-spirit-command', handleSpiritCommandRequest)
  window.addEventListener('open-mechanicus-interface', handleMechanicusInterfaceRequest)
  window.addEventListener('reset-interface-protocol', handleResetInterfaceRequest)
  const saved = localStorage.getItem(STORAGE_MODE_KEY)

  if (saved === 'gui') {
    savedMode.value = 'gui'
  }

  if (saved === 'terminal' && !isCompact.value) {
    savedMode.value = 'terminal'
  }
})

onUnmounted(() => {
  mobileQueryList?.removeEventListener('change', updateIsCompact)
  window.removeEventListener('open-spirit-command', handleSpiritCommandRequest)
  window.removeEventListener('open-mechanicus-interface', handleMechanicusInterfaceRequest)
  window.removeEventListener('reset-interface-protocol', handleResetInterfaceRequest)
})
</script>

<template>
  <div class="cogitator-os">
    <ArchiveBoot v-if="stage === 'legacy-boot'" @complete="handleLegacyBootComplete" />

    <section v-else-if="stage === 'boot'" class="os-boot" aria-label="Portfolio initialization">
      <pre class="os-boot__text">{{ bootLines.join('\n') }}</pre>
    </section>

    <template v-else>
      <SpiritCommandTerminal v-if="isTerminalMode" :portfolio="portfolioData" @switch-gui="switchToGui" />

      <div v-else class="os-gui-wrap">
        <button
          v-if="!isCompact"
          type="button"
          class="os-spirit-button"
          aria-label="Enter terminal mode"
          title="Terminal Mode"
          @click="switchToTerminal"
        >
          <Monitor :size="22" aria-hidden="true" />
        </button>
        <RouterView />

        <div v-if="showMobileSwitchBar" class="os-mobile-switch" role="region" aria-label="Mobile system control">
          <span class="os-mobile-switch__label">PORTFOLIO INTERFACE</span>
          <button type="button" class="os-mobile-switch__button" @click="switchToTerminal">
            TERMINAL MODE
          </button>
        </div>
      </div>
    </template>
  </div>
</template>
