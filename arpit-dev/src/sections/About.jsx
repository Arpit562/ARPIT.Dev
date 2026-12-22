import { portfolio } from '../data/portfolio.js'

function About() {
  const { about } = portfolio

  return (
    <section className="content-section" id="about" data-room-section aria-labelledby="about-title">
      <div className="section-content" data-reveal>
        <p className="section-kicker">02 / The portrait room</p>
        <p className="about-identity">
          {portfolio.name}
          <span>{portfolio.role}</span>
        </p>
        <div className="about-grid">
          <div className="about-copy">
            <h2 className="section-heading" id="about-title">About <em>me.</em></h2>
            {about.paragraphs.length > 0 ? (
              about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
            ) : (
              <p className="empty-state">A biography has not been added to the existing portfolio yet.</p>
            )}
          </div>
          <div className="about-details">
            {[
              ['Background', 'Add verified education, work, or personal background.'],
              ['Learning journey', 'Add the real milestones that shaped your development.'],
              ['Technical interests', 'Add current interests and areas of focus.'],
            ].map(([label, message]) => (
              <article className="about-detail" key={label}>
                <h3>{label}</h3>
                <p>{message}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
