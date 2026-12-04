import { useState } from 'react'
import {
  Lightbulb,
  Rocket,
  Target,
  Trophy,
  Globe,
  BookOpen,
  ArrowRight,
  Star,
  Zap,
  TrendingUp,
  GraduationCap,
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
  Camera,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '../components/Badge'
import Button from '../components/Button'
import GlassCard from '../components/GlassCard'
import MetricCounter from '../components/MetricCounter'
import SectionHeader from '../components/SectionHeader'
import SurrealHeroGraphic from '../components/SurrealHeroGraphic'
import { executiveCouncil } from '../data/teamData'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useHomeParallax } from '../hooks/useHomeParallax'
import { usePageSEO } from '../hooks/usePageSEO'
import { optimizeImageUrl } from '../utils/imageUrl'
import type { TeamMember } from '../types'

const visionCards = [
  {
    icon: <Lightbulb size={26} color="var(--accent-blue)" />,
    title: 'Ignite Innovation',
    text: 'Foster a culture of creative problem-solving and entrepreneurial thinking across all engineering disciplines at GCOEA.',
  },
  {
    icon: <Rocket size={26} color="var(--accent-blue)" />,
    title: 'Launch Ventures',
    text: 'Provide mentorship, resources, and networking to transform student ideas into viable startups and patent-worthy innovations.',
  },
  {
    icon: <Globe size={26} color="var(--accent-blue)" />,
    title: 'Regional Impact',
    text: 'Bridge the gap between Vidarbha\'s untapped talent and the national startup ecosystem through IIT Bombay NEC collaboration.',
  },
  {
    icon: <BookOpen size={26} color="var(--accent-blue)" />,
    title: 'Experiential Learning',
    text: 'Conduct immersive workshops, business simulations like Pitcher\'s Game, and case study competitions beyond textbook learning.',
  },
]

interface FlagshipEventItem {
  index: string
  categoryLabel: string
  title: string
  description: string
  highlights: string[]
  image: string
  parallaxRole: 'left' | 'center' | 'right'
  icon: React.ReactNode
}

const flagshipEvents: FlagshipEventItem[] = [
  {
    index: '01',
    categoryLabel: 'Flagship Conclave',
    title: 'E-Sammelan 2026',
    description:
      'The flagship entrepreneurship conclave featuring speaker sessions, IPL Auction, Startup Expo, Bid & Build, and Gaming Arena.',
    highlights: ['Speaker Sessions', 'IPL Auction', 'Startup Expo'],
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/esammelan1.webp',
    parallaxRole: 'left',
    icon: <Star size={19} strokeWidth={1.6} />,
  },
  {
    index: '02',
    categoryLabel: 'With IIT Bombay',
    title: 'Illuminate Workshop',
    description:
      'Intensive skill-building series organized in collaboration with E-Cell IIT Bombay, covering ideation to pitch mastery.',
    highlights: ['Ideation Frameworks', 'Pitch Mastery', 'IIT Bombay Cert.'],
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/esammelan2.webp',
    parallaxRole: 'center',
    icon: <Zap size={19} strokeWidth={1.6} />,
  },
  {
    index: '03',
    categoryLabel: 'Interactive Arena',
    title: "Pitcher's Game",
    description:
      'Interactive business simulation where participants pitch ideas and audience members invest virtual capital in real-time.',
    highlights: ['5-Min Pitches', '$100K Virtual Capital', 'Live Leaderboard'],
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/pitchers2.webp',
    parallaxRole: 'right',
    icon: <TrendingUp size={19} strokeWidth={1.6} />,
  },
]

interface HomeMomentItem {
  id: string
  tag: string
  title: string
  image: string
  to: string
  isPortrait?: boolean
  isLead?: boolean
}

