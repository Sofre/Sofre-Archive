<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ArchiveBoot from '../components/ArchiveBoot.vue'
import ImperialNavigation from '../components/ImperialNavigation.vue'
import SystemStatus from '../components/SystemStatus.vue'
import PersonnelRecord from '../components/PersonnelRecord.vue'
import SectionHeader from '../components/SectionHeader.vue'
import ServiceTimeline from '../components/ServiceTimeline.vue'
import WargearSection from '../components/WargearSection.vue'
import SofreEcosystem from '../components/SofreEcosystem.vue'
import DeploymentSection from '../components/DeploymentSection.vue'
import DeploymentSideRail from '../components/DeploymentSideRail.vue'
import ResearchArchive from '../components/ResearchArchive.vue'
import TransmissionPanel from '../components/TransmissionPanel.vue'
import { useArchiveBoot } from '../composables/useArchiveBoot'
import { useParallax } from '../composables/useParallax'
import { useScrollAnimation } from '../composables/useScrollAnimation'

const PortraitModel = defineAsyncComponent(() => import('../components/PortraitModel.vue'))
const route = useRoute()
const { isBootVisible, completeBoot } = useArchiveBoot()

const scholasticaTerminalLines = [
  '+++ EDUCATION +++',
  '',
  'INSTITUTION',
  'UNIVERSITY AMERICAN COLLEGE SKOPJE (UACS)',
  '',
  'DEGREE',
  'BACHELOR OF SCIENCE IN COMPUTER SCIENCE',
  '',
  'COMPLETION DATE',
  '7 July 2026',
  '',
  'GPA',
  '3.50',
  '',
  'CAPSTONE PROJECT',
  'Multi Agent AI Conflict Simulation with Safety Constraints',
  '',
  'RECOGNITION',
  'Selected as a research paper for IHCONCS 2026, Zagreb',
  '',
  'RELEVANT COURSEWORK',
  'DATA STRUCTURES & ALGORITHMS',
  'OBJECT-ORIENTED PROGRAMMING',
  'SOFTWARE ENGINEERING',
  'WEB DEVELOPMENT',
  'DATABASE SYSTEMS',
  'DISTRIBUTED DATABASE SYSTEMS',
  'COMPUTER ARCHITECTURE',
  'ARCHITECTURE & DESIGN PRINCIPLES',
  'LINUX SERVER ENVIRONMENTS',
]

const typedScholasticaTerminal = ref<string[]>(Array(scholasticaTerminalLines.length).fill(''))
const scholasticaTerminalFinished = ref(false)
const hasStartedScholasticaTerminal = ref(false)
let scholasticaTypingTimer: number | undefined

const scheduleScholasticaTyping = (callback: () => void, delay: number) => {
  scholasticaTypingTimer = window.setTimeout(() => {
    scholasticaTypingTimer = undefined
    callback()
  }, delay)
}

const typeScholasticaTerminalLine = (lineIndex: number, charIndex = 0) => {
  const target = scholasticaTerminalLines[lineIndex]

  if (charIndex > target.length) {
    if (lineIndex < scholasticaTerminalLines.length - 1) {
      scheduleScholasticaTyping(() => {
        typeScholasticaTerminalLine(lineIndex + 1, 0)
      }, 120 + Math.random() * 180)
      return
    }

    scholasticaTerminalFinished.value = true
    return
  }

  const nextChar = target[charIndex] ?? ''
  const punctuationPause = /[.!?]/.test(nextChar) ? 55 : 0
  const mechanicalPause = Math.random() < 0.12 ? 60 + Math.random() * 120 : 0
  const delay = nextChar === ' ' ? 12 + Math.random() * 18 : 20 + Math.random() * 32 + punctuationPause + mechanicalPause

  typedScholasticaTerminal.value[lineIndex] = target.slice(0, charIndex + 1)

  if (charIndex >= target.length) {
    if (lineIndex < scholasticaTerminalLines.length - 1) {
      scheduleScholasticaTyping(() => {
        typeScholasticaTerminalLine(lineIndex + 1, 0)
      }, 120 + Math.random() * 180)
    } else {
      scholasticaTerminalFinished.value = true
    }
    return
  }

  scheduleScholasticaTyping(() => {
    typeScholasticaTerminalLine(lineIndex, charIndex + 1)
  }, delay)
}

const scholasticaSummary = [
  'Bachelor of Science in Computer Science, completed on 7 July 2026 with a 3.50 GPA and a strong foundation in software engineering, architecture, databases, distributed systems, and practical technology development.',
  'My capstone project is “Multi Agent AI Conflict Simulation with Safety Constraints.” It was selected as a research paper for IHCONCS 2026, Zagreb.',
]

