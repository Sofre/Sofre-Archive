import { createRouter, createWebHistory } from 'vue-router'
import ArchiveView from '../views/ArchiveView.vue'

declare module 'vue-router' {
  interface RouteMeta {
    description?: string
    section?: string
    title?: string
  }
}

const siteUrl = 'https://sofre.space'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: ArchiveView,
      meta: {
        title: 'Dushko Sofronievski | PERSONAL ENGINEERING SPACE',
        description:
          "Explore Dushko Sofronievski's engineering portfolio, featuring backend development, AI systems, industrial automation, research, and projects.",
      },
    },
    {
      path: '/archive',
      name: 'archive',
      redirect: { name: 'home' },
    },
    {
      path: '/deployments',
      name: 'deployments',
      component: ArchiveView,
      meta: {
        section: 'deployments',
        title: 'Engineering Projects | Dushko Sofronievski',
        description:
          'Explore completed software, AI, automation, and web projects by Dushko Sofronievski, including live deployments and technical details.',
      },
    },
    {
      path: '/research',
      name: 'research',
      component: ArchiveView,
      meta: {
        section: 'research',
        title: 'Research & Publications | Dushko Sofronievski',
        description:
          "Read about Dushko Sofronievski's research in multi-agent AI, conflict simulation, deterministic validation, and decision systems.",
      },
    },
    {
      path: '/transmission',
      name: 'transmission',
      component: ArchiveView,
      meta: {
        section: 'transmission',
        title: 'Contact | Dushko Sofronievski',
        description:
          'Contact Dushko Sofronievski about software engineering opportunities, technical collaboration, and project inquiries.',
      },
    },
  ],
})

const setMetaContent = (attribute: 'name' | 'property', key: string, content: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)

  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.append(tag)
  }

  tag.content = content
}

router.afterEach((to) => {
  const title = to.meta.title ?? 'Dushko Sofronievski | PERSONAL ENGINEERING SPACE'
  const description =
    to.meta.description ??
    "Explore Dushko Sofronievski's engineering portfolio, featuring backend development, AI systems, industrial automation, research, and projects."
  const canonicalUrl = new URL(to.path, siteUrl).href

  document.title = title
  setMetaContent('name', 'description', description)
  setMetaContent('property', 'og:title', title)
  setMetaContent('property', 'og:description', description)
  setMetaContent('property', 'og:url', canonicalUrl)
  setMetaContent('name', 'twitter:title', title)
  setMetaContent('name', 'twitter:description', description)

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.append(canonical)
  }
  canonical.href = canonicalUrl
})

export default router
