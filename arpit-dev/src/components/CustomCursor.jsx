import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react'
import gsap from 'gsap'
import usePointerPosition from '../hooks/usePointerPosition.js'
import useReducedMotion from '../hooks/useReducedMotion.js'

const finePointerQuery = '(hover: hover) and (pointer: fine)'

function subscribeFinePointer(callback) {
  const query = window.matchMedia(finePointerQuery)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

function hasFinePointer() {
  return window.matchMedia(finePointerQuery).matches
}

function getServerSnapshot() {
  return false
}

function CustomCursor() {
  const cursorRef = useRef(null)
  const rippleLayerRef = useRef(null)
  const xTo = useRef(null)
  const yTo = useRef(null)
  const timers = useRef(new Set())
  const reducedMotion = useReducedMotion()
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    hasFinePointer,
    getServerSnapshot,
  )

  const createRipple = useCallback((x, y, className, intensity = 1) => {
    const layer = rippleLayerRef.current
    if (!layer) return

    const ripple = document.createElement('span')
    ripple.className = className
    ripple.style.left = `${x}px`
    ripple.style.top = `${y}px`
    ripple.style.opacity = String(Math.min(intensity, 1))
    layer.append(ripple)
    const timer = window.setTimeout(() => {
      ripple.remove()
      timers.current.delete(timer)
    }, className === 'cursor-trail' ? 720 : 980)
    timers.current.add(timer)
  }, [])

  const handlePointerMove = useCallback((point, event) => {
    xTo.current?.(point.clientX)
    yTo.current?.(point.clientY)
    cursorRef.current?.classList.toggle(
      'is-over-link',
      Boolean(event.target.closest('a, button, input, textarea')),
    )
    cursorRef.current?.classList.toggle(
      'is-over-input',
      Boolean(event.target.closest('input, textarea, [contenteditable="true"]')),
    )

  }, [])

  usePointerPosition(handlePointerMove)

  useEffect(() => {
    if (!finePointer || reducedMotion) return undefined

    document.documentElement.classList.add('has-custom-cursor')
    xTo.current = gsap.quickTo(cursorRef.current, 'x', { duration: 0.22, ease: 'power3.out' })
    yTo.current = gsap.quickTo(cursorRef.current, 'y', { duration: 0.22, ease: 'power3.out' })
    const activeTimers = timers.current
    const rippleLayer = rippleLayerRef.current

    function handleClick(event) {
      createRipple(event.clientX, event.clientY, 'cursor-ripple')
    }

    window.addEventListener('click', handleClick)
    return () => {
      window.removeEventListener('click', handleClick)
      document.documentElement.classList.remove('has-custom-cursor')
      xTo.current = null
      yTo.current = null
      activeTimers.forEach((timer) => window.clearTimeout(timer))
      activeTimers.clear()
      rippleLayer?.replaceChildren()
    }
  }, [createRipple, finePointer, reducedMotion])

  if (!finePointer || reducedMotion) return null

  return (
    <>
      <div className="custom-cursor" aria-hidden="true">
        <svg className="custom-cursor__arrow" ref={cursorRef} viewBox="0 0 24 24">
          <path d="M4 3.5 20 12 13 13.5 10 21 4 3.5Z" fill="#f2f2f2" stroke="#070707" strokeWidth="1.3" />
        </svg>
      </div>
      <div className="cursor-ripples" aria-hidden="true" ref={rippleLayerRef} />
    </>
  )
}

export default CustomCursor
