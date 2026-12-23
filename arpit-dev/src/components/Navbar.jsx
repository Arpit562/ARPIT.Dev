import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navigationSections, portfolio } from '../data/portfolio.js'

function Navbar() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <NavLink className="brand" to="/" onClick={closeMenu} aria-label={`${portfolio.brand}, home`}>
          {portfolio.brand}
        </NavLink>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? '✕' : '☰'}
        </button>

        <ul id="nav-links" className={open ? 'nav-links is-open' : 'nav-links'}>
          {navigationSections.map(({ id, path, label }) => (
            <li key={id}>
              <NavLink
                to={path}
                end={path === '/'}
                onClick={closeMenu}
                className={({ isActive }) => (isActive ? 'is-active' : undefined)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar