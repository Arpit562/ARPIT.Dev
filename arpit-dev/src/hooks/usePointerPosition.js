import { useEffect, useRef } from 'react'

const pointer = {
  current: {
    clientX: 0,
    clientY: 0,
    x: 0,
    y: 0,
    speed: 0,
    directionX: 0,
    directionY: 0,
    updatedAt: 0,
    active: false,
    pointerType: 'mouse',
    impulseId: 0,
  },
}
const subscribers = new Set()
let detachTracker

function updatePointer(event, isImpulse = false) {
  if (!event.isPrimary) return

  const now = performance.now()
  const previous = pointer.current
  const elapsed = Math.max(now - previous.updatedAt, 16)
  const deltaX = event.clientX - previous.clientX
  const deltaY = event.clientY - previous.clientY
  const distance = Math.hypot(deltaX, deltaY)
  const isTouch = event.pointerType === 'touch'

  pointer.current = {
    clientX: event.clientX,
    clientY: event.clientY,
    x: (event.clientX / window.innerWidth) * 2 - 1,
    y: 1 - (event.clientY / window.innerHeight) * 2,
    speed: previous.updatedAt ? distance / elapsed : 0,
    directionX: distance ? deltaX / distance : 0,
    directionY: distance ? -deltaY / distance : 0,
    updatedAt: now,
    active: true,
    pointerType: event.pointerType || 'mouse',
    impulseId: previous.impulseId + (isImpulse ? 1 : 0),
  }

  subscribers.forEach((notify) => notify(pointer.current, event))
  if (isTouch && event.type === 'pointerup') pointer.current.active = false
}

function startTracker() {
  if (detachTracker) return

  const handlePointerMove = (event) => updatePointer(event)
  const handlePointerDown = (event) => updatePointer(event, true)
  const handlePointerEnd = (event) => {
    if (event.pointerType === 'touch' || event.type === 'pointercancel') {
      pointer.current.active = false
    }
  }
  const handleLeave = () => {
    pointer.current.active = false
    pointer.current.speed = 0
  }

  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('pointerdown', handlePointerDown, { passive: true })
  window.addEventListener('pointerup', handlePointerEnd, { passive: true })
  window.addEventListener('pointercancel', handlePointerEnd, { passive: true })
  window.addEventListener('blur', handleLeave)
  document.addEventListener('pointerleave', handleLeave)

  detachTracker = () => {
    window.removeEventListener('pointermove', handlePointerMove)
    window.removeEventListener('pointerdown', handlePointerDown)
    window.removeEventListener('pointerup', handlePointerEnd)
    window.removeEventListener('pointercancel', handlePointerEnd)
    window.removeEventListener('blur', handleLeave)
    document.removeEventListener('pointerleave', handleLeave)
    detachTracker = undefined
  }
}

function usePointerPosition(onMove) {
  const onMoveRef = useRef(onMove)

  useEffect(() => {
    onMoveRef.current = onMove
  }, [onMove])

  useEffect(() => {
    const notify = (point, event) => onMoveRef.current?.(point, event)
    subscribers.add(notify)
    startTracker()

    return () => {
      subscribers.delete(notify)
      if (subscribers.size === 0) detachTracker?.()
    }
  }, [])

  return pointer
}

export default usePointerPosition
