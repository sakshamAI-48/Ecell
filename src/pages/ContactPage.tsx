import { useState } from 'react'
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  Send,
  CheckCircle,
  Globe,
  MessageSquare,
} from 'lucide-react'
import Badge from '../components/Badge'
import SectionHeader from '../components/SectionHeader'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { usePageSEO } from '../hooks/usePageSEO'

export default function ContactPage() {
  useScrollAnimation()
  usePageSEO({ title: 'Contact Us', description: 'Reach out to E-Cell GCOEA — partnerships, speaker invitations, membership, and general inquiries. VMV Road, Amravati 444604.' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    type: 'general',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Valid email is required'
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required'
    if (!formData.message.trim() || formData.message.length < 10)
      newErrors.message = 'Message must be at least 10 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      const messages = JSON.parse(localStorage.getItem('ecell-messages') || '[]')
      messages.push({ ...formData, timestamp: new Date().toISOString() })
      localStorage.setItem('ecell-messages', JSON.stringify(messages))
      setSubmitted(true)
    }
  }

  const handleReset = () => {
    setSubmitted(false)
    setFormData({ name: '', email: '', subject: '', message: '', type: 'general' })
    setErrors({})
  }

  return (
    <>
      {/* Hero */}
      <section className="hero about-hero" id="contact-hero">
        <Badge variant="glow" icon={<MessageSquare size={14} />}>
          Get in Touch
        </Badge>
        <h1 style={{ marginTop: 'var(--space-lg)' }}>
          <span className="text-gradient">Contact</span> Us
        </h1>
        <p className="hero-subtitle">
          Have a question, partnership proposal, or want to join E-Cell GCOEA?
          We'd love to hear from you.
        </p>
      </section>

      {/* Contact Form + Info */}
      <section className="section" id="contact-section">
        <SectionHeader
          watermark="CONNECT"
          badge={<Badge variant="primary" icon={<Mail size={14} />}>Inquiries & Support</Badge>}
          title={<>Connect with <span className="text-gradient">Team NEXORA</span></>}
          subtitle="Reach out for event inquiries, partnership proposals, or student incubation support."
        />

        <div className="contact-grid">
          {/* Form */}
          <div className="glass-card" style={{ padding: 'var(--space-2xl)' }}>
            {submitted ? (
              <div className="modal-success">
                <div className="modal-success-icon">
                  <CheckCircle size={48} />
                </div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll respond within 24–48 hours.</p>
                <button
                  className="btn btn-primary"
                  onClick={handleReset}
                  style={{ marginTop: 'var(--space-lg)' }}
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <>
                <h3 style={{ marginBottom: 'var(--space-xl)' }}>
                  Send us a Message
                </h3>
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="contact-type">INQUIRY TYPE</label>
                    <select
                      id="contact-type"
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    >
                      <option value="general">General Inquiry</option>
                      <option value="partnership">Partnership / Sponsorship</option>
                      <option value="speaker">Speaker Invitation</option>
                      <option value="membership">Join E-Cell</option>
                      <option value="media">Media / Press</option>
                    </select>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-name">FULL NAME</label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                      />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email">EMAIL</label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-subject">SUBJECT</label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="What is this about?"
                    />
                    {errors.subject && <span className="form-error">{errors.subject}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">MESSAGE</label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us more about your inquiry..."
                      style={{ resize: 'vertical', minHeight: '120px' }}
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    <Send size={16} /> SEND MESSAGE
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Contact Info */}
          <div>
            <div className="glass-card contact-info-card" style={{ marginBottom: 'var(--space-lg)' }}>
              <h3 style={{ marginBottom: 'var(--space-lg)' }}>
                Contact Information
              </h3>

              <div className="contact-info-item">
                <div className="contact-info-icon"><MapPin size={18} /></div>
                <div className="contact-info-text">
                  <h4>Visit Us</h4>
                  <p>E-Cell Office, Government College of Engineering<br />VMV Road, Kathora Naka<br />Amravati, Maharashtra 444604</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon"><Mail size={18} /></div>
                <div className="contact-info-text">
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:ecell@gcoea.ac.in">ecell@gcoea.ac.in</a>
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon"><Phone size={18} /></div>
                <div className="contact-info-text">
                  <h4>Phone</h4>
                  <p>
                    <a href="tel:+917213233300" style={{ color: 'var(--text-muted)' }}>+91 721 323 3300</a> (College)<br />
                    <span style={{ color: 'var(--text-dim)', fontSize: '12px' }}>Ask for E-Cell office</span>
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon"><Clock size={18} /></div>
                <div className="contact-info-text">
                  <h4>Office Hours</h4>
                  <p>Monday – Friday: 10:00 AM – 5:00 PM<br />Saturday: 10:00 AM – 1:00 PM</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon"><Globe size={18} /></div>
                <div className="contact-info-text">
                  <h4>Social Media</h4>
                  <p>
                    <a href="https://www.instagram.com/ecellgcoea/" target="_blank" rel="noopener noreferrer">@ecellgcoea</a>
                    {' '} on Instagram, LinkedIn, Facebook, YouTube
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div
              className="glass-card"
              style={{
                padding: 0,
                overflow: 'hidden',
                aspectRatio: '16/9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--surface-deep)',
              }}
            >
              <div style={{ textAlign: 'center', padding: 'var(--space-xl)' }}>
                <MapPin size={32} color="var(--accent-blue)" style={{ marginBottom: '12px' }} />
                <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase' as const, color: 'var(--text-main)', fontSize: '16px' }}>
                  GCOEA Campus
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                  VMV Road, Kathora Naka, Amravati
                </p>
                <a
                  href="https://maps.app.goo.gl/1KhJ281hVddNUrLV9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                  style={{ marginTop: '16px' }}
                >
                  OPEN IN GOOGLE MAPS →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
