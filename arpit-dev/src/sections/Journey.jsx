import SectionTitle from '../components/SectionTitle.jsx'
import { journey } from '../data/journey.js'

function Journey() {
  return (
    <section className="content-section journey-section" id="journey" aria-labelledby="journey-title">
      <div className="section-wrap">
        <SectionTitle index="05" eyebrow="Developer journey" id="journey-title">
          Learning through <span className="type-muted">making.</span>
        </SectionTitle>
        {journey.length > 0 ? (
          <ol className="journey-list">
            {journey.map((item) => (
              <li className="journey-item" key={item.id} data-reveal>
                <span className="journey-item__period">{item.period}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="empty-note" data-reveal>
            Verified milestones will be added as they are supplied.
          </p>
        )}
      </div>
    </section>
  )
}

export default Journey