const homeMoments: HomeMomentItem[] = [
  {
    id: 'moment-pitchers-arena',
    tag: "Pitcher's Game",
    title: 'Live Startup Simulation & Virtual Funding Floor',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/pitchers1.jpg',
    to: '/gallery',
    isLead: true,
  },
  {
    id: 'moment-nec-25',
    tag: "IIT Bombay NEC '25",
    title: 'National Entrepreneurship Challenge Squad',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/nec1.webp',
    to: '/events',
  },
  {
    id: 'moment-chandan-jha',
    tag: 'Keynote Session',
    title: 'Mr. Chandan Jha · AVP @GeeksforGeeks',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/chandanjha.webp',
    to: '/ecosystem',
    isPortrait: true,
  },
  {
    id: 'moment-sameer-kubde',
    tag: 'Industry Leader',
    title: 'Sameer Kubde · Owner, Kubde Jewellers',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/sameerkubde.webp',
    to: '/ecosystem',
    isPortrait: true,
  },
  {
    id: 'moment-ranjit-band',
    tag: 'Alumni Mentor',
    title: 'Ranjit Band · Alumnus GCoE Amravati',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/ranjitband.webp',
    to: '/ecosystem',
    isPortrait: true,
  },
]

function FlagshipEventCard({ event }: { event: FlagshipEventItem }) {
  const [imgError, setImgError] = useState(false)

  return (
    <Link to="/events" className="glass-card classic-event-card">
      <div className="classic-event-header">
        <span className="classic-event-num">{event.index}.</span>
        <span className="classic-event-label">{event.categoryLabel}</span>
      </div>

      {!imgError ? (
        <div className="classic-event-media">
          <img
            src={optimizeImageUrl(event.image, 760)}
            alt={event.title}
            className="classic-event-img"
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
          />
        </div>
      ) : (
        <div className="classic-event-icon" aria-hidden="true">
          {event.icon}
        </div>
      )}

      <h3 className="classic-event-title">{event.title}</h3>
      <p className="classic-event-desc">{event.description}</p>
      <p className="classic-event-tracks">{event.highlights.join('  ·  ')}</p>

      <div className="classic-event-footer">
        <span>Explore details</span>
        <ArrowRight size={15} className="classic-event-arrow" />
      </div>
    </Link>
  )
}

function HomeMomentTile({ moment }: { moment: HomeMomentItem }) {
  const [imgError, setImgError] = useState(false)

  return (
    <Link
      to={moment.to}
      className={`glass-card home-moment-card ${moment.isLead ? 'home-moment-card--lead' : ''}`}
    >
      {!imgError ? (
        <img
          src={optimizeImageUrl(moment.image, moment.isLead ? 1050 : 640)}
          alt={moment.title}
          className={`home-moment-img ${moment.isPortrait ? 'home-moment-img--portrait' : ''}`}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="home-moment-fallback" aria-hidden="true">
          <Camera size={32} color="var(--accent-blue)" />
        </div>
      )}
      <div className="home-moment-overlay">
        <span className="home-moment-tag">{moment.tag}</span>
        <h3 className="home-moment-title">{moment.title}</h3>
      </div>
    </Link>
  )
}

function HomeTeamCard({ member, index }: { member: TeamMember; index: number }) {
  const [imgError, setImgError] = useState(false)
  const initials = member.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join('')

  return (
    <Link to="/team" className="glass-card home-team-card">
      <div className="home-team-photo-wrap">
        {member.image && !imgError ? (
          <img
            src={optimizeImageUrl(member.image, 440)}
            alt={member.name}
            className="home-team-photo"
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="home-team-fallback">{initials}</div>
        )}
      </div>
      <div className="home-team-meta">
        <span className="home-team-index">{`0${index + 1}`}</span>
        <h3 className="home-team-name">{member.name}</h3>
        <p className="home-team-role">{member.role}</p>
      </div>
    </Link>
  )
}

interface FacultyLeaderItem {
  index: string
  name: string
  role: string
  quote: string
  image: string
  initials: string
  parallaxSide: 'left' | 'right'
}

const facultyLeaders: FacultyLeaderItem[] = [
  {
    index: '01',
    name: 'Prof. R. M. Metkar',
    role: 'Dean, GCoE Amravati',
    quote:
      'Innovation is the bridge between academic knowledge and real-world impact. E-Cell GCOEA is building that bridge for every student.',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/rmmetkar.webp',
    initials: 'RM',
    parallaxSide: 'left',
  },
  {
    index: '02',
    name: 'Dr. R. B. Sharma',
    role: 'Faculty Advisor of E-Cell GCOEA',
    quote:
      'Our mission is to create an ecosystem where every student feels empowered to take the entrepreneurial leap with confidence.',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/rbsharma.webp',
    initials: 'RS',
    parallaxSide: 'right',
  },
]

