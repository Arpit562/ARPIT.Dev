import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  cardRevealTo,
  sectionRevealFrom,
  sectionRevealTo,
} from './transitions.js'

gsap.registerPlugin(ScrollTrigger)

export function initScrollAnimations(scope = document) {
  const context = gsap.context(() => {
    const progressBar = scope.querySelector('[data-scroll-progress]')

    if (progressBar) {
      gsap.fromTo(
        progressBar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'max',
            scrub: true,
          },
        },
      )
    }

    const revealElements = gsap.utils.toArray('[data-reveal]', scope)
    const staggerGroups = gsap.utils.toArray('[data-stagger]', scope)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(revealElements, { autoAlpha: 1, y: 0 })
      staggerGroups.forEach((group) => gsap.set(group.children, { autoAlpha: 1, y: 0 }))
      return
    }

    revealElements.forEach((element) => {
      gsap.fromTo(element, sectionRevealFrom, {
        ...sectionRevealTo,
        scrollTrigger: {
          trigger: element,
          start: 'top 84%',
          once: true,
        },
      })
    })

    staggerGroups.forEach((group) => {
      gsap.fromTo(group.children, sectionRevealFrom, {
        ...cardRevealTo,
        scrollTrigger: {
          trigger: group,
          start: 'top 84%',
          once: true,
        },
      })
    })

    const heroElements = gsap.utils.toArray('[data-hero-enter]', scope)
    if (heroElements.length) {
      gsap.fromTo(
        heroElements,
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'opacity,visibility,transform',
        },
      )
    }
  }, scope)

  return () => context.revert()
}
