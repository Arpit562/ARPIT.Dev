import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initScrollAnimations() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const context = gsap.context(() => {
    const reveals = gsap.utils.toArray('[data-reveal]')
    const staggerGroups = gsap.utils.toArray('[data-stagger]')

    if (reducedMotion) {
      gsap.set(reveals, { autoAlpha: 1, y: 0 })
      staggerGroups.forEach((group) => gsap.set(group.children, { autoAlpha: 1, y: 0 }))
      return
    }

    const heroLines = gsap.utils.toArray('[data-hero-title] > span')
    gsap.fromTo(heroLines, {
      autoAlpha: 0,
      yPercent: 110,
    }, {
      autoAlpha: 1,
      yPercent: 0,
      duration: 1,
      stagger: 0.14,
      ease: 'power4.out',
      clearProps: 'all',
    })

    reveals.forEach((element) => {
      gsap.fromTo(element, {
        autoAlpha: 0,
        y: 24,
      }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          once: true,
        },
      })
    })

    staggerGroups.forEach((group) => {
      gsap.fromTo(group.children, {
        autoAlpha: 0,
        y: 28,
      }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.72,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true,
        },
      })
    })
  })

  ScrollTrigger.refresh()
  return () => context.revert()
}
