import { useEffect } from 'react'

const REVEAL_SELECTOR = [
  '.animate-on-scroll',
  '.section-header',
  '.metric-bar',
  '.glass-card',
  '.event-detail-card',
  '.timeline-item',
  '.gallery-item',
  '.pitcher-container',
  '.contact-grid > *',
  '.footer-grid > div',
].join(', ')

/**
 * High-performance scroll-reactive animation engine for desktop and mobile:
 * - Delegates all element visibility detection to native IntersectionObserver (zero per-frame card loops)
 * - Only measures the small set of visible .section-watermark headings & hero emblem on scroll
 * - Preserves identical stagger cadence, 3D fly-in animations, and parallax drift
 */
export function useScrollAnimation() {
  useEffect(() => {
    const getTriggerLine = (scrollY: number, vh: number) => {
      const atBottom =
        scrollY + vh >= document.documentElement.scrollHeight - 48
      return atBottom ? vh + 200 : vh * 0.88
    }

    const revealBatch = (targets: Element[]) => {
      targets.forEach((el, batchIndex) => {
        const htmlEl = el as HTMLElement
        const delayMs = Math.min(batchIndex, 6) * 85
        htmlEl.style.setProperty('--batch-delay', `${delayMs}ms`)
        el.classList.add('visible')
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entering: Element[] = []
        entries.forEach((entry) => {
          const target = entry.target
          if (entry.isIntersecting) {
            if (!target.classList.contains('visible')) {
              entering.push(target)
            }
          } else if (
            entry.rootBounds &&
            entry.boundingClientRect.top > entry.rootBounds.bottom + 90 &&
            target.classList.contains('visible')
          ) {
            target.classList.remove('visible')
          }
        })

        if (entering.length > 0) {
          entering.sort((a, b) => {
            const ra = a.getBoundingClientRect()
            const rb = b.getBoundingClientRect()
            if (Math.abs(ra.top - rb.top) > 24) return ra.top - rb.top
            return ra.left - rb.left
          })
          revealBatch(entering)
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -8% 0px' }
    )

    const trackedSet = new Set<Element>()
    let cachedWatermarks: HTMLElement[] = []
    let cachedHeroLogo: HTMLElement | null = null
    let lastHeroParallax = ''
    const lastWmShift = new WeakMap<HTMLElement, string>()

    const refreshParallaxTargets = () => {
      cachedWatermarks = Array.from(document.querySelectorAll('.section-watermark')) as HTMLElement[]
      cachedHeroLogo = document.querySelector('.hero-logo-container') as HTMLElement | null
    }

    const registerElements = () => {
      const newlyAdded: Element[] = []
      document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
        if (
          el.classList.contains('section-header') &&
          el.parentElement?.classList.contains('animate-on-scroll')
        ) {
          return
        }

        if (!el.classList.contains('scroll-fx') && !el.classList.contains('animate-on-scroll')) {
          el.classList.add('scroll-fx')
        }

        if (!trackedSet.has(el)) {
          trackedSet.add(el)
          observer.observe(el)
          newlyAdded.push(el)
        }
      })

      refreshParallaxTargets()

      if (newlyAdded.length > 0) {
        window.requestAnimationFrame(() => {
          const vh = window.innerHeight || 1
          const scrollY = window.scrollY || 0
          const triggerLine = getTriggerLine(scrollY, vh)
          const ready = newlyAdded.filter((el) => {
            const rect = el.getBoundingClientRect()
            return rect.top <= triggerLine && !el.classList.contains('visible')
          })
          if (ready.length > 0) {
            revealBatch(ready)
          }
        })
      }
    }

    registerElements()

    let mutationRaf = 0
    const mutationObserver = new MutationObserver((mutations) => {
      let hasAddedNodes = false
      for (let i = 0; i < mutations.length; i++) {
        if (mutations[i].addedNodes.length > 0) {
          hasAddedNodes = true
          break
        }
      }
      if (!hasAddedNodes || mutationRaf) return
      mutationRaf = window.requestAnimationFrame(() => {
        mutationRaf = 0
        registerElements()
      })
    })
    const mainRoot = document.getElementById('root') || document.body
    mutationObserver.observe(mainRoot, { childList: true, subtree: true })

    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        const vh = window.innerHeight || 1
        const scrollY = window.scrollY || 0

        const wmUpdates: Array<{ wm: HTMLElement; shift: string }> = []
        for (let i = 0; i < cachedWatermarks.length; i++) {
          const wm = cachedWatermarks[i]
          if (!wm.isConnected) continue
          const rect = wm.getBoundingClientRect()
          if (rect.bottom >= -120 && rect.top <= vh + 120) {
            const offset = (rect.top + rect.height * 0.5) / vh - 0.5
            const shift = `${(offset * -55).toFixed(1)}px`
            if (lastWmShift.get(wm) !== shift) {
              wmUpdates.push({ wm, shift })
            }
          }
        }

        for (let i = 0; i < wmUpdates.length; i++) {
          const { wm, shift } = wmUpdates[i]
          lastWmShift.set(wm, shift)
          wm.style.setProperty('--wm-shift', shift)
        }

        if (cachedHeroLogo && cachedHeroLogo.isConnected && scrollY <= vh * 1.4) {
          const heroShift = `${Math.min(48, scrollY * 0.14).toFixed(1)}px`
          if (lastHeroParallax !== heroShift) {
            lastHeroParallax = heroShift
            cachedHeroLogo.style.setProperty('--hero-parallax', heroShift)
          }
        }
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
      if (mutationRaf) window.cancelAnimationFrame(mutationRaf)
    }
  }, [])
}
