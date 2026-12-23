import { useEffect, useRef } from 'react'

function GrainOverlay() {
  const overlayRef = useRef(null)

  useEffect(() => {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    if (!context) return undefined

    canvas.width = 160
    canvas.height = 160
    const image = context.createImageData(canvas.width, canvas.height)

    for (let pixel = 0; pixel < image.data.length; pixel += 4) {
      const shade = Math.random() > 0.5 ? 255 : 0
      image.data[pixel] = shade
      image.data[pixel + 1] = shade
      image.data[pixel + 2] = shade
      image.data[pixel + 3] = 18 + Math.floor(Math.random() * 24)
    }

    context.putImageData(image, 0, 0)
    overlayRef.current.style.backgroundImage = `url(${canvas.toDataURL('image/png')})`
    return undefined
  }, [])

  return <div className="grain-overlay" aria-hidden="true" ref={overlayRef} />
}

export default GrainOverlay
