import SectionTitle from '../components/SectionTitle.jsx'
import { skillGroups } from '../data/skills.js'

function Expertise() {
  return (
    <section className="content-section expertise-section" id="expertise" aria-labelledby="expertise-title">
      <div className="section-wrap">
        <SectionTitle index="03" eyebrow="Things I work with" id="expertise-title">
          A practical <span className="type-muted">toolkit.</span>
        </SectionTitle>
        <div className="expertise-grid" data-stagger>
          {skillGroups.map((group, index) => (
            <article className="expertise-group" key={group.id}>
              <span className="expertise-group__index">0{index + 1}</span>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Expertise
