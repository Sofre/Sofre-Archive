<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import SectionHeader from './SectionHeader.vue'
import { getEcosystemCardState, type EcosystemCardState } from '../data/ecosystem-status'

type EcosystemCard = {
  id: string
  title: string
  description: string
  image: string
  imageAlt: string
  action: 'terminal' | 'deployments' | 'external' | 'coming-soon'
  imageLabel?: string
  imageLabelTone?: 'research'
  href?: string
  statusSource: 'frontend' | 'service'
}

const cards: Record<string, EcosystemCard> = {
  terminal: {
    id: 'terminal',
    title: 'Terminal',
    description: 'Explore this portfolio through the interactive command terminal.',
    image: '/ecosystem/terminal.svg',
    imageAlt: '',
    action: 'terminal',
    statusSource: 'frontend',
  },
  deployments: {
    id: 'deployments',
    title: 'Deployments',
    description: 'Browse live projects and their deployment status.',
    image: '/ecosystem/deployments.svg',
    imageAlt: '',
    action: 'deployments',
    statusSource: 'frontend',
  },
  gitStatsService: {
    id: 'gitStatsService',
    title: 'GitStatsService',
    description: 'Git statistics and repository insights.',
    image: '/ecosystem/git-stats-service.svg',
    imageAlt: '',
    imageLabel: 'COMING SOON',
    action: 'coming-soon',
    statusSource: 'service',
  },
  transmissionService: {
    id: 'transmissionService',
    title: 'Transmission Service',
    description: 'Coming soon to the platform.',
    image: '/ecosystem/transmission-service.svg',
    imageAlt: '',
    imageLabel: 'COMING SOON',
    action: 'coming-soon',
    statusSource: 'service',
  },
  silicaAnimusService: {
    id: 'silicaAnimusService',
    title: 'Silica Animus Service',
    description: 'In Research and Development.',
    image: '/ecosystem/silica-animus-service.svg',
    imageAlt: '',
    imageLabel: 'R&D',
    imageLabelTone: 'research',
    action: 'coming-soon',
    statusSource: 'service',
  },
  archivum: {
    id: 'archivum',
    title: 'Archivum',
    description: 'In Research and Development.',
    image: '/ecosystem/archivum.svg',
    imageAlt: '',
    imageLabel: 'R&D',
    imageLabelTone: 'research',
    action: 'coming-soon',
    statusSource: 'service',
  },
  auspex: {
    id: 'auspex',
    title: 'Auspex',
    description: 'In Research and Development.',
    image: '/ecosystem/auspex.svg',
    imageAlt: '',
    imageLabel: 'R&D',
    imageLabelTone: 'research',
    action: 'coming-soon',
    statusSource: 'service',
  },
}

const isCompact = ref(typeof window !== 'undefined' && window.matchMedia('(max-width: 1024px)').matches)
const ecosystemCards = Object.values(cards)
let compactQueryList: MediaQueryList | null = null

const getCardState = (card: EcosystemCard): EcosystemCardState => {
  if (card.id === 'terminal' && isCompact.value) {
    return 'unavailable'
  }

  return card.statusSource === 'frontend' ? 'available' : getEcosystemCardState(card.id)
}

const getStateLabel = (state: EcosystemCardState, card: EcosystemCard) => {
  if (card.id === 'terminal' && state === 'unavailable') {
    return 'Unavailable with mobile — please use desktop.'
  }

  return {
    available: '',
    unavailable: 'Unavailable',
    offline: 'Offline',
    maintenance: 'Maintenance',
  }[state]
}

const openCard = (card: EcosystemCard, event: MouseEvent) => {
  if (card.action === 'terminal') {
    window.dispatchEvent(new CustomEvent('open-spirit-command'))
  } else if (card.action === 'deployments' && event.currentTarget instanceof HTMLButtonElement) {
    window.dispatchEvent(
      new CustomEvent('open-deployment-registry', {
        detail: event.currentTarget,
      }),
    )
  }
}

onMounted(() => {
  compactQueryList = window.matchMedia('(max-width: 1024px)')
  compactQueryList.addEventListener('change', updateCompactMode)
})

onUnmounted(() => {
  compactQueryList?.removeEventListener('change', updateCompactMode)
})

const updateCompactMode = (event: MediaQueryListEvent) => {
  isCompact.value = event.matches
}
</script>

<template>
  <section id="sofre-ecosystem" class="sofre-ecosystem section reveal" aria-label="Sofre ecosystem">
    <SectionHeader
      overline="SPANEL"
      title="SOFRE PLATFORM"
      subtitle="A connected suite of tools and services that run this page."
    />

    <div class="sofre-ecosystem__cards">
      <template v-for="card in ecosystemCards" :key="card.id">
        <a
          v-if="card.action === 'external'"
          class="sofre-ecosystem__card"
          :class="`is-${getCardState(card)}`"
          :href="card.href"
          target="_blank"
          rel="noreferrer noopener"
          :aria-label="`${card.title}: ${card.imageLabel || card.description}`"
        >
          <span class="sofre-ecosystem__visual">
            <img class="sofre-ecosystem__image" :src="card.image" :alt="card.imageAlt" loading="lazy" />
            <span
              v-if="card.imageLabel"
              class="sofre-ecosystem__image-label"
              :class="{ 'is-research': card.imageLabelTone === 'research' }"
            >{{ card.imageLabel }}</span>
          </span>
          <span class="sofre-ecosystem__card-content">
            <strong class="sofre-ecosystem__card-title">{{ card.title }}</strong>
            <span class="sofre-ecosystem__card-description">{{ card.description }}</span>
            <span v-if="getCardState(card) !== 'available'" class="sofre-ecosystem__state">
              {{ getStateLabel(getCardState(card), card) }}
            </span>
          </span>
          <span class="sofre-ecosystem__indicator" aria-hidden="true" />
        </a>
        <button
          v-else
          class="sofre-ecosystem__card"
          :class="`is-${getCardState(card)}`"
          type="button"
          :disabled="card.action === 'coming-soon' || (card.id === 'terminal' && isCompact)"
          :aria-label="`${card.title}: ${card.imageLabel || getStateLabel(getCardState(card), card) || card.description}`"
          @click="openCard(card, $event)"
        >
          <span class="sofre-ecosystem__visual">
            <img class="sofre-ecosystem__image" :src="card.image" :alt="card.imageAlt" loading="lazy" />
            <span
              v-if="card.imageLabel"
              class="sofre-ecosystem__image-label"
              :class="{ 'is-research': card.imageLabelTone === 'research' }"
            >{{ card.imageLabel }}</span>
          </span>
          <span class="sofre-ecosystem__card-content">
            <strong class="sofre-ecosystem__card-title">{{ card.title }}</strong>
            <span class="sofre-ecosystem__card-description">{{ card.description }}</span>
            <span v-if="getCardState(card) !== 'available'" class="sofre-ecosystem__state">
              {{ getStateLabel(getCardState(card), card) }}
            </span>
          </span>
          <span class="sofre-ecosystem__indicator" aria-hidden="true" />
        </button>
      </template>
    </div>
  </section>
</template>
