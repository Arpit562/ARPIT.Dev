import ProjectCard from '../components/ProjectCard.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { projects } from '../data/projects.js'
import { Link } from 'react-router-dom'

function Projects() {
  return (
    <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="section-wrap">
        <SectionTitle index="04" eyebrow="Selected work" id="projects-title">
          Built with <span className="type-muted">intention.</span>
        </SectionTitle>
        {projects.length > 0 ? (
          <div className="projects-grid" data-stagger>
            {projects.slice(0, 3).map((project, index) => (
              <ProjectCard key={project.id ?? project.name} project={project} index={index} />
            ))}
          </div>
        ) : (
          <p className="empty-note" data-reveal>
            Project details and verified links will be added here.
          </p>
        )}
        {projects.length > 0 && (
          <Link className="button button--quiet projects-section__more" to="/projects">
            View all projects <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
    </section>
  )
}

export default Projects
