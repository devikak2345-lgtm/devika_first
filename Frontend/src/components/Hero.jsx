import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  const handleScroll = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero">
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      <div className="container">
        <motion.div
          className="hero-content"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div className="hero-greeting" variants={item}>
            <span className="hero-greeting-dot" />
            Available for work
          </motion.div>

          <motion.h1 className="hero-name" variants={item}>
            Hi, I&apos;m{' '}
            <span className="gradient-text">Devika </span>
          </motion.h1>

          <motion.div className="hero-title" variants={item}>
            <span>Full Stack Developer</span>
            <span className="hero-title-sep" />
            <span>UI/UX Enthusiast</span>
            <span className="hero-title-sep" />
            <span>Problem Solver</span>
          </motion.div>

          <motion.p className="hero-description" variants={item}>
            I craft beautiful, performant web experiences from frontend to backend.
            Passionate about clean code, intuitive design, and building products
            that make a real difference.
          </motion.p>

          <motion.div className="hero-stats" variants={item}>
            {[
              { num: '2+', label: 'Years Experience' },
              { num: '15+', label: 'Projects Built' },
              { num: '10+', label: 'Technologies' },
            ].map(s => (
              <div key={s.label}>
                <div className="hero-stat-number">{s.num}</div>
                <div className="hero-stat-label">{s.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div className="hero-actions" variants={item}>
            <button className="btn btn-primary" onClick={() => handleScroll('projects')}>
              View My Work
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button className="btn btn-outline" onClick={() => handleScroll('contact')}>
              Contact Me
            </button>
          </motion.div>

          <motion.div className="hero-scroll" variants={item}>
            <div className="hero-scroll-line" />
            <span>Scroll</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
