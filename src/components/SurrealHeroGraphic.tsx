import { useState } from 'react'

export default function SurrealHeroGraphic() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={`surreal-hero-graphic-stage ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-hidden="true"
    >
      {/* Background celestial aura */}
      <div className="surreal-portal-glow" />

      {/* Main Floating GCOEA Graphic */}
      <div className="surreal-emblem-wrapper">
        <img
          src="/transparent-image.svg"
          alt="E-Cell GCOEA Innovation Emblem"
          className="surreal-emblem-img"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Illuminated Levitating Elliptical Pedestal (inspired by NEC pedestal) */}
      <div className="surreal-pedestal-container">
        <div className="surreal-pedestal-platform" />
        <div className="surreal-pedestal-reflection" />
        <div className="surreal-pedestal-ground-shadow" />
      </div>
    </div>
  )
}