function FacultyLeaderCard({ faculty }: { faculty: FacultyLeaderItem }) {
  const [imgError, setImgError] = useState(false)

  return (
    <article className="glass-card classic-faculty-card">
      <div className="classic-faculty-quote-wrap">
        <span className="classic-quote-mark" aria-hidden="true">“</span>
        <blockquote className="classic-faculty-quote">{faculty.quote}</blockquote>
      </div>

      <div className="classic-faculty-author">
        <div className="classic-faculty-avatar">
          {!imgError ? (
            <img
              src={optimizeImageUrl(faculty.image, 320)}
              alt={faculty.name}
              className="classic-faculty-img"
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
            />
          ) : (
            <span className="classic-faculty-initials">{faculty.initials}</span>
          )}
        </div>

        <div className="classic-faculty-meta">
          <h3 className="classic-faculty-name">{faculty.name}</h3>
          <p className="classic-faculty-role">{faculty.role}</p>
        </div>

        <span className="classic-faculty-index" aria-hidden="true">{faculty.index}</span>
      </div>
    </article>
  )
}

const partnerBadges = [
  'IIC — GCOEA',
  'E-Cell IIT Bombay NEC',
  'AICTE',
  'TEQIP',
  'NBA Accredited',
  'Autonomous Institute',
]

