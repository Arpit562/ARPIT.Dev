import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navigationSections, portfolio } from '../data/portfolio.js'
import { roomPaths } from '../data/routes.js'

function Navbar({ currentRoomId, isHome, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  function handleNavigation(event, roomId) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return

    event.preventDefault()
    closeMenu()
    onNavigate(roomId)
  }

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link
          className="brand"
          to="/"
          onClick={(event) => handleNavigation(event, 'home')}
          aria-label={`${portfolio.brand}, home`}
        >
          <span className="brand-mark">A</span>
          <span>{portfolio.brand}</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <div className={`nav-links${menuOpen ? ' is-open' : ''}`} id="primary-links">
          {navigationSections.map(({ id, label }) => (
            <Link
              className={[
                id === 'contact' ? 'nav-contact' : '',
                currentRoomId === id ? 'is-active' : '',
              ].filter(Boolean).join(' ')}
              key={id}
              to={roomPaths[id]}
              onClick={(event) => handleNavigation(event, id)}
              aria-current={
                currentRoomId === id ? (isHome ? 'location' : 'page') : undefined
              }
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
