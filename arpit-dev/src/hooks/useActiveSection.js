import { useEffect, useState } from 'react'
import { navigationSections } from '../data/portfolio.js'

function useActiveSection(scopeKey) {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sectionIds = [...new Set(navigationSections.map(({ id }) => id))]
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!('IntersectionObserver' in window)) return undefined

    const visibleIds = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleIds.add(entry.target.id)
          else visibleIds.delete(entry.target.id)
        })

        const visibleSections = sections
          .filter((section) => visibleIds.has(section.id))
          .sort((first, second) => first.getBoundingClientRect().top - second.getBoundingClientRect().top)

        if (visibleSections[0]) setActiveSection(visibleSections[0].id)
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [scopeKey])

  return activeSection
}

export default useActiveSection
