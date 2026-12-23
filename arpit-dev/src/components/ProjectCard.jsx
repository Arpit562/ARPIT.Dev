import { useEffect, useRef } from 'react'
import gsap from 'gsap'

function ProjectCard({ project, index }) {
  const cardRef = useRef(null)
  const imageRef = useRef(null)
  const rotateX = useRef(null)
  const rotateY = useRef(null)
  const imageX = useRef(null)
  const imageY = useRef(null)

  useEffect(() => {
    const card = cardRef.current
    const image = imageRef.current
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    rotateX.current = gsap.quickTo(card, 'rotationX', { duration: 0.45, ease: 'power3.out' })
    rotateY.current = gsap.quickTo(card, 'rotationY', { duration: 0.45, ease: 'power3.out' })
    imageX.current = image
      ? gsap.quickTo(image, 'x', { duration: 0.55, ease: 'power3.out' })
      : null
    imageY.current = image
      ? gsap.quickTo(image, 'y', { duration: 0.55, ease: 'power3.out' })
      : null

    return () => {
      gsap.killTweensOf(card)
      if (image) gsap.killTweensOf(image)
    }
  }, [])

  function handlePointerMove(event) {
    if (event.pointerType === 'touch' || !cardRef.current) return
    const bounds = cardRef.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    rotateX.current?.((0.5 - y) * 5)
    rotateY.current?.((x - 0.5) * 7)
    imageX.current?.((0.5 - x) * 8)
    imageY.current?.((0.5 - y) * 8)
  }

  function handlePointerLeave() {
    rotateX.current?.(0)
    rotateY.current?.(0)
    imageX.current?.(0)
    imageY.current?.(0)
  }

  return (
    <article
      className="project-card"
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-project-card
    >
      {project.image && (
        <div className="project-card__media">
          <img
            ref={imageRef}
            src={project.image}
            alt={project.imageAlt ?? ''}
            loading="lazy"
          />
        </div>
      )}
      <div className="project-card__body">
        <p className="eyebrow"><span>{String(index + 1).padStart(2, '0')}</span>{project.category ?? 'Project'}</p>
        <h3>{project.name}</h3>
        <p className="project-card__description">{project.description}</p>
        {project.stack?.length > 0 && (
          <ul className="tag-list" aria-label="Technology stack">
            {project.stack.map((item) => <li className="tag" key={item}>{item}</li>)}
          </ul>
        )}
        {(project.github || project.liveDemo) && (
          <div className="project-card__links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer">Repository <span aria-hidden="true">↗</span></a>
            )}
            {project.liveDemo && (
              <a href={project.liveDemo} target="_blank" rel="noreferrer">Live demo <span aria-hidden="true">↗</span></a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
