import Lenis from 'lenis'

export type ScrollListener = (scroll: number) => void

export interface SmoothScroller {
  scrollTo: (target: string | number, offset?: number) => void
  onScroll: (cb: ScrollListener) => () => void
}

export function initLenis(): SmoothScroller {
  const listeners = new Set<ScrollListener>()
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const notify = (y: number) => {
    for (const cb of listeners) cb(y)
  }

  let lenis: Lenis | null = null

  if (!prefersReducedMotion) {
    lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.5
    })

    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      notify(scroll)
    })

    const raf = (time: number) => {
      lenis?.raf(time)
      window.requestAnimationFrame(raf)
    }
    window.requestAnimationFrame(raf)
  } else {
    window.addEventListener('scroll', () => notify(window.scrollY), { passive: true })
  }

  function scrollTo(target: string | number, offset = -74) {
    if (lenis) {
      lenis.scrollTo(target, { offset })
      return
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' })
      return
    }
    const el = document.querySelector(target)
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY + offset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  function onScroll(cb: ScrollListener): () => void {
    listeners.add(cb)
    return () => listeners.delete(cb)
  }

  return { scrollTo, onScroll }
}