const sections = [
  {
    id: 'imperium-record',
    label: 'PROFILE',
    subtitle: 'Professional Profile',
    info: 'Professional summary, specialization focus, and engineering operating principles.',
  },
  {
    id: 'scholastica',
    label: 'EDUCATION',
    subtitle: 'Academic Background',
    info: 'Education background and the foundation of my discipline in Computer Science.',
  },
  {
    id: 'service-history',
    label: 'EXPERIENCE',
    subtitle: 'Work History',
    info: 'Work experience timeline with real responsibilities, systems, and measurable outcomes.',
  },
  {
    id: 'skills',
    label: 'SKILLS',
    subtitle: 'Skills and Technologies',
    info: 'Core stack proficiency across backend, automation, AI, and engineering tooling.',
  },
  {
    id: 'sofre-ecosystem',
    label: 'SOFRE ECOSYSTEM',
    subtitle: 'Connected tools and platforms',
    info: 'A new technology ecosystem from Sofre, coming soon.',
  },
  {
    id: 'deployments',
    label: 'PROJECTS',
    subtitle: 'Live Status / Project Details',
    info: 'Current deployment status and project records with objectives, architecture, implementation details, and results.',
  },
  {
    id: 'research',
    label: 'RESEARCH',
    subtitle: 'AI and Systems Research',
    info: 'Research interests in multi-agent AI, simulation, optimization, and decision systems.',
  },
  {
    id: 'transmission',
    label: 'CONTACT',
    subtitle: 'Professional Contact',
    info: 'Direct contact options for job opportunities, collaboration, and technical inquiries.',
  },
]

const routeSection = computed(() => route.meta.section as string | undefined)
const isCompact = ref(typeof window !== 'undefined' && window.matchMedia('(max-width: 1024px)').matches)
const selectedMobileSection = ref(routeSection.value ?? 'imperium-record')
let compactQueryList: MediaQueryList | null = null

const isSectionVisible = (sectionId: string) =>
  !isCompact.value || selectedMobileSection.value === sectionId

const startScholasticaTerminal = () => {
  if (hasStartedScholasticaTerminal.value) {
    return
  }

  hasStartedScholasticaTerminal.value = true
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reducedMotion) {
    typedScholasticaTerminal.value = [...scholasticaTerminalLines]
    scholasticaTerminalFinished.value = true
    return
  }

  typeScholasticaTerminalLine(0, 0)
}

const resetScholasticaTerminal = () => {
  if (scholasticaTypingTimer !== undefined) {
    window.clearTimeout(scholasticaTypingTimer)
    scholasticaTypingTimer = undefined
  }

  hasStartedScholasticaTerminal.value = false
  scholasticaTerminalFinished.value = false
  typedScholasticaTerminal.value = Array(scholasticaTerminalLines.length).fill('')
}

const goTo = (sectionId: string) => {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const updateCompactMode = () => {
  const wasCompact = isCompact.value
  isCompact.value = window.matchMedia('(max-width: 1024px)').matches

  if (isCompact.value && !wasCompact && selectedMobileSection.value !== 'scholastica') {
    resetScholasticaTerminal()
  }

  if (!isCompact.value || selectedMobileSection.value === 'scholastica') {
    startScholasticaTerminal()
  }
}

const selectMobileSection = (sectionId: string) => {
  if (selectedMobileSection.value === sectionId) {
    window.scrollTo({ top: 0, behavior: 'auto' })
    return
  }

  selectedMobileSection.value = sectionId
}

onMounted(async () => {
  compactQueryList = window.matchMedia('(max-width: 1024px)')
  compactQueryList.addEventListener('change', updateCompactMode)
  updateCompactMode()

  if (routeSection.value) {
    await nextTick()
    if (isCompact.value) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    } else {
      goTo(routeSection.value)
    }
  }
})

watch(routeSection, async (newSection) => {
  selectedMobileSection.value = newSection ?? 'imperium-record'
  if (!newSection || isCompact.value) {
    return
  }

  await nextTick()
  goTo(newSection)
  refreshScrollAnimations()
})

watch(selectedMobileSection, async (newSection, oldSection) => {
  if (isCompact.value && oldSection === 'scholastica' && newSection !== 'scholastica') {
    resetScholasticaTerminal()
  }

  if (newSection === 'scholastica') {
    startScholasticaTerminal()
  }

  if (isCompact.value) {
    await nextTick()
    window.scrollTo({ top: 0, behavior: 'auto' })
    refreshScrollAnimations()
  }
})

