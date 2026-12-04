import { useState } from 'react'
import {
  Image,
  Download,
  FileText,
  Play,
  Camera,
  BookOpen,
  ExternalLink,
} from 'lucide-react'
import Badge from '../components/Badge'
import SectionHeader from '../components/SectionHeader'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { usePageSEO } from '../hooks/usePageSEO'
import { galleryItems, blogPosts, pressKitItems, eventFilters } from '../data/galleryData'
import { optimizeImageUrl } from '../utils/imageUrl'
import type { GalleryItem } from '../types'

function GalleryCard({ item }: { item: GalleryItem }) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <div className="gallery-item">
      {!imgFailed && item.image ? (
        <img
          src={optimizeImageUrl(item.image, 720)}
          alt={item.title}
          className="gallery-item-img"
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div
          className="gallery-item-bg"
          style={{
            background: `linear-gradient(135deg, ${item.color}25, rgba(6, 12, 28, 0.9))`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
          }}
        >
          {item.category === 'video' ? (
            <Play size={44} color="var(--accent-blue)" style={{ opacity: 0.8 }} />
          ) : (
            <Camera size={44} color="var(--accent-blue)" style={{ opacity: 0.6 }} />
          )}
        </div>
      )}
      <div className="gallery-item-overlay">
        <div className="gallery-item-title">{item.title}</div>
        <div className="gallery-item-event">
          <span>{item.event} • {item.year}</span>
          {item.category === 'video' && (
            <Badge variant="glow">
              <Play size={10} /> Video
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}

export default function GalleryPage() {
  useScrollAnimation()
  usePageSEO({ title: 'Media & Gallery', description: 'Event photos, videos, press kit, and downloadable brand assets from E-Cell GCOEA.' })
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredItems =
    activeFilter === 'All'
      ? galleryItems
      : galleryItems.filter(
          (item) =>
            item.event.toLowerCase().includes(activeFilter.toLowerCase()) ||
            item.title.toLowerCase().includes(activeFilter.toLowerCase())
        )

  return (
    <>
      {/* Hero */}
      <section className="hero about-hero" id="gallery-hero">
        <Badge variant="glow" icon={<Camera size={14} />}>
          Media Archive
        </Badge>
        <h1 style={{ marginTop: 'var(--space-lg)' }}>
          Media & <span className="text-gradient">Gallery</span>
        </h1>
        <p className="hero-subtitle">
          Browse event highlights, download brand assets, and explore
          the visual story of E-Cell GCOEA's journey.
        </p>
      </section>

      {/* Photo/Video Gallery */}
      <section className="section" id="photo-gallery">
        <SectionHeader
          watermark="GALLERY"
          badge={<Badge variant="primary" icon={<Image size={14} />}>Visual Archive</Badge>}
          title={<>Event <span className="text-gradient">Highlights</span></>}
          subtitle="Captured moments from our flagship events, workshops, and initiatives."
        />

        <div className="filter-bar">
          {eventFilters.map((filter) => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredItems.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: 'var(--space-3xl)',
            color: 'var(--text-dim)',
            fontFamily: 'var(--font-mono)',
            fontSize: '14px',
            border: '4px solid var(--surface-variant)',
          }}>
            NO ITEMS MATCH THE SELECTED FILTER.
          </div>
        )}
      </section>

      {/* Blogs & Insights */}
      <section className="section" id="blogs-section">
        <SectionHeader
          watermark="INSIGHTS"
          badge={<Badge variant="primary" icon={<BookOpen size={14} />}>Editorial</Badge>}
          title={<>Blogs & <span className="text-gradient">Insights</span></>}
          subtitle="Stories and perspectives on entrepreneurship psychology and consumer behavior by E-Cell GCOEA."
        />

        <div className="blogs-grid">
          {blogPosts.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card blog-card"
            >
              <div className="blog-card-media">
                <img
                  src={optimizeImageUrl(post.image, 800)}
                  alt={post.title}
                  className="blog-card-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="blog-card-body">
                <Badge variant="glow">{post.tag}</Badge>
                <h3 className="blog-card-title">{post.title}</h3>
                <p className="glass-card-text">{post.excerpt}</p>
                <span className="blog-read-more">
                  Read on Medium <ExternalLink size={14} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Press Kit */}
      <section className="section" id="press-kit">
        <SectionHeader
          watermark="ASSETS"
          badge={<Badge variant="glow" icon={<Download size={14} />}>Press Kit</Badge>}
          title={<>Brand <span className="text-gradient">Assets</span></>}
          subtitle="Download official logos, templates, and media resources for press and partnerships."
        />

        <div className="grid-3">
          {pressKitItems.map((item) => (
            <div className="glass-card" key={item.title} style={{ cursor: 'pointer' }}>
              <div className="glass-card-icon">
                {item.type === 'vector' ? (
                  <Image size={24} color="#fff" />
                ) : item.type === 'template' ? (
                  <FileText size={24} color="#fff" />
                ) : (
                  <Download size={24} color="#fff" />
                )}
              </div>
              <h3 className="glass-card-title">{item.title}</h3>
              <p className="glass-card-text">{item.description}</p>
              <div style={{
                marginTop: 'var(--space-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '14px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase' as const,
                color: 'var(--accent-blue)',
              }}>
                <Download size={14} /> DOWNLOAD →
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
