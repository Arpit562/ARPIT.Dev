import ProjectCard from '../components/ProjectCard.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { projects } from '../data/projects.js'

function Projects() {
  return (
    <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="section-wrap">
        <SectionTitle index="04" eyebrow="Selected work" id="projects-title">
          Built with <span className="type-muted">intention.</span>
        </SectionTitle>
        {projects.length > 0 ? (
          <div className="projects-grid" data-stagger>
            {projects.map((project, index) => (
              <ProjectCard key={project.id ?? project.name} project={project} index={index} />
            ))}
          </div>
        ) : (
          <p className="empty-note" data-reveal>
            Project details and verified links will be added here.
          </p>
        )}
      </div>
    </section>
  )
}

export default Projects
