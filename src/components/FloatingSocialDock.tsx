import { Linkedin, Instagram, Facebook, Youtube, Mail } from 'lucide-react'

interface SocialItem {
  name: string
  href: string
  icon: typeof Linkedin
  ariaLabel: string
}

const socials: SocialItem[] = [
  {
    name: 'LinkedIn',
    href: 'https://in.linkedin.com/company/e-cell-gcoea',
    icon: Linkedin,
    ariaLabel: 'Connect with E-Cell GCOEA on LinkedIn',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/ecellgcoea/',
    icon: Instagram,
    ariaLabel: 'Follow E-Cell GCOEA on Instagram',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/ecellgcoea/',
    icon: Facebook,
    ariaLabel: 'Follow E-Cell GCOEA on Facebook',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@e-cellgcoea',
    icon: Youtube,
    ariaLabel: 'Watch E-Cell GCOEA on YouTube',
  },
  {
    name: 'Contact',
    href: 'mailto:ecell@gcoea.ac.in',
    icon: Mail,
    ariaLabel: 'Email E-Cell GCOEA',
  },
]

export default function FloatingSocialDock() {
  return (
    <aside className="floating-social-dock" aria-label="Social media channels">
      <div className="social-dock-capsule">
        {socials.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-dock-btn"
              aria-label={item.ariaLabel}
              title={item.name}
            >
              <Icon size={18} strokeWidth={1.75} />
              <span className="social-dock-tooltip">{item.name}</span>
            </a>
          )
        })}
      </div>
    </aside>
  )
}
