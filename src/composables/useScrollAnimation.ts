import { onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollAnimation(selector = '.reveal') {
  const initialize = () => {
    context?.revert()
    context = null

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      return
    }

    context = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>(selector)
      elements.forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 26 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
            },
          },
        )
      })
    })
  }

  let context: gsap.Context | null = null

  onMounted(initialize)

  onUnmounted(() => {
    context?.revert()
  })

  return initialize
}
