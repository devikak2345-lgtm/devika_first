import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = ['home', 'about', 'education', 'skills', 'projects', 'contact']
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(`#${id}`)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <a href="#home" className="navbar-logo" onClick={e => handleNav(e, '#home')}>
            Devika_K.
          </a>

          <div className="navbar-links">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={active === link.href ? 'active' : ''}
                onClick={e => handleNav(e, link.href)}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="navbar-cta" onClick={e => handleNav(e, '#contact')}>
              Hire Me
            </a>
          </div>

          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(link => (
          <a key={link.href} href={link.href} onClick={e => handleNav(e, link.href)}>
            {link.label}
          </a>
        ))}
        <a href="#contact" onClick={e => handleNav(e, '#contact')} style={{ color: 'var(--color-primary-light)', fontWeight: 600 }}>
          Hire Me ✦
        </a>
      </div>
    </>
  )
}
