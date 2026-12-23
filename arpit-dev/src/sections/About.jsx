import SectionTitle from '../components/SectionTitle.jsx'
import { portfolio } from '../data/portfolio.js'

function About() {
  return (
    <section className="content-section about-section" id="about" aria-labelledby="about-title">
      <div className="section-wrap">
        <SectionTitle index="02" eyebrow="A little about me" id="about-title">
          Making the digital <span className="type-muted">feel tangible.</span>
        </SectionTitle>
        <p className="about-lead" data-reveal>
          I’m {portfolio.name}, a {portfolio.role.toLowerCase()} building digital experiences
          through code, creativity and experimentation.
        </p>
      </div>
    </section>
  )
}

export default About
