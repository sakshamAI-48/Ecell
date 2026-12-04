import { useEffect, useState } from 'react'

/**
 * High-performance scroll-scrubbed parallax engine for the Home page:
 * - Batch-reads element rects in Phase 1 before writing --p / --hero-p CSS vars in Phase 2
 * - Avoids root <html> style invalidations and respects prefers-reduced-motion
 * - Tracks active Vision pillar index cleanly with throttled integer transitions
 */
export function useHomeParallax() {
  const [activeVisionIndex, setActiveVisionIndex] = useState(0)

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) return

    const heroSection = document.getElementById('hero-section')
    const parallaxNodes = Array.from(
      document.querySelectorAll<HTMLElement>('[data-parallax]')
    )
    const visionNodes = Array.from(
      document.querySelectorAll<HTMLElement>('[data-vision-index]')
    )

    const lastNodeVal = new WeakMap<HTMLElement, number>()
    let lastHeroProgress = -1
    let lastActiveVision = 0
    let rafId = 0

    const clamp = (val: number, min: number, max: number) =>
      val < min ? min : val > max ? max : val

    const update = () => {
      rafId = 0
      const vh = window.innerHeight || 1
      const scrollY = window.scrollY || 0

      // Phase 1: Batch ALL DOM layout reads
      const heroRect = heroSection ? heroSection.getBoundingClientRect() : null
      const nodeReads: Array<{ el: HTMLElement; num: number; str: string }> = []

      for (let i = 0; i < parallaxNodes.length; i++) {
        const el = parallaxNodes[i]
        if (!el.isConnected) continue
        const rect = el.getBoundingClientRect()
        // Only compute nodes within generous proximity of viewport
        if (rect.bottom < -vh * 0.5 || rect.top > vh * 1.5) continue

        const center = rect.top + rect.height * 0.5
        const raw = (center - vh * 0.5) / (vh * 0.78)
        const num = clamp(raw, -1, 1)
        const prev = lastNodeVal.get(el)
        if (prev === undefined || Math.abs(num - prev) >= 0.004 || (num === 0 && prev !== 0)) {
          nodeReads.push({ el, num, str: num.toFixed(3) })
        }
      }

      let nextVisionIdx = lastActiveVision
      let bestDist = Infinity
      const targetCenter = vh * 0.45
      for (let i = 0; i < visionNodes.length; i++) {
        const vn = visionNodes[i]
        if (!vn.isConnected) continue
        const rect = vn.getBoundingClientRect()
        if (rect.bottom < -vh || rect.top > vh * 2) continue
        const dist = Math.abs(rect.top + rect.height * 0.5 - targetCenter)
        if (dist < bestDist) {
          bestDist = dist
          const parsed = Number(vn.dataset.visionIndex || 0)
          if (!Number.isNaN(parsed)) {
            nextVisionIdx = parsed
          }
        }
      }

      // Phase 2: Batch ALL DOM writes
      if (heroSection && heroRect && heroRect.bottom > -120) {
        const heroSpan = Math.max(heroRect.height * 0.88, vh * 0.65, 1)
        const heroNum = clamp(scrollY / heroSpan, 0, 1)
        if (Math.abs(heroNum - lastHeroProgress) >= 0.004 || (heroNum === 0 && lastHeroProgress !== 0)) {
          lastHeroProgress = heroNum
          heroSection.style.setProperty('--hero-p', heroNum.toFixed(3))
        }
      }

      for (let i = 0; i < nodeReads.length; i++) {
        const { el, num, str } = nodeReads[i]
        lastNodeVal.set(el, num)
        el.style.setProperty('--p', str)
      }

      if (nextVisionIdx !== lastActiveVision) {
        lastActiveVision = nextVisionIdx
        setActiveVisionIndex(nextVisionIdx)
      }
    }

    const scheduleUpdate = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(update)
    }

    // Initial calibration pass
    update()

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return activeVisionIndex
}
