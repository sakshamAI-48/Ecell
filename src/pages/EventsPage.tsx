import { useState } from 'react'
import {
  Calendar,
  Trophy,
  BookOpen,
  Archive,
  Clock,
  MapPin,
  Users as UsersIcon,
  Sparkles,
} from 'lucide-react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import SectionHeader from '../components/SectionHeader'
import RegistrationModal from '../components/RegistrationModal'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { usePageSEO } from '../hooks/usePageSEO'
import { optimizeImageUrl } from '../utils/imageUrl'
import {
  eSammelanSubEvents,
  competitions,
  workshops,
  pastEvents,
  getEventIcon,
} from '../data/eventsData'
import type { Event } from '../types'

type TabKey = 'sammelan' | 'competitions' | 'workshops' | 'archive'

const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'sammelan', label: 'E-Sammelan', icon: <Sparkles size={16} /> },
  { key: 'competitions', label: 'Competitions', icon: <Trophy size={16} /> },
  { key: 'workshops', label: 'Workshops', icon: <BookOpen size={16} /> },
  { key: 'archive', label: 'Archive', icon: <Archive size={16} /> },
]

function EventCard({ event, onRegister }: { event: Event; onRegister: (title: string) => void }) {
  const [imgFailed, setImgFailed] = useState(false)
  const hasPhoto = Boolean(event.image) && !imgFailed
  const isArchived =
    event.id.includes('2025') || event.id.includes('2024') || event.id.includes('2023')

  return (
    <div className={`glass-card event-detail-card ${hasPhoto ? 'event-detail-card--with-media' : ''}`}>
      {hasPhoto ? (
        <div className="event-detail-media">
          <img
            src={optimizeImageUrl(event.image, 760)}
            alt={event.title}
            className="event-detail-img"
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
          />
        </div>
      ) : (
        <div className="event-detail-icon">{getEventIcon(event.icon)}</div>
      )}
      <div className="event-detail-content">
        <div style={{ marginBottom: '8px' }}>
          <Badge variant="primary">{event.badge || event.category}</Badge>
        </div>
        <h3>{event.title}</h3>
        <p className="glass-card-text">{event.longDescription || event.description}</p>

        {(event.date || event.venue || event.participants) && (
          <div className="event-detail-meta">
            {event.date && <span><Clock size={12} /> {event.date}</span>}
            {event.venue && <span><MapPin size={12} /> {event.venue}</span>}
            {event.participants && <span><UsersIcon size={12} /> {event.participants}+ participants</span>}
          </div>
        )}

        {event.rules && (
          <div className="event-rules">
            <h4>Rules &amp; Format</h4>
            <ul>
              {event.rules.map((rule, i) => <li key={i}>{rule}</li>)}
            </ul>
          </div>
        )}

        {event.highlights && (
          <div className="event-highlights">
            {event.highlights.map((h) => (
              <Badge key={h} variant="glow">{h}</Badge>
            ))}
          </div>
        )}

        {event.category !== 'orientation' && !isArchived && (
          <div style={{ marginTop: 'var(--space-md)' }}>
            <Button variant="outline" size="sm" onClick={() => onRegister(event.title)}>
              Register Now
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function EventsPage() {
  useScrollAnimation()
  usePageSEO({ title: 'Events Hub', description: 'E-Sammelan conclave, Pitcher\'s Game simulator, Illuminate Workshop with IIT Bombay, Case Quest, and 15+ annual events at E-Cell GCOEA.' })
  const [activeTab, setActiveTab] = useState<TabKey>('sammelan')
  const [modalOpen, setModalOpen] = useState(false)
  const [modalEvent, setModalEvent] = useState('')

  const openRegistration = (eventTitle: string) => {
    setModalEvent(eventTitle)
    setModalOpen(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="hero about-hero" id="events-hero">
        <Badge variant="glow" icon={<Calendar size={14} />}>
          15+ Events Annually
        </Badge>
        <h1 style={{ marginTop: 'var(--space-lg)' }}>
          <span className="text-gradient">Events</span> Hub
        </h1>
        <p className="hero-subtitle">
          From the flagship E-Sammelan conclave to interactive Pitcher's Game simulations
          and IIT Bombay collaborative workshops — events that forge entrepreneurs.
        </p>
      </section>

      {/* Tabs */}
      <section className="section" id="events-content">
        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* E-Sammelan Tab */}
        {activeTab === 'sammelan' && (
          <div>
            <SectionHeader
              watermark="CONCLAVE"
              badge={<Badge variant="glow" icon={<Sparkles size={14} />}>Flagship Conclave</Badge>}
              title={<>E-Sammelan <span className="text-gradient">2026</span></>}
              subtitle="The grand entrepreneurship conclave — 2 days of speaker sessions, competitions, business simulations, and networking."
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              {eSammelanSubEvents.map((event) => (
                <EventCard key={event.id} event={event} onRegister={openRegistration} />
              ))}
            </div>
          </div>
        )}

        {/* Competitions Tab */}
        {activeTab === 'competitions' && (
          <div>
            <SectionHeader
              watermark="CHALLENGE"
              badge={<Badge variant="primary" icon={<Trophy size={14} />}>Compete & Win</Badge>}
              title={<>Competitive <span className="text-gradient">Challenges</span></>}
              subtitle="Test your business acumen through multi-round case competitions and live investment simulations."
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              {competitions.map((event) => (
                <EventCard key={event.id} event={event} onRegister={openRegistration} />
              ))}
            </div>
          </div>
        )}

        {/* Workshops Tab */}
        {activeTab === 'workshops' && (
          <div>
            <SectionHeader
              watermark="ACADEMY"
              badge={<Badge variant="primary" icon={<BookOpen size={14} />}>Learn & Grow</Badge>}
              title={<>Skill-Building <span className="text-gradient">Workshops</span></>}
              subtitle="From IIT Bombay collaborations to hands-on design sprints — learn by doing."
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              {workshops.map((event) => (
                <EventCard key={event.id} event={event} onRegister={openRegistration} />
              ))}
            </div>
          </div>
        )}

        {/* Archive Tab */}
        {activeTab === 'archive' && (
          <div>
            <SectionHeader
              watermark="ARCHIVE"
              badge={<Badge variant="primary" icon={<Archive size={14} />}>Past Editions</Badge>}
              title={<>Event <span className="text-gradient">Archive</span></>}
              subtitle="Relive past editions of E-Sammelan, Illuminate workshops, and college conclaves."
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              {pastEvents.map((event) => (
                <EventCard key={event.id} event={event} onRegister={openRegistration} />
              ))}
            </div>
          </div>
        )}
      </section>

      <RegistrationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        eventTitle={modalEvent}
      />
    </>
  )
}
