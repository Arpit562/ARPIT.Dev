import { lazy, Suspense, useCallback, useEffect, useRef } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import SceneErrorBoundary from './components/SceneErrorBoundary.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFound from './pages/NotFound.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Journey from './sections/Journey.jsx'
import Contact from './sections/Contact.jsx'
import { portfolio } from './data/portfolio.js'
import { getRoomId, roomPaths } from './data/routes.js'
import useActiveSection from './hooks/useActiveSection.js'
import './App.css'

const SpaceBackground = lazy(() => import('./components/SpaceBackground.jsx'))

function Experience() {
  const location = useLocation()
  const navigate = useNavigate()
  const navigationRef = useRef(null)
  const activeSection = useActiveSection(location.pathname)
  const isHome = location.pathname === '/'
  const routeRoomId = getRoomId(location.pathname) ?? 'home'
  const currentRoomId = isHome ? activeSection : routeRoomId

  const navigateToRoom = useCallback((roomId) => {
    const targetPath = roomPaths[roomId] ?? '/'
    if (location.pathname === targetPath) return
    navigate(targetPath)
  }, [location.pathname, navigate])

  const requestRoomNavigation = useCallback((roomId) => {
    if (navigationRef.current) {
      navigationRef.current(roomId)
      return
    }

    navigateToRoom(roomId)
  }, [navigateToRoom])

  function handleHomeLink(event) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return

    event.preventDefault()
    requestRoomNavigation('home')
  }

  useEffect(() => {
    if (!isHome) return undefined

    let disposed = false
    let cleanup

    import('./animations/scrollAnimations.js')
      .then(({ initScrollAnimations }) => {
        if (!disposed) cleanup = initScrollAnimations()
      })
      .catch((error) => {
        console.error('Unable to initialize scroll animations.', error)
      })

    return () => {
      disposed = true
      cleanup?.()
    }
  }, [isHome])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  return (
    <>
      <Navbar
        currentRoomId={currentRoomId}
        isHome={isHome}
        onNavigate={requestRoomNavigation}
      />
      <div className="scroll-progress" data-scroll-progress aria-hidden="true" />
      <main
        id="room-scroll-track"
        className={isHome ? 'room-scroll-track is-home' : 'room-scroll-track is-single-room'}
      >
        <SceneErrorBoundary fallback={<div className="world-loading-placeholder" role="status">3D room unavailable. Portfolio content remains accessible.</div>}>
          <Suspense fallback={<div className="world-loading-placeholder" aria-hidden="true" />}>
            <SpaceBackground
              currentRoomId={currentRoomId}
              routeRoomId={routeRoomId}
              isHome={isHome}
              navigationRef={navigationRef}
              onRouteChange={navigateToRoom}
            />
          </Suspense>
        </SceneErrorBoundary>
        <Routes>
          <Route path="/" element={<HomePage onNavigate={requestRoomNavigation} />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/contact" element={<Contact onNavigate={requestRoomNavigation} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <Link
          className="brand"
          to="/"
          onClick={handleHomeLink}
          aria-label={`${portfolio.brand}, back home`}
        >
          <span className="brand-mark">A</span>
          <span>{portfolio.brand}</span>
        </Link>
        <p>{portfolio.footerNote}</p>
        <Link
          to="/"
          className="back-to-top"
          onClick={handleHomeLink}
        >
          Return home ↑
        </Link>
      </footer>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Experience />
    </BrowserRouter>
  )
}

export default App
