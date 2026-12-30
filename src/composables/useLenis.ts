import { onMounted, onUnmounted, ref } from 'vue'
import Lenis from 'lenis'

export type LenisScrollCallback = (scroll: number) => void

let lenisInstance: Lenis | null = null
const scrollListeners = new Set<LenisScrollCallback>()

function notifyListeners(scroll: number) {
  for (const cb of scrollListeners) {
    cb(scroll)
  }
}

export function onLenisScroll(cb: LenisScrollCallback): () => void {
  scrollListeners.add(cb)
  return () => {
    scrollListeners.delete(cb)
  }
}

export function useLenis() {
  const isScrolled = ref(false)
  let rafId = 0

  function onNativeScroll() {
    const y = window.scrollY
    isScrolled.value = y > 24
    notifyListeners(y)
  }

  onMounted(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!prefersReducedMotion) {
      lenisInstance = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 1.5
      })

      lenisInstance.on('scroll', ({ scroll }: { scroll: number }) => {
        isScrolled.value = scroll > 24
        notifyListeners(scroll)
      })

      const raf = (time: number) => {
        lenisInstance?.raf(time)
        rafId = window.requestAnimationFrame(raf)
      }
      rafId = window.requestAnimationFrame(raf)
    } else {
      window.addEventListener('scroll', onNativeScroll, { passive: true })
    }
  })

  onUnmounted(() => {
    if (rafId) window.cancelAnimationFrame(rafId)
    if (lenisInstance) {
      lenisInstance.destroy()
      lenisInstance = null
    }
    window.removeEventListener('scroll', onNativeScroll)
  })

  function scrollTo(target: string | number, offset = -76) {
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset })
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' })
    } else {
      const el = document.querySelector(target)
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY + offset
        window.scrollTo({ top: y, behavior: 'smooth' })
      }
    }
  }

  return {
    isScrolled,
    scrollTo
  }
}
