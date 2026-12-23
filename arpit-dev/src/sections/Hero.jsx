import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow" data-reveal><span>01</span>Portfolio / 2026</p>
        <h1 className="hero-title" id="hero-title" data-hero-title>
          <span>CREATIVE</span>
          <span>DEVELOPER<span className="title-period">.</span></span>
        </h1>
        <p className="hero-description" data-reveal>
          Building digital experiences through code, creativity and experimentation.
        </p>
        <div className="hero-actions" data-reveal>
          <Link className="button button--light" to="/projects">Explore projects <span aria-hidden="true">↘</span></Link>
          <Link className="button button--quiet" to="/about">About me <span aria-hidden="true">↘</span></Link>
        </div>
      </div>
      <div className="hero-footnote" aria-hidden="true">
        <span>CODE / FORM / MOTION</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  )
}

export default Hero
