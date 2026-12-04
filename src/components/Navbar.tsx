import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { optimizeImageUrl } from '../utils/imageUrl'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/events', label: 'Events' },
  { to: '/ecosystem', label: 'Ecosystem' },
  { to: '/team', label: 'Team' },
  { to: '/gallery', label: 'Gallery' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close drawer on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Close on Escape and lock body scroll when mobile menu is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="main-navbar">
        <div className="navbar-inner">
          {/* Brand Title */}
          <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
            <img
              src={optimizeImageUrl('https://ik.imagekit.io/ecellgcoea/ecell-website/ecellLogo.webp', 160)}
              alt="E-Cell GCOEA Logo"
              className="navbar-logo-img"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            <span className="navbar-logo-title">E-CELL GCOEA</span>
          </Link>

          {/* Hamburger Toggle */}
          <button
            type="button"
            className={`navbar-toggle ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            id="navbar-menu-toggle"
          >
            <span />
            <span />
            <span />
          </button>

          {/* Desktop Nav Links */}
          <ul className="navbar-links" id="navbar-links">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                  end={item.to === '/'}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/contact" className="navbar-cta">
                Join Us
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation Drawer — Rendered outside <nav> so backdrop-filter never traps fixed positioning */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-nav-drawer ${menuOpen ? 'open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-nav-list">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) => (isActive ? 'active' : '')}
                onClick={() => setMenuOpen(false)}
                end={item.to === '/'}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink
              to="/contact"
              className="mobile-nav-cta"
              onClick={() => setMenuOpen(false)}
            >
              Join Us
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  )
}
