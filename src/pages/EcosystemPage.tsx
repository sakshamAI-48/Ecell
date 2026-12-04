import { useState } from 'react'
import { Rocket, Users as UsersIcon } from 'lucide-react'
import Badge from '../components/Badge'
import SectionHeader from '../components/SectionHeader'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { usePageSEO } from '../hooks/usePageSEO'
import { mentors } from '../data/startupsData'
import { optimizeImageUrl } from '../utils/imageUrl'
import type { Mentor } from '../types'

function MentorCard({ mentor }: { mentor: Mentor }) {
  const [imgFailed, setImgFailed] = useState(false)
  const initials = mentor.name
    .replace(/^(Mr\.|Dr\.|Prof\.|Mrs\.|Ms\.)\s+/i, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join('')

  return (
    <div className="glass-card mentor-card">
      <div className="mentor-avatar-frame">
        {mentor.image && !imgFailed ? (
          <img
            src={optimizeImageUrl(mentor.image, 360)}
            alt={mentor.name}
            className="mentor-avatar-img"
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span className="mentor-avatar-fallback">{initials}</span>
        )}
      </div>
      <div>
        <h3 className="glass-card-title" style={{ marginBottom: '4px' }}>{mentor.name}</h3>
        <p style={{ fontSize: '13px', color: 'var(--accent-blue)', marginBottom: '4px', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
          {mentor.expertise}
        </p>
        <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '8px', fontFamily: 'var(--font-mono)' }}>
          {mentor.organization}
        </p>
        <p className="glass-card-text">{mentor.bio}</p>
      </div>
    </div>
  )
}

export default function EcosystemPage() {
  useScrollAnimation()
  usePageSEO({
    title: 'Innovation Ecosystem',
    description: 'Industry mentorship network and entrepreneurial ecosystem at E-Cell GCOEA.',
  })

  return (
    <>
      {/* Hero */}
      <section className="hero about-hero" id="ecosystem-hero">
        <Badge variant="glow" icon={<Rocket size={14} />}>
          Innovation Ecosystem
        </Badge>
        <h1 style={{ marginTop: 'var(--space-lg)' }}>
          Mentorship & <span className="text-gradient">Ecosystem</span>
        </h1>
        <p className="hero-subtitle">
          Connect with experienced entrepreneurs, industry leaders, and alumni mentors guiding
          founders across the E-Cell GCOEA ecosystem.
        </p>
      </section>

      {/* Mentorship Network */}
      <section className="section" id="mentorship">
        <SectionHeader
          watermark="SPEAKERS"
          badge={<Badge variant="glow" icon={<UsersIcon size={14} />}>Speakers & Mentors</Badge>}
          title={<>Distinguished <span className="text-gradient">Speakers & Mentors</span></>}
          subtitle="Experienced entrepreneurs, industry leaders, and alumni mentors guiding the next generation."
        />

        <div className="grid-2">
          {mentors.map((mentor) => (
            <MentorCard key={mentor.name} mentor={mentor} />
          ))}
        </div>
      </section>
    </>
  )
}
