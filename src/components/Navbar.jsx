import { useState } from 'react'

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Resume', '#resume'],
  ['Certificates', '#certificates'],
  ['Services', '#services'],
  ['Portfolio', '#portfolio'],
  // ['Blog', '#blog'],
  ['Contact', '#contact'],
]

function Navbar({ onThemeChange }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <button
        className="button-toggle"
        id="buttonToggle"
        type="button"
        aria-label="Toggle navigation"
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span></span>
      </button>

      <header className={`header header--top ${menuOpen ? 'header--open' : ''}`} id="header">
        <div className="header__container">
          <div className="header__logo">
            <a className="header__logo-mark" href="#home" aria-label="Gela Serda - Home">
              G
            </a>
          </div>

          <nav
            className="header__nav"
            id="primary-navigation"
            aria-label="Primary navigation"
          >
            <button
              className="header__nav__cross"
              type="button"
              aria-label="Close navigation"
              onClick={() => setMenuOpen(false)}
            >
              <i className="bi bi-x-lg"></i>
            </button>
            <ul className="nav">
              {links.map(([label, href], index) => (
                <li className="nav__item" key={href}>
                  <a
                    className={`nav__link ${index === 0 ? 'active' : ''}`}
                    href={href}
                    aria-current={index === 0 ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__switch-mode">
            <div className="switch-mode">
              <button
                className="switch-mode__icon switch-mode--light"
                type="button"
                title="Light mode"
                onClick={() => onThemeChange('light')}
              >
                <i className="bi bi-sun"></i>
              </button>
              <button
                className="switch-mode__icon switch-mode--dark"
                type="button"
                title="Dark mode"
                onClick={() => onThemeChange('dark')}
              >
                <i className="bi bi-moon-fill"></i>
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Navbar
