import { skillGroups, skills } from '../data/skills.js'

function Skills() {
  return (
    <section className="content-section" id="skills" data-room-section aria-labelledby="skills-title">
      <div className="section-content" data-reveal>
        <p className="section-kicker">03 / The workshop</p>
        <h2 className="section-heading" id="skills-title">Technical <em>skills.</em></h2>
        <div className="skills-grid" data-stagger>
          {skillGroups.map((group) => {
            const groupSkills = skills.filter((skill) => skill.category === group.id)
            return (
              <article className="skill-card" key={group.id}>
                <span className="skill-index">Technical discipline</span>
                <h3>{group.title}</h3>
                {groupSkills.length > 0 ? (
                  <ul className="skill-list">
                    {groupSkills.map((skill) => <li key={skill.id}>{skill.name}</li>)}
                  </ul>
                ) : (
                  <p>No verified entries were included in the audited portfolio.</p>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
