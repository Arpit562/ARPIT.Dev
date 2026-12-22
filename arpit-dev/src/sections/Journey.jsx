import { journey } from '../data/journey.js'

function Journey() {
  return (
    <section className="content-section" id="journey" data-room-section aria-labelledby="journey-title">
      <div className="section-content" data-reveal>
        <p className="section-kicker">05 / The stairwell</p>
        <h2 className="section-heading" id="journey-title">Developer <em>journey.</em></h2>
        {journey.length > 0 ? (
          <div className="journey-list" data-stagger>
            {journey.map((item) => (
              <article className="journey-item" key={item.id}>
                <span className="journey-year">{item.period}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-state">No verified education, role, or milestone history was included in the audited project.</p>
        )}
      </div>
    </section>
  )
}

export default Journey
