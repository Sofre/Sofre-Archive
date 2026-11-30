<script setup lang="ts">
import SectionHeader from './SectionHeader.vue'
import { Mail, Link2, Network } from '@lucide/vue'
import { portfolioData } from '../data/portfolio'
</script>

<template>
  <section id="transmission" class="transmission section reveal" aria-label="Contact information">
    <SectionHeader
      overline="CONTACTS"
      title="DIRECT CONTACTS"
    />

    <nav class="transmission__contacts" aria-label="Contact links">
      <a class="transmission__contact" :href="`mailto:${portfolioData.contact.email}`">
        <Mail :size="20" aria-hidden="true" />
        <span><small>EMAIL</small><strong>{{ portfolioData.contact.email }}</strong></span>
      </a>
      <a class="transmission__contact" :href="portfolioData.contact.github" target="_blank" rel="noreferrer noopener">
        <Link2 :size="20" aria-hidden="true" />
        <span><small>GITHUB</small><strong>Sofre</strong></span>
      </a>
      <a class="transmission__contact" :href="portfolioData.contact.linkedin" target="_blank" rel="noreferrer noopener">
        <Network :size="20" aria-hidden="true" />
        <span><small>LINKEDIN</small><strong>Dushko Sofronievski</strong></span>
      </a>
      <a class="transmission__contact" :href="portfolioData.contact.facebook" target="_blank" rel="noreferrer noopener">
        <Link2 :size="20" aria-hidden="true" />
        <span><small>FACEBOOK</small><strong>Dushko Sofronievski</strong></span>
      </a>
      <a class="transmission__contact" :href="portfolioData.contact.instagram" target="_blank" rel="noreferrer noopener">
        <Link2 :size="20" aria-hidden="true" />
        <span><small>INSTAGRAM</small><strong>@dukisofronievski</strong></span>
      </a>
    </nav>
  </section>
</template>
