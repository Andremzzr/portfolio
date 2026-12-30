import type { SmoothScroller } from './lenis'

const PILLAR_HEIGHTS = [88, 124, 160]

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v))
}

function easeOutCubic(v: number): number {
  return 1 - Math.pow(1 - v, 3)
}

export function initPillars(scroller: SmoothScroller) {
  const runway = document.getElementById('pillars')
  if (!runway) return

  const cols = Array.from(runway.querySelectorAll<HTMLElement>('[data-pillar-index]')).map(
    (col, idx) => ({
      height: PILLAR_HEIGHTS[idx] ?? 120,
      shadow: col.querySelector<HTMLElement>('[data-pillar-shadow]'),
      lift: col.querySelector<HTMLElement>('[data-pillar-lift]'),
      copy: col.querySelector<HTMLElement>('[data-pillar-copy]')
    })
  )

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function applyProgress(values: [number, number, number]) {
    for (let i = 0; i < cols.length; i++) {
      const p = values[i]
      const col = cols[i]
      if (col.shadow) {
        col.shadow.style.opacity = String(p)
        col.shadow.style.transform = `scale(${0.45 + p * 0.55})`
      }
      if (col.lift) {
        col.lift.style.opacity = String(Math.min(1, p * 1.4))
        col.lift.style.transform = `translate3d(0, ${(1 - p) * (col.height + 64)}px, 0)`
      }
      if (col.copy) {
        col.copy.style.opacity = String(p)
        col.copy.style.transform = `translate3d(0, ${(1 - p) * 24}px, 0)`
      }
    }
  }

  function update() {
    if (!runway) return
    if (reducedMotion) {
      applyProgress([1, 1, 1])
      return
    }

    const rect = runway.getBoundingClientRect()
    const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight)
    const pinned = clamp01(-rect.top / scrollable)

    const p0 = easeOutCubic(clamp01((pinned - 0.02) / 0.28))
    const p1 = easeOutCubic(clamp01((pinned - 0.34) / 0.28))
    const p2 = easeOutCubic(clamp01((pinned - 0.66) / 0.28))

    applyProgress([p0, p1, p2])
  }

  update()
  scroller.onScroll(update)
  window.addEventListener('resize', update, { passive: true })
}
