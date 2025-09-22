import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="nav">
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" onClick={closeMenu}>
          <span className="nav__logo" aria-hidden="true">⚡</span>
          <span className="nav__title">Automation &amp; Abundance Co.</span>
        </Link>
        <button
          type="button"
          className="nav__toggle"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="nav-menu"
        >
          <span className="sr-only">Toggle navigation</span>
          <span className="nav__toggle-line" />
          <span className="nav__toggle-line" />
          <span className="nav__toggle-line" />
        </button>
        <nav id="nav-menu" className={`nav__links ${isOpen ? 'is-open' : ''}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `nav__link${isActive ? ' nav__link--active' : ''}`
              }
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/login" className="btn btn-outline nav__cta" onClick={closeMenu}>
            Log In
          </Link>
          <Link to="/signup" className="btn nav__cta" onClick={closeMenu}>
            Start Free Trial
          </Link>
        </nav>
      </div>
    </header>
  );
}
