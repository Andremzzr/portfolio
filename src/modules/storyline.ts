import type { SmoothScroller } from './lenis'

export function initStoryline(scroller: SmoothScroller) {
  const container = document.getElementById('storyline')
  const progressEl = document.getElementById('storyline-progress')
  if (!container || !progressEl) return

  const items = Array.from(container.querySelectorAll<HTMLElement>('[data-story-item]'))
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function update() {
    if (!container || !progressEl) return
    if (reducedMotion) {
      progressEl.style.transform = 'scaleY(1)'
      for (const item of items) item.classList.add('is-open')
      return
    }

    const vh = window.innerHeight
    const rect = container.getBoundingClientRect()
    const triggerLine = vh * 0.78
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24

    const raw = atBottom ? 1 : (triggerLine - rect.top) / Math.max(1, rect.height)
    const clamped = Math.max(0, Math.min(1, raw))
    progressEl.style.transform = `scaleY(${clamped})`

    for (const item of items) {
      const open = atBottom || item.getBoundingClientRect().top <= vh * 0.86
      item.classList.toggle('is-open', open)
    }
  }

  update()
  scroller.onScroll(update)
  window.addEventListener('resize', update, { passive: true })
}
