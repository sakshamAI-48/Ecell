import { useState } from 'react'
import {
  UserCircle,
  GraduationCap,
  Crown,
  Code,
  FileText,
  Calendar,
  Megaphone,
  Share2,
  Users,
  Linkedin,
} from 'lucide-react'
import Badge from '../components/Badge'
import SectionHeader from '../components/SectionHeader'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { usePageSEO } from '../hooks/usePageSEO'
import {
  allDomains,
  facultyAdvisors,
} from '../data/teamData'
import { optimizeImageUrl } from '../utils/imageUrl'
import type { TeamMember } from '../types'

const domainIcons: Record<string, React.ReactNode> = {
  'Executive Council': <Crown size={16} />,
  'Technical & Web': <Code size={16} />,
  'PR & Marketing': <Megaphone size={16} />,
  'Social Media': <Share2 size={16} />,
  'Events & Logistics': <Calendar size={16} />,
  'Admin & Documentation': <FileText size={16} />,
  'Core & 2nd Year Members': <Users size={16} />,
}

function MemberCard({ member }: { member: TeamMember; color?: string }) {
  const [imgError, setImgError] = useState(false)
  const initials = member.name.split(' ').map((n) => n[0]).join('')

  return (
    <div className="glass-card team-card">
      <div className="team-avatar" style={{ overflow: 'hidden' }}>
        {member.image && !imgError ? (
          <img
            src={optimizeImageUrl(member.image, 440)}
            alt={member.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
          />
        ) : (
          initials
        )}
      </div>
      <div className="team-name">{member.name}</div>
      <div className="team-role">{member.role}</div>
      {member.department && <div className="team-dept">{member.department}</div>}
      {member.linkedin && member.linkedin !== '#' && (
        <div style={{ marginTop: '10px' }}>
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '12px',
              color: 'var(--accent-blue)',
              textDecoration: 'none',
            }}
          >
            <Linkedin size={14} /> LinkedIn
          </a>
        </div>
      )}
    </div>
  )
}

export default function TeamPage() {
  useScrollAnimation()
  usePageSEO({ title: 'Meet Our Team', description: 'Meet the people driving E-Cell GCOEA forward — executive council, domain heads, co-heads, core team, and members.' })
  const [activeDomain, setActiveDomain] = useState(0)

  const currentDomain = allDomains[activeDomain]

  return (
    <>
      {/* Hero */}
      <section className="hero about-hero" id="team-hero">
        <Badge variant="glow" icon={<UserCircle size={14} />}>
          100% Student-Led
        </Badge>
        <h1 style={{ marginTop: 'var(--space-lg)' }}>
          Meet Our <span className="text-gradient">Team</span>
        </h1>
        <p className="hero-subtitle">
          Our team is a diverse group of passionate individuals working together to turn ideas
          into meaningful initiatives — fostering innovation, entrepreneurship, and collaboration at GCOEA.
        </p>
      </section>

      {/* Domain Tabs & Members */}
      <section className="section" id="team-domains">
        <SectionHeader
          watermark="DOMAINS"
          badge={<Badge variant="primary" icon={<UserCircle size={14} />}>Operational Domains</Badge>}
          title={<>Our <span className="text-gradient">Team Structure</span></>}
          subtitle="Dedicated student domains working in synergy to drive E-Cell GCOEA forward."
        />

        <div className="tabs">
          {allDomains.map((domain, i) => (
            <button
              key={domain.name}
              className={`tab-btn ${activeDomain === i ? 'active' : ''}`}
              onClick={() => setActiveDomain(i)}
            >
              {domainIcons[domain.name]} {domain.name}
            </button>
          ))}
        </div>

        <div className="grid-4" key={currentDomain.name}>
          {currentDomain.members.map((member) => (
            <MemberCard key={member.name} member={member} color={currentDomain.color} />
          ))}
        </div>
      </section>

      {/* Faculty Advisory Board */}
      <section className="section" id="faculty-board">
        <SectionHeader
          watermark="ADVISORS"
          badge={<Badge variant="glow" icon={<GraduationCap size={14} />}>Governance</Badge>}
          title={<>Faculty <span className="text-gradient">Advisory Board</span></>}
          subtitle="Experienced academicians providing strategic guidance and institutional support."
        />

        <div className="grid-2" style={{ maxWidth: '720px', marginInline: 'auto' }}>
          {facultyAdvisors.map((member) => (
            <MemberCard key={member.name} member={member} color="#FFD700" />
          ))}
        </div>
      </section>
    </>
  )
}
