export function initReveal() {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
  if (elements.length === 0) return

  const noAnim =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)

  for (const el of elements) {
    el.classList.add('reveal')
    if (noAnim) el.classList.add('is-visible')
  }

  if (noAnim) return

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  )

  for (const el of elements) observer.observe(el)
}