onUnmounted(() => {
  compactQueryList?.removeEventListener('change', updateCompactMode)
  resetScholasticaTerminal()
})

useParallax('.archive-root')
const refreshScrollAnimations = useScrollAnimation('.reveal')
</script>

<template>
  <div class="archive-root">
    <ArchiveBoot v-if="isBootVisible" @complete="completeBoot" />

    <div class="archive-environment" aria-hidden="true">
      <div data-parallax-depth="14" class="archive-environment__halo" />
      <div data-parallax-depth="24" class="archive-environment__gear archive-environment__gear--a" />
      <div data-parallax-depth="18" class="archive-environment__gear archive-environment__gear--b" />
      <div data-parallax-depth="9" class="archive-environment__grid" />
      <div data-parallax-depth="6" class="archive-environment__smoke" />
    </div>

    <ImperialNavigation
      :sections="sections"
      :selected-section="selectedMobileSection"
      @select-section="selectMobileSection"
    />
    <DeploymentSideRail />

    <main>
      <section v-if="isSectionVisible('imperium-record')" id="hero" class="hero reveal" aria-labelledby="archive-title">
        <p class="hero__overline">PERSONAL ENGINEERING SPACE </p>
        <h1 id="archive-title">DUSHKO SOFRONIEVSKI</h1>
        <p class="hero__designation">SOFTWARE & AI ENGINEER • PROUD BEETLE OWNER </p>
        <p class="hero__secondary"> BSc in Computer Science </p>
        <p class="hero__specialization">BACKEND • INDUSTRIAL AUTOMATION • ARTIFICIAL INTELLIGENCE</p>

        <div class="hero__status-layout">
          <SystemStatus />
          <figure class="hero__portrait" aria-label="Dushko Sofronievski portrait">
            <PortraitModel />
          </figure>
        </div>
      </section>

      <PersonnelRecord v-if="isSectionVisible('imperium-record')" />

      <section v-if="isSectionVisible('scholastica')" id="scholastica" class="section reveal" aria-labelledby="scholastica-title">
        <SectionHeader
          overline="EDUCATION"
          title="ACADEMIC BACKGROUND"
          subtitle="Formal education and the disciplined foundation of my engineering path."
        />

        <div class="personnel-record__plate">
          <pre class="personnel-record__terminal" aria-live="polite">{{ typedScholasticaTerminal.join('\n') }}<span v-if="!scholasticaTerminalFinished" class="personnel-record__terminal-cursor" aria-hidden="true" /></pre>

          <article class="personnel-record__archive" aria-live="polite">
            <h3 id="scholastica-title">University American College Skopje</h3>
            <p>{{ scholasticaSummary[0] }}</p>
            <p>{{ scholasticaSummary[1] }}</p>

            <a
              class="academic-feature"
              href="https://uacs.edu.mk/news/best-capstone-projects-20252026-scsit"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="View Dushko Sofronievski's featured capstone project on the UACS website"
            >
              <img
                class="academic-feature__image"
                src="https://uacs.edu.mk/glide/containers/images/capstone-projects-%28cover%29-%281%29.webp/259bc09c0a7f998c7c3be343d92a2941/capstone-projects-%28cover%29-%281%29.webp"
                alt="Best Capstone Projects 2025/2026 cover"
                loading="lazy"
                decoding="async"
              />
              <span class="academic-feature__content">
                <span class="academic-feature__meta">UACS FEATURE · 12 NOVEMBER 2026</span>
                <strong>Best Capstone Projects 2025/2026 (SCSIT)</strong>
                <span>Featured as a selected capstone project for Multi-Agent AI Conflict Simulation with safety constraints.</span>
                <span class="academic-feature__link">View UACS showcase ↗</span>
              </span>
            </a>
          </article>
        </div>
      </section>

      <ServiceTimeline v-if="isSectionVisible('service-history')" />
      <WargearSection v-if="isSectionVisible('skills')" />
      <SofreEcosystem v-if="isSectionVisible('sofre-ecosystem')" />
      <DeploymentSection v-if="isSectionVisible('deployments')" />
      <ResearchArchive v-if="isSectionVisible('research')" />
      <TransmissionPanel v-if="isSectionVisible('transmission')" />

      <footer v-if="!isCompact" class="archive-footer reveal">
        <p>Ἓν οἶδα ὅτι οὐδὲν οἶδα</p>
      </footer>
    </main>
  </div>
</template>
