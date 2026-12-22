import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function useRoomScrollProgress({
  enabled = false,
  reducedMotion = false,
} = {}) {
  const scrollState = useRef({ progress: 0 })
  useEffect(() => {
    if (!enabled) return undefined

    gsap.registerPlugin(ScrollTrigger)

    const tween = gsap.to(scrollState.current, {
      progress: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '#room-scroll-track',
        start: 'top top',
        end: 'bottom bottom',
        scrub: reducedMotion ? true : 1.5,
        pin: '#world-canvas',
        pinSpacing: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })

    ScrollTrigger.refresh()

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [enabled, reducedMotion])

  return scrollState
}
