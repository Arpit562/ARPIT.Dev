import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle.jsx'
import { journey } from '../data/journey.js'
import { portfolio } from '../data/portfolio.js'

function About() {
  return (
    <section className="content-section about-section" id="about" aria-labelledby="about-title">
      <div className="section-wrap">
        <SectionTitle index="02" eyebrow="A little about me" id="about-title">
          Making the digital <span className="type-muted">feel tangible.</span>
        </SectionTitle>
        <p className="about-lead" data-reveal>
          I’m {portfolio.name}, a {portfolio.role.toLowerCase()} from {portfolio.location},
          building digital experiences through code, creativity and experimentation.
        </p>
        <dl className="about-facts" data-reveal>
          <div>
            <dt>Education</dt>
            <dd>{portfolio.education}</dd>
          </div>
          <div>
            <dt>Current year</dt>
            <dd>{portfolio.year}</dd>
          </div>
          <div>
            <dt>Experience</dt>
            <dd>{portfolio.experience}</dd>
          </div>
        </dl>
        <div className="home-about-details">
          <div className="home-about-story" data-reveal>
            <h3>From frontend to full stack</h3>
            <p>
              My journey started with frontend development. Now I’m learning how APIs,
              servers and databases work together to power complete applications.
            </p>
          </div>
          <div className="home-about-journey" data-reveal>
            <h3>My journey so far</h3>
            <ol>
              {journey.map((item) => (
                <li key={item.id}>
                  <span>{item.period}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="home-about-skills" data-reveal>
          <h3>Technologies I’m exploring</h3>
          <ul>
            {portfolio.skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </div>
        <Link className="about-section__link" to="/about">
          More about me <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  )
}

export default About
