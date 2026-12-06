<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { Menu, X } from '@lucide/vue'
import sofreFavicon from '../assets/sofre-favicon.svg'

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
const navigationOpen = ref(false)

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

const handleNavigationFocusOut = (event: FocusEvent) => {
  const nextTarget = event.relatedTarget
  const navigation = event.currentTarget
  if (!(navigation instanceof HTMLElement) || !(nextTarget instanceof Node) || !navigation.contains(nextTarget)) {
    navigationOpen.value = false
  }
}

onMounted(() => {
  updateActiveSection()
  window.addEventListener('scroll', updateActiveSection, { passive: true })
  window.addEventListener('resize', updateActiveSection)
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateActiveSection)
  window.removeEventListener('resize', updateActiveSection)
})
</script>

<template>
  <header
    class="imperial-nav"
    :class="{ 'is-expanded': navigationOpen }"
    @mouseleave="navigationOpen = false"
    @focusout="handleNavigationFocusOut"
    @keydown.esc="navigationOpen = false"
  >
    <a
      class="imperial-nav__logo"
      href="#hero"
      aria-label="Sofre Space home"
      @mouseenter="navigationOpen = true"
      @focus="navigationOpen = true"
    >
      <img :src="sofreFavicon" alt="" />
    </a>
    <button class="imperial-nav__toggle" type="button" aria-label="Toggle space navigation" @click="mobileOpen = !mobileOpen">
      <Menu v-if="!mobileOpen" :size="20" />
      <X v-else :size="20" />
    </button>
    <div class="imperial-nav__bar">
      <p class="imperial-nav__sigil">SOFRE SPACE</p>
      <nav id="primary-navigation" class="imperial-nav__desktop" aria-label="Primary navigation">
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
