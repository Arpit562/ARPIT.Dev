import { NavLink } from 'react-router-dom'
import { navigationSections, portfolio } from '../data/portfolio.js'

function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <NavLink className="brand" to="/" aria-label={`${portfolio.brand}, home`}>
          {portfolio.brand}
        </NavLink>
        <ul className="nav-links">
          {navigationSections.map(({ id, path, label }) => (
            <li key={id}>
              <NavLink
                to={path}
                end={path === '/'}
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
