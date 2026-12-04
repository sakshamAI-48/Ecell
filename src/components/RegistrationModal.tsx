import { useState } from 'react'
import { X, CheckCircle } from 'lucide-react'

interface RegistrationModalProps {
  isOpen: boolean
  onClose: () => void
  eventTitle: string
}

export default function RegistrationModal({ isOpen, onClose, eventTitle }: RegistrationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: 'GCOEA, Amravati',
    department: '',
    year: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!isOpen) return null

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) 
      newErrors.email = 'Valid email is required'
    if (!formData.phone.trim() || !/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) 
      newErrors.phone = 'Valid 10-digit phone number required'
    if (!formData.department) newErrors.department = 'Select your department'
    if (!formData.year) newErrors.year = 'Select your year'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      const registrations = JSON.parse(localStorage.getItem('ecell-registrations') || '[]')
      registrations.push({ ...formData, event: eventTitle, timestamp: new Date().toISOString() })
      localStorage.setItem('ecell-registrations', JSON.stringify(registrations))
      setSubmitted(true)
    }
  }

  const handleClose = () => {
    setSubmitted(false)
    setFormData({ name: '', email: '', phone: '', college: 'GCOEA, Amravati', department: '', year: '' })
    setErrors({})
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={handleClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {submitted ? (
          <div className="modal-success">
            <div className="modal-success-icon">
              <CheckCircle size={48} />
            </div>
            <h3>Registration Successful!</h3>
            <p>You're registered for <strong>{eventTitle}</strong>.</p>
            <p style={{ color: 'var(--text-dim)', fontSize: '13px', marginTop: '8px', fontFamily: 'var(--font-mono)' }}>
              Confirmation will be sent to {formData.email}
            </p>
            <div style={{
              border: '1px solid rgba(10, 54, 157, 0.2)',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--accent-blue-subtle)',
              padding: '20px',
              marginTop: '24px',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase' as const,
                color: 'var(--accent-blue)',
                marginBottom: '8px',
              }}>E-Cell GCOEA — Official Ticket</div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '18px',
                fontWeight: 700,
                color: 'var(--text-main)',
                marginBottom: '4px',
              }}>{formData.name}</div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--accent-blue)',
                marginBottom: '8px',
              }}>{eventTitle}</div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                color: 'var(--text-dim)',
              }}>ID: EC{Date.now().toString(36).toUpperCase()}</div>
            </div>
            <button className="btn btn-primary" onClick={handleClose} style={{ marginTop: '24px', width: '100%' }}>
              Done
            </button>
          </div>
        ) : (
          <>
            <h3 style={{ marginBottom: '24px', paddingRight: '48px' }}>
              Register for {eventTitle}
            </h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="reg-name">FULL NAME</label>
                <input
                  id="reg-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your full name"
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-email">EMAIL</label>
                <input
                  id="reg-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-phone">PHONE NUMBER</label>
                <input
                  id="reg-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="10-digit mobile number"
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="reg-dept">DEPARTMENT</label>
                  <select
                    id="reg-dept"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  >
                    <option value="">Select</option>
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="Mech">Mechanical</option>
                    <option value="Civil">Civil</option>
                    <option value="EE">Electrical</option>
                    <option value="EXTC">EXTC</option>
                  </select>
                  {errors.department && <span className="form-error">{errors.department}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="reg-year">YEAR</label>
                  <select
                    id="reg-year"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  >
                    <option value="">Select</option>
                    <option value="FE">First Year</option>
                    <option value="SE">Second Year</option>
                    <option value="TE">Third Year</option>
                    <option value="BE">Final Year</option>
                  </select>
                  {errors.year && <span className="form-error">{errors.year}</span>}
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
                Register Now
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
