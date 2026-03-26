import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import axios from 'axios'
import toast from 'react-hot-toast'

const API_URL = import.meta.env.VITE_API_URL || ''

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', age: '', subject: '', message: '' })

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.age || !form.subject || !form.message) {
      return toast.error('Please fill in all fields.')
    }
    if (isNaN(form.age) || Number(form.age) < 1 || Number(form.age) > 120) {
      return toast.error('Please enter a valid age.')
    }
    setLoading(true)
    try {
      await axios.post(`${API_URL}/api/contact`, { ...form, age: Number(form.age) })
      toast.success('Message sent! I\'ll get back to you soon. ✦')
      setForm({ name: '', age: '', subject: '', message: '' })
    } catch (err) {
      const msg = err?.response?.data?.message || 'Something went wrong. Please try again.'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">✦ Contact</span>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">work together</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="contact-wrapper">
          {/* Info panel */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            <h3 className="contact-info-title">
              Got a project in mind?
            </h3>
            <p className="contact-info-text">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities
              to be part of your vision. Drop me a message and I&apos;ll get back to you within 24 hours.
            </p>

            {[
              { icon: '📧', label: 'Email', value: 'devika2345@gmail.com' },
              { icon: '📍', label: 'Location', value: 'India' },
              { icon: '🕒', label: 'Response Time', value: 'Within 24 hours' },
            ].map((item) => (
              <div key={item.label} className="contact-item">
                <div className="contact-item-icon">{item.icon}</div>
                <div>
                  <div className="contact-item-label">{item.label}</div>
                  <div className="contact-item-value">{item.value}</div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form panel */}
          <motion.div
            className="glass-card contact-form-card"
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            <h3 className="form-title">Send a Message ✉️</h3>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">👤 Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="age">🎂 Age</label>
                  <input
                    id="age"
                    name="age"
                    type="number"
                    className="form-input"
                    placeholder="Your age"
                    value={form.age}
                    onChange={handleChange}
                    min="1"
                    max="120"
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="subject">📌 Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="form-input"
                    placeholder="What is this regarding?"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="message">💬 Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    placeholder="Tell me about your project, idea, or just say hello..."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-submit">
                  <button type="submit" disabled={loading}>
                    {loading ? (
                      <>
                        <div className="spinner" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
