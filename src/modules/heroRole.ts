export function initHeroRole() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const roles = Array.from(document.querySelectorAll<HTMLElement>('[data-role-index]'))
  if (roles.length < 2) return

  let active = 0

  window.setInterval(() => {
    active = active === 0 ? 1 : 0
    for (let i = 0; i < roles.length; i++) {
      const isActive = i === active
      roles[i].classList.toggle('is-active', isActive)
      roles[i].classList.toggle('is-inactive', !isActive)
    }
  }, 3400)
}
