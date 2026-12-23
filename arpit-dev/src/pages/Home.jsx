import AboutSection from '../sections/About.jsx'
import ContactSection from '../sections/Contact.jsx'
import Hero from '../sections/Hero.jsx'
import ProjectsSection from '../sections/Projects.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <ContactSection featured />
    </>
  )
}
