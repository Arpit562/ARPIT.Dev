
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Hero() {
  const name = 'ARPIT KUMAR PRAJAPATA'
  const [typedName, setTypedName] = useState('')

  useEffect(() => {
    let index = 0

    const typing = setInterval(() => {
      index++
      setTypedName(name.slice(0, index))

      if (index >= name.length) {
        clearInterval(typing)
      }
    }, 110)

    return () => clearInterval(typing)
  }, [])

  return (
    <section
      className="hero-section"
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="hero-copy">

        <p className="eyebrow" data-reveal>
          <span>01</span> Portfolio / 2026
        </p>

        <h1
          className="hero-title flex flex-col items-start leading-tight"
          id="hero-title"
          data-hero-title
        >
          <span className="text-[clamp(2rem,6vw,5rem)] font-semibold tracking-tight">
            {typedName}
            <span className="animate-pulse ml-1">|</span>
          </span>
  
          
        </h1>
<h3 className="mt-5  items-start  text-2xl sm:text-3xl md:text-4xl font-light uppercase tracking-[0.12em] leading-[1.15] text-white/80">
  <span className="block">DESIGNING     THE DIGITAL.</span>
</h3>
        <p className="hero-description mt-6" data-reveal>
          Building digital experiences through code, creativity and experimentation.
        </p>

        <div className="hero-actions" data-reveal>
          <Link className="button button--light" to="/projects">
            Explore projects <span aria-hidden="true">↘</span>
          </Link>

          <Link className="button button--quiet" to="/about">
            About me <span aria-hidden="true">↘</span>
          </Link>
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