export default function HomePage() {
  useScrollAnimation()
  const activeVisionIndex = useHomeParallax()
  usePageSEO({
    title: 'Home',
    description:
      'E-Cell GCOEA — Team NEXORA. Where Visionaries Rise & Ventures Begin. Entrepreneurship Cell at Government College of Engineering, Amravati.',
  })

  const scrollToPillar = (index: number) => {
    const el = document.getElementById(`vision-pillar-${index}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <>
      {/* ── Parallax Depth Hero Section ─────────────────────── */}
      <section className="hero hero-parallax-stage" id="hero-section">
        <div className="hero-grid">
          <div className="hero-content hero-parallax-text">
            <div className="hero-eyebrow" aria-label="Learn, Build, Innovate">
              <span>Learn</span>
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              <span>Build</span>
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              <span>Innovate</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-title-line">
                Where <span className="text-gradient">Visionaries Rise</span>
              </span>
              <span className="hero-title-line">&amp; Ventures Begin</span>
            </h1>

            <p className="hero-lead">
              The Entrepreneurship Cell at Government College of Engineering, Amravati — empowering
              the next generation of founders through events, workshops, and mentorship.
            </p>

            <div className="hero-actions">
              <div className="hero-cta-group" id="hero-cta-dual">
                <Link to="/events" className="hero-cta-btn hero-cta-primary" id="hero-cta-events">
                  <span>Explore Events</span>
                  <ArrowRight size={16} className="hero-cta-arrow" />
                </Link>
                <Link to="/team" className="hero-cta-btn hero-cta-secondary" id="hero-cta-team">
                  <span>Meet Our Team</span>
                  <ArrowRight size={16} className="hero-cta-arrow" />
                </Link>
              </div>
            </div>

            <div className="hero-mobile-socials" aria-label="E-Cell GCOEA social channels">
              <a
                href="https://www.instagram.com/ecellgcoea/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://in.linkedin.com/company/e-cell-gcoea"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://www.facebook.com/ecellgcoea/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.youtube.com/@e-cellgcoea"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Hero Surreal Cosmic Graphic Stage */}
          <div className="hero-logo-container">
            <SurrealHeroGraphic />
          </div>
        </div>
      </section>

      {/* ── Differential Impact Strip (Borderless Text) ─────── */}
      <div className="metric-bar metric-bar-parallax" id="impact-ticker" data-parallax>
        <div className="metric-parallax-slot metric-parallax-slot--odd">
          <MetricCounter end={4} suffix="+" label="Years" />
        </div>
        <div className="metric-parallax-slot metric-parallax-slot--even">
          <MetricCounter end={10} suffix="+" label="Events" />
        </div>
        <div className="metric-parallax-slot metric-parallax-slot--odd">
          <MetricCounter end={80} suffix="+" label="Members" />
        </div>
        <div className="metric-parallax-slot metric-parallax-slot--even">
          <MetricCounter end={100} suffix="%" label="Student-Led" />
        </div>
      </div>

      {/* ── Scroll-Scrubbed Opposing Typography Ribbon ──────── */}
      <div className="parallax-marquee-band" data-parallax aria-hidden="true">
        <div className="parallax-marquee-track parallax-marquee-track--left">
          <span>
            ENTREPRENEURSHIP CELL GCOEA · LEARN · BUILD · INNOVATE · ESTABLISHED 2022 · TEAM NEXORA ·
            ENTREPRENEURSHIP CELL GCOEA · LEARN · BUILD · INNOVATE
          </span>
        </div>
        <div className="parallax-marquee-track parallax-marquee-track--right">
          <span>
            E-SAMMELAN 2026 · ILLUMINATE IIT BOMBAY · PITCHER&apos;S GAME · CASE QUEST · STARTUP EXPO ·
            E-SAMMELAN 2026 · ILLUMINATE IIT BOMBAY · PITCHER&apos;S GAME
          </span>
        </div>
      </div>

      {/* ── Sticky Parallax "Our Vision" Section ────────────── */}
      <section className="section vision-parallax-section" id="vision-section">
        <div className="container">
          <div className="vision-parallax-layout">
            <div className="vision-sticky-col">
              <div className="vision-sticky-watermark" data-parallax aria-hidden="true">
                VISION
              </div>
              <div className="vision-sticky-content animate-on-scroll">
                <Badge variant="primary" icon={<Target size={14} />}>
                  Our Vision
                </Badge>
                <h2 className="vision-sticky-title">
                  Building the <span className="text-gradient">Innovation Ecosystem</span> of Tomorrow
                </h2>
                <p className="vision-sticky-subtitle">
                  Fostering entrepreneurial mindset across engineering disciplines at one of
                  Maharashtra&apos;s oldest autonomous institutions.
                </p>

                <div className="vision-progress-rail" aria-label="Vision pillars">
                  {visionCards.map((card, index) => (
                    <button
                      type="button"
                      key={card.title}
                      onClick={() => scrollToPillar(index)}
                      className={`vision-rail-step ${activeVisionIndex === index ? 'active' : ''}`}
                    >
                      <span className="vision-rail-num">{`0${index + 1}`}</span>
                      <span className="vision-rail-title">{card.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="vision-pillars-col stagger-children" id="vision-cards">
              {visionCards.map((card, index) => (
                <div
                  key={card.title}
                  id={`vision-pillar-${index}`}
                  data-parallax
                  data-vision-index={index}
                  className={`vision-parallax-slot ${
                    index % 2 === 0 ? 'vision-parallax-slot--left' : 'vision-parallax-slot--right'
                  }`}
                >
                  <GlassCard
                    icon={card.icon}
                    title={card.title}
                    numberWatermark={`0${index + 1}`}
                  >
                    {card.text}
                  </GlassCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Flagship Events Depth Stage ─────────────────────── */}
      <section className="section" id="flagship-section">
        <div className="container">
          <div className="animate-on-scroll">
            <SectionHeader
              watermark="INITIATIVES"
              badge={
                <Badge variant="glow" icon={<Trophy size={14} />}>
                  Flagship Events
                </Badge>
              }
              title={
                <>
                  Experience <span className="text-gradient">Transformative</span> Events
                </>
              }
              subtitle="From business conclaves to real-time investment simulations — events that forge entrepreneurs."
            />
          </div>

          <div className="classic-events-grid stagger-children" id="flagship-cards">
            {flagshipEvents.map((event) => (
              <div
                key={event.title}
                data-parallax
                className={`flagship-parallax-slot flagship-parallax-slot--${event.parallaxRole}`}
              >
                <FlagshipEventCard event={event} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Moments & Speakers Photo Showcase ──────────────── */}
      <section className="section" id="moments-section">
        <div className="container">
          <div className="animate-on-scroll">
            <SectionHeader
              watermark="MOMENTS"
              badge={
                <Badge variant="primary" icon={<Camera size={14} />}>
                  Campus in Frame
                </Badge>
              }
              title={
                <>
                  Stage, Speakers &amp; <span className="text-gradient">Moments</span>
                </>
              }
              subtitle="Snapshots from keynote sessions, national competitions, and high-energy simulation floors."
            />
          </div>

          <div className="home-moments-grid stagger-children">
            {homeMoments.map((moment) => (
              <HomeMomentTile key={moment.id} moment={moment} />
            ))}
          </div>

          <div className="home-section-cta animate-on-scroll">
            <Button variant="outline" size="md" to="/gallery" icon={<ArrowRight size={16} />}>
              View Photo Archive &amp; Blogs
            </Button>
          </div>
        </div>
      </section>

      {/* ── Governance Leadership Counter-Drift Plates ──────── */}
      <section className="section" id="leadership-section">
        <div className="container">
          <div className="animate-on-scroll">
            <SectionHeader
              watermark="LEADERSHIP"
              badge={
                <Badge variant="primary" icon={<GraduationCap size={14} />}>
                  Leadership
                </Badge>
              }
              title={
                <>
                  Guided by <span className="text-gradient">Visionary</span> Faculty
                </>
              }
              subtitle="Our governing board ensures academic excellence meets entrepreneurial spirit."
            />
          </div>

          <div className="classic-faculty-grid stagger-children" id="leadership-cards">
            {facultyLeaders.map((faculty) => (
              <div
                key={faculty.name}
                data-parallax
                className={`faculty-parallax-slot faculty-parallax-slot--${faculty.parallaxSide}`}
              >
                <FacultyLeaderCard faculty={faculty} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Executive Council Portrait Strip ───────────────── */}
      <section className="section" id="home-team-section">
        <div className="container">
          <div className="animate-on-scroll">
            <SectionHeader
              watermark="COUNCIL"
              badge={
                <Badge variant="glow" icon={<Users size={14} />}>
                  Executive Council
                </Badge>
              }
              title={
                <>
                  Student <span className="text-gradient">Leadership</span>
                </>
              }
              subtitle="Meet the core leads driving operations, conclaves, and the National Entrepreneurship Challenge."
            />
          </div>

          <div className="home-team-grid stagger-children">
            {executiveCouncil.map((member, index) => (
              <HomeTeamCard key={member.name} member={member} index={index} />
            ))}
          </div>

          <div className="home-section-cta animate-on-scroll">
            <Button variant="outline" size="md" to="/team" icon={<ArrowRight size={16} />}>
              Meet Full Team
            </Button>
          </div>
        </div>
      </section>

      {/* ── Ecosystem Partner Ribbon ────────────────────────── */}
      <section
        className="section"
        id="partners-section"
        style={{
          paddingBlock: 'var(--space-2xl)',
        }}
      >
        <div className="container">
          <div className="animate-on-scroll partners-parallax-inner" data-parallax style={{ textAlign: 'center' }}>
            <p
              style={{
                color: 'var(--text-dim)',
                fontSize: '13px',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                marginBottom: 'var(--space-lg)',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)',
              }}
            >
              Institutional Affiliations &amp; Ecosystem Partners
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '12px',
              }}
            >
              {partnerBadges.map((partner) => (
                <Badge key={partner} variant="primary">
                  {partner}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Converging Parallax CTA Gate ────────────────────── */}
      <section className="section cta-parallax-section" id="cta-section" data-parallax>
        <div className="cta-parallax-rail cta-parallax-rail--top" aria-hidden="true">
          <span>VISIONARIES RISE</span>
        </div>

        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <div className="animate-on-scroll">
            <SectionHeader
              watermark="EMPOWER"
              title={
                <>
                  Ready to <span className="text-gradient">Build the Future</span>?
                </>
              }
              subtitle="Whether you have a groundbreaking idea or want to join a community of makers and innovators — your journey starts here."
            />
            <div className="hero-actions" style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Button
                variant="primary"
                size="lg"
                to="/contact"
                icon={<ArrowRight size={18} />}
                id="cta-contact"
              >
                Get In Touch
              </Button>
              <Button
                variant="outline"
                size="lg"
                to="/events"
                icon={<ArrowRight size={18} />}
                id="cta-events"
              >
                Explore Events
              </Button>
            </div>
          </div>
        </div>

        <div className="cta-parallax-rail cta-parallax-rail--bottom" aria-hidden="true">
          <span>VENTURES BEGIN</span>
        </div>
      </section>
    </>
  )
}
