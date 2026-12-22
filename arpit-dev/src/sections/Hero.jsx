import { ArrowDown, ArrowUpRight } from 'lucide-react'

function Hero() {
  return (
    <section className="hero-section" id="home" data-room-section>
      <p className="hero-kicker">The Impossible Room — A Developer Experience</p>
      <h1 className="hero-title">Enter the <em>impossible.</em></h1>
      <p className="hero-description">
        Building digital experiences beyond ordinary boundaries.
      </p>
      <div className="hero-actions">
        <a className="button button-primary" href="#about">
          Enter my world <ArrowDown size={16} aria-hidden="true" />
        </a>
        <a className="button" href="#projects">
          Explore projects <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <a className="scroll-cue" href="#about">Scroll to enter</a>
    </section>
  )
}

export default Hero
