import { useState, type ReactNode } from 'react'
import {
  Calendar,
  Award,
  Target,
  BookOpen,
  GraduationCap,
  Globe,
  Shield,
  CheckCircle,
} from 'lucide-react'
import Badge from '../components/Badge'
import GlassCard from '../components/GlassCard'
import MetricCounter from '../components/MetricCounter'
import SectionHeader from '../components/SectionHeader'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { usePageSEO } from '../hooks/usePageSEO'
import { optimizeImageUrl } from '../utils/imageUrl'

const timelineEvents = [
  { year: '2022', title: 'E-Cell Founded', desc: 'Entrepreneurship Cell established to foster a culture of innovation and entrepreneurship on campus.' },
  { year: '2024', title: 'IIT Bombay NEC', desc: 'Official participation in the National Entrepreneurship Challenge by E-Cell IIT Bombay.' },
  { year: '2025', title: 'E-Sammelan Launch', desc: 'First edition of the flagship entrepreneurship conclave with 800+ participants.' },
  { year: '2026', title: 'Expanding Ecosystem', desc: '80+ dedicated members, Pitchers Game 2026, speaker sessions, and growing startup mentorship.' },
]

function AboutHeroMedia() {
  const [imgFailed, setImgFailed] = useState(false)
  if (imgFailed) return null

  return (
    <div className="about-photo-frame">
      <img
        src={optimizeImageUrl('https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/pitchers1.jpg', 1100)}
        alt="Pitcher's Game at E-Cell GCOEA"
        className="about-photo-img"
        loading="eager"
        decoding="async"
        onError={() => setImgFailed(true)}
      />
      <figcaption className="about-photo-caption">
        Pitcher&apos;s Game — Innovation &amp; Startup Simulation at E-Cell GCOEA
      </figcaption>
    </div>
  )
}

function FacultyPortrait({
  src,
  name,
  fallback,
}: {
  src: string
  name: string
  fallback: ReactNode
}) {
  const [imgFailed, setImgFailed] = useState(false)

  if (imgFailed) {
    return <div className="about-leader-fallback">{fallback}</div>
  }

  return (
    <img
      src={optimizeImageUrl(src, 320)}
      alt={name}
      className="about-leader-avatar"
      loading="lazy"
      decoding="async"
      onError={() => setImgFailed(true)}
    />
  )
}

