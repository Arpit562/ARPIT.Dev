import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects.js'

function Projects() {
  return (
    <section className="content-section" id="projects" data-room-section aria-labelledby="projects-title">
      <div className="section-content" data-reveal>
        <p className="section-kicker">04 / The gallery</p>
        <h2 className="section-heading" id="projects-title">Selected <em>projects.</em></h2>
        {projects.length > 0 ? (
          <div className="projects-list" data-stagger>
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <span className="project-number">{project.category ?? 'PROJECT'}</span>
                <div className="project-copy">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  {project.stack?.length > 0 && (
                    <div className="tag-list" aria-label="Technology stack">
                      {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
                    </div>
                  )}
                  <div className="project-links">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer">
                        Repository <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                    {project.liveDemo && (
                      <a href={project.liveDemo} target="_blank" rel="noreferrer">
                        Live demo <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-state">
            No project details or repository links were present in the audited project.
          </p>
        )}
      </div>
    </section>
  )
}

export default Projects
