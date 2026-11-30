<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { Menu, Monitor, X } from '@lucide/vue'

type NavSection = { id: string; label: string; subtitle: string; info: string }

const props = defineProps<{
  sections: NavSection[]
  selectedSection: string
}>()
const emit = defineEmits<{
  'select-section': [sectionId: string]
}>()

const active = ref('hero')
const mobileOpen = ref(false)
const mobileSystemControlOpen = ref(false)
const isCompact = ref(false)
const isPhone = ref(false)
let compactQueryList: MediaQueryList | null = null
let phoneQueryList: MediaQueryList | null = null

const updateDeviceSizes = () => {
  const wasCompact = isCompact.value
  isCompact.value = window.matchMedia('(max-width: 1024px)').matches
  isPhone.value = window.matchMedia('(max-width: 768px)').matches

  if (isCompact.value && !wasCompact) {
    mobileSystemControlOpen.value = false
  }
}

const updateActiveSection = () => {
  const viewportCenter = window.innerHeight * 0.38
  let closestId = props.sections[0]?.id ?? 'hero'
  let closestDistance = Number.POSITIVE_INFINITY

  props.sections.forEach((section) => {
    const element = document.getElementById(section.id)
    if (!element) {
      return
    }

    const rect = element.getBoundingClientRect()
    const isVisible = rect.top <= viewportCenter && rect.bottom >= window.innerHeight * 0.2

    if (!isVisible) {
      return
    }

    const distance = Math.abs(rect.top - viewportCenter)
    if (distance < closestDistance) {
      closestId = section.id
      closestDistance = distance
    }
  })

  active.value = closestId
}

const scrollToSection = (id: string) => {
  const target = document.getElementById(id)
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  mobileOpen.value = false
}

const selectSection = (id: string) => {
  emit('select-section', id)
  mobileOpen.value = false
}

const openDeploymentRegistry = (event: MouseEvent) => {
  if (event.currentTarget instanceof HTMLButtonElement) {
    window.dispatchEvent(new CustomEvent('open-deployment-registry', { detail: event.currentTarget }))
  }
}

const openSpiritCommand = () => {
  if (isCompact.value) {
    mobileSystemControlOpen.value = false
    return
  }

  window.dispatchEvent(new CustomEvent('open-spirit-command'))
  mobileSystemControlOpen.value = false
}

const setMechanicusInterface = () => {
  window.dispatchEvent(new CustomEvent('open-mechanicus-interface'))
  mobileSystemControlOpen.value = false
}

const resetInterface = () => {
  window.dispatchEvent(new CustomEvent('reset-interface-protocol'))
  mobileSystemControlOpen.value = false
  mobileOpen.value = false
}

onMounted(() => {
  compactQueryList = window.matchMedia('(max-width: 1024px)')
  phoneQueryList = window.matchMedia('(max-width: 768px)')
  updateDeviceSizes()
  updateActiveSection()
  window.addEventListener('scroll', updateActiveSection, { passive: true })
  window.addEventListener('resize', updateActiveSection)
  compactQueryList.addEventListener('change', updateDeviceSizes)
  phoneQueryList.addEventListener('change', updateDeviceSizes)
})

onUnmounted(() => {
  compactQueryList?.removeEventListener('change', updateDeviceSizes)
  phoneQueryList?.removeEventListener('change', updateDeviceSizes)
  window.removeEventListener('scroll', updateActiveSection)
  window.removeEventListener('resize', updateActiveSection)
})
</script>

<template>
  <header class="imperial-nav">
    <div class="imperial-nav__bar">
      <p class="imperial-nav__sigil">SOFRE SPACE</p>
      <button
        v-if="isPhone"
        class="imperial-nav__deploy"
        type="button"
        aria-label="Open deployed projects"
        @click="openDeploymentRegistry"
      >
        DEPLOYMENT
      </button>
      <button
        v-if="!isCompact"
        class="imperial-nav__spirit"
        type="button"
        aria-label="Enter terminal mode"
        title="System Control"
        @click="mobileSystemControlOpen = !mobileSystemControlOpen"
      >
        <Monitor :size="18" />
      </button>
      <button class="imperial-nav__toggle" type="button" aria-label="Toggle space navigation" @click="mobileOpen = !mobileOpen">
        <Menu v-if="!mobileOpen" :size="20" />
        <X v-else :size="20" />
      </button>
      <nav class="imperial-nav__desktop" aria-label="Primary navigation">
        <button
          v-for="section in sections"
          :key="section.id"
          class="imperial-nav__item"
          :class="{ 'is-active': active === section.id }"
          type="button"
          :aria-label="`${section.label} - ${section.info}`"
          @click="scrollToSection(section.id)"
        >
          <span class="imperial-nav__led" />
          <span class="imperial-nav__label">{{ section.label }}</span>
          <span class="imperial-nav__tooltip" role="note">{{ section.info }}</span>
        </button>
      </nav>
    </div>

    <div v-if="mobileSystemControlOpen" class="imperial-nav__system-control" role="dialog" aria-label="System control panel">
      <p class="imperial-nav__system-title">SYSTEM CONTROL</p>
      <button type="button" class="imperial-nav__system-item" @click="setMechanicusInterface">
        PORTFOLIO INTERFACE
      </button>
      <button v-if="!isCompact" type="button" class="imperial-nav__system-item" @click="openSpiritCommand">
        TERMINAL MODE
      </button>
      <button type="button" class="imperial-nav__system-item" @click="mobileSystemControlOpen = false">
        SYSTEM STATUS: ONLINE
      </button>
      <button type="button" class="imperial-nav__system-item imperial-nav__system-item--danger" @click="resetInterface">
        RESET INTERFACE
      </button>
    </div>

    <div v-if="mobileOpen" class="imperial-nav__mobile" role="dialog" aria-label="Mobile section navigation">
      <p class="imperial-nav__mobile-title">+++ MOBILE NAVIGATION +++</p>
      <button
        v-for="section in sections"
        :key="`m-${section.id}`"
        class="imperial-nav__mobile-item"
        :class="{ 'is-active': props.selectedSection === section.id }"
        type="button"
        @click="selectSection(section.id)"
      >
        <span>{{ section.label }}</span>
        <small>{{ section.subtitle }}</small>
      </button>
    </div>
  </header>
</template>