export default function AboutPage() {
  useScrollAnimation()
  usePageSEO({ title: 'About Us', description: 'Learn about E-Cell GCOEA — established in 2022 at Government College of Engineering, Amravati to foster innovation and entrepreneurship.' })

  return (
    <>
      {/* Hero */}
      <section className="hero about-hero" id="about-hero">
        <Badge variant="glow" icon={<Calendar size={14} />}>
          Est. 2022 — Amravati, Maharashtra
        </Badge>
        <h1 style={{ marginTop: 'var(--space-lg)' }}>
          About <span className="text-gradient">E-Cell GCOEA</span>
        </h1>
        <p className="hero-subtitle">
          The Entrepreneurship Cell at Government College of Engineering, Amravati is a student-led
          initiative established in 2022, dedicated to fostering a culture of innovation and
          entrepreneurship on campus.
        </p>

        <figure className="about-hero-visual">
          <AboutHeroMedia />
        </figure>
      </section>

      {/* Stats Bar */}
      <div className="metric-bar">
        <MetricCounter end={4} suffix="+" label="Years" />
        <MetricCounter end={10} suffix="+" label="Events" />
        <MetricCounter end={80} suffix="+" label="Members" />
        <MetricCounter end={6} label="Departments" />
      </div>

      {/* Timeline */}
      <section className="section" id="legacy-section">
        <SectionHeader
          watermark="JOURNEY"
          badge={<Badge variant="primary" icon={<Calendar size={14} />}>Our Journey</Badge>}
          title={<>Our <span className="text-gradient">Entrepreneurial Journey</span></>}
          subtitle="From our founding in 2022 to flagship conclaves, national challenges, and a thriving campus ecosystem."
        />

        <div className="timeline">
          {timelineEvents.map((event, index) => (
            <div key={event.year} className="timeline-item">
              <div className="timeline-marker">{index + 1}</div>
              <div className="timeline-content">
                <span className="timeline-year">{event.year}</span>
                <h4 className="timeline-title">{event.title}</h4>
                <p className="timeline-desc">{event.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Accreditations */}
      <section className="section" id="credentials">
        <SectionHeader
          watermark="STANDARDS"
          badge={<Badge variant="glow" icon={<Shield size={14} />}>Accreditations</Badge>}
          title={<>Nationally <span className="text-gradient">Recognized</span></>}
          subtitle="GCOEA's commitment to quality education is validated by national accreditation bodies."
        />
        <div className="grid-4">
          <GlassCard icon={<Shield size={26} color="var(--accent-blue)" />} title="NBA Accredited" numberWatermark="01">
            Multiple engineering departments accredited by the National Board of Accreditation.
          </GlassCard>
          <GlassCard icon={<Award size={26} color="var(--accent-blue)" />} title="AICTE Approved" numberWatermark="02">
            All technical programs approved by the All India Council for Technical Education.
          </GlassCard>
          <GlassCard icon={<Globe size={26} color="var(--accent-blue)" />} title="TEQIP Funded" numberWatermark="03">
            Received Technical Education Quality Improvement Programme funding for infrastructure.
          </GlassCard>
          <GlassCard icon={<CheckCircle size={26} color="var(--accent-blue)" />} title="Autonomous Status" numberWatermark="04">
            Full academic autonomy enabling curriculum innovation and industry-aligned programs.
          </GlassCard>
        </div>
      </section>

      {/* Leadership */}
      <section className="section" id="about-leadership">
        <SectionHeader
          watermark="GOVERNANCE"
          badge={<Badge variant="primary" icon={<GraduationCap size={14} />}>Governance</Badge>}
          title={<>Visionary <span className="text-gradient">Leadership</span></>}
          subtitle="The faculty advisory board guides E-Cell's strategic direction and ensures academic rigor."
        />
        <div className="grid-2" style={{ maxWidth: '820px', marginInline: 'auto' }}>
          <div className="glass-card about-leader-card">
            <span className="card-num-watermark">01</span>
            <FacultyPortrait
              src="https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/rmmetkar.webp"
              name="Prof. R. M. Metkar"
              fallback={<GraduationCap size={26} color="var(--accent-blue)" />}
            />
            <h3 className="glass-card-title">Prof. R. M. Metkar</h3>
            <p className="glass-card-text">
              <strong style={{ color: 'var(--accent-blue)' }}>Dean, GCoE Amravati</strong><br />
              Drives research-innovation synergy across all departments. Championed E-Cell&apos;s establishment
              as a formal institutional body with dedicated funding and infrastructure.
            </p>
          </div>
          <div className="glass-card about-leader-card">
            <span className="card-num-watermark">02</span>
            <FacultyPortrait
              src="https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/rbsharma.webp"
              name="Dr. R. B. Sharma"
              fallback={<BookOpen size={26} color="var(--accent-blue)" />}
            />
            <h3 className="glass-card-title">Dr. R. B. Sharma</h3>
            <p className="glass-card-text">
              <strong style={{ color: 'var(--accent-blue)' }}>Faculty Advisor of E-Cell GCOEA</strong><br />
              Direct mentor to E-Cell GCOEA. Guides IIT Bombay NEC participation and
              oversees all E-Cell events, workshops, and competitive programs.
            </p>
          </div>
        </div>
      </section>

      {/* E-Cell Mission */}
      <section className="section" id="ecell-mission" style={{ textAlign: 'center' }}>
        <SectionHeader
          watermark="MISSION"
          badge={<Badge variant="glow" icon={<Target size={14} />}>Our Mission</Badge>}
          title={<>100% <span className="text-gradient">Student-Led</span> Operations</>}
          subtitle="E-Cell GCOEA is entirely operated by students, for students — with faculty guidance and institutional backing."
        />
        <div className="grid-3" style={{ textAlign: 'left' }}>
          <GlassCard icon={<Target size={26} color="#fff" />} title="Ideation to Execution">
            Transform raw ideas into viable business plans through structured mentorship programs,
            case study competitions, and pitch simulations.
          </GlassCard>
          <GlassCard icon={<Globe size={26} color="#fff" />} title="National Exposure">
            Connect Vidarbha's talent with the national startup ecosystem through IIT Bombay NEC,
            inter-college competitions, and industry networking events.
          </GlassCard>
          <GlassCard icon={<BookOpen size={26} color="#fff" />} title="Skill Development">
            Beyond-classroom workshops in design thinking, pitch deck creation, financial modeling,
            digital marketing, and personal branding.
          </GlassCard>
        </div>
      </section>
    </>
  )
}
