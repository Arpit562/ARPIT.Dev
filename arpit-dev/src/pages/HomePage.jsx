import Hero from '../sections/Hero.jsx'
import About from '../sections/About.jsx'
import Skills from '../sections/Skills.jsx'
import Projects from '../sections/Projects.jsx'
import Journey from '../sections/Journey.jsx'
import Contact from '../sections/Contact.jsx'

function HomePage({ onNavigate }) {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Contact onNavigate={onNavigate} />
      <div className="scroll-tail" aria-hidden="true" />
    </>
  )
}

export default HomePage
