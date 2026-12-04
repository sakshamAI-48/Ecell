import { Link } from 'react-router-dom'
import { useState } from 'react'
import { optimizeImageUrl } from '../utils/imageUrl'
import {
  Lightbulb,
  MapPin,
  Phone,
  Mail,
  Camera,
  Briefcase,
  MessageCircle,
  Play,
  ExternalLink,
} from 'lucide-react'

const quickLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/events', label: 'Events' },
  { to: '/ecosystem', label: 'Ecosystem' },
  { to: '/team', label: 'Our Team' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

const eventLinks = [
  { to: '/events', label: 'E-Sammelan 2026' },
  { to: '/events', label: 'Illuminate Workshop' },
  { to: '/events', label: "Pitcher's Game" },
  { to: '/events', label: 'Case Quest' },
]

const socials = [
  { href: 'https://www.instagram.com/ecellgcoea/', icon: Camera, label: 'Instagram' },
  { href: 'https://in.linkedin.com/company/e-cell-gcoea', icon: Briefcase, label: 'LinkedIn' },
  { href: 'https://www.facebook.com/ecellgcoea/', icon: MessageCircle, label: 'Facebook' },
  { href: 'https://www.youtube.com/@e-cellgcoea', icon: Play, label: 'YouTube' },
]

function FooterLogoMark() {
  const [imgFailed, setImgFailed] = useState(false)

  if (imgFailed) {
    return <Lightbulb size={20} />
  }

  return (
    <img
      src={optimizeImageUrl('https://ik.imagekit.io/ecellgcoea/ecell-website/ecellLogo.webp', 160)}
      alt="E-Cell GCOEA Logo"
      className="footer-logo-img"
      loading="lazy"
      decoding="async"
      onError={() => setImgFailed(true)}
    />
  )
}

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-brand-name">
              <FooterLogoMark />
              E-Cell GCOEA
            </div>
            <p className="footer-brand-desc">
              Entrepreneurship Cell, Government College of Engineering, Amravati.
              Established in 2022, building ideas, creating experiences, and
              bringing people together through technology and innovation.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
              <a
                href="https://maps.app.goo.gl/1KhJ281hVddNUrLV9"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                <MapPin size={14} />
                Government College of Engineering, Amravati
              </a>
              <a
                href="mailto:ecell@gcoea.ac.in"
                className="footer-contact-link"
              >
                <Mail size={14} />
                ecell@gcoea.ac.in
              </a>
              <a
                href="tel:+917213233300"
                className="footer-contact-link"
              >
                <Phone size={14} />
                +91 721 323 3300
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>
                    <ExternalLink size={12} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Flagship Events */}
          <div>
            <h4 className="footer-col-title">Flagship Events</h4>
            <ul className="footer-links">
              {eventLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>
                    <ExternalLink size={12} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Affiliations */}
          <div>
            <h4 className="footer-col-title">Affiliations</h4>
            <ul className="footer-links">
              <li>
                <a href="https://iic.mic.gov.in" target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={12} />
                  IIC — GCOEA
                </a>
              </li>
              <li>
                <a href="https://ecell.in" target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={12} />
                  E-Cell IIT Bombay NEC
                </a>
              </li>
              <li>
                <a href="https://aicte-india.org" target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={12} />
                  AICTE
                </a>
              </li>
              <li>
                <a href="https://gcoea.ac.in" target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={12} />
                  GCOEA Official
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} E-CELL GCOEA | All rights reserved.</p>
          <div className="footer-socials">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
