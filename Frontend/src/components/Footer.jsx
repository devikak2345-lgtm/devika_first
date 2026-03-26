import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: '🐙', label: 'GitHub', href: 'https://github.com/' },
  { icon: '💼', label: 'LinkedIn', href: 'https://linkedin.com/' },
  { icon: '🐦', label: 'Twitter', href: 'https://twitter.com/' },
  { icon: '📸', label: 'Instagram', href: 'https://instagram.com/' },
]

export default function Footer() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const year = new Date().getFullYear()

  const handleNav = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer" ref={ref}>
      <div className="container">
        <motion.div
          className="footer-grid"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Brand */}
          <div>
            <div className="footer-brand-logo">Devika.</div>
            <p className="footer-brand-desc">
              Full Stack Developer passionate about building beautiful, performant web applications that make a difference.
            </p>
            <div className="footer-socials">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div className="footer-col-title">Navigation</div>
            <div className="footer-links">
              {navLinks.map(link => (
                <a key={link.href} href={link.href} onClick={e => handleNav(e, link.href)}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <div className="footer-col-title">Services</div>
            <div className="footer-links">
              {['Web Development', 'UI/UX Design', 'API Development', 'Database Design', 'Code Review'].map(s => (
                <a key={s} href="#contact" onClick={e => handleNav(e, '#contact')}>{s}</a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <p className="footer-copy">© {year} Devika Krishnan. All rights reserved.</p>
          <p className="footer-made">
            Made with <span>♥</span> using React & Node.js
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
