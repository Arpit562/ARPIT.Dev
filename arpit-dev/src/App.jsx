import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initScrollAnimations } from './animations/scrollAnimations.js'
import CustomCursor from './components/CustomCursor.jsx'
import GrainOverlay from './components/GrainOverlay.jsx'
import Navbar from './components/Navbar.jsx'
import SceneErrorBoundary from './components/SceneErrorBoundary.jsx'
import About from './sections/About.jsx'
import Contact from './sections/Contact.jsx'
import Expertise from './sections/Expertise.jsx'
import Hero from './sections/Hero.jsx'
import Journey from './sections/Journey.jsx'
import Projects from './sections/Projects.jsx'
import NotFound from './pages/NotFound.jsx'

const MainScene = lazy(() => import('./scenes/MainScene.jsx'))

const pageTitles = {
  '/': 'Home',
  '/about': 'About',
  '/expertise': 'Expertise',
  '/projects': 'Projects',
  '/journey': 'Journey',
  '/contact': 'Contact',
}

function RouteEffects() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const previousLocation = useRef(null)
  const scrollPositions = useRef(new Map())

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => {
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useLayoutEffect(() => {
    const previous = previousLocation.current
    if (previous) scrollPositions.current.set(previous.key, window.scrollY)

    const nextScrollY = navigationType === 'POP' && previous
      ? scrollPositions.current.get(location.key) ?? 0
      : 0

    previousLocation.current = { key: location.key }
    window.scrollTo({ top: nextScrollY, behavior: 'instant' })
    document.title = `${pageTitles[location.pathname] ?? 'Page not found'} — ARPIT.DEV`

    const cleanupAnimations = initScrollAnimations()
    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      cleanupAnimations()
      window.cancelAnimationFrame(refreshFrame)
    }
  }, [location.key, location.pathname, navigationType])

  return null
}

function SiteLayout() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SceneErrorBoundary>
        <Suspense fallback={<div className="scene-fallback" aria-hidden="true" />}>
          <MainScene />
        </Suspense>
      </SceneErrorBoundary>
      <GrainOverlay />
      <CustomCursor />
      <Navbar />
      <RouteEffects />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<About />} />
          <Route path="/expertise" element={<Expertise />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <SiteLayout />
    </BrowserRouter>
  )
}

export default App
