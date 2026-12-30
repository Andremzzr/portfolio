import type { SmoothScroller } from './lenis'

export interface HeaderController {
  syncIndicator: () => void
  syncMenuLabel: (getLabel: (open: boolean) => string) => void
}

export function initHeader(scroller: SmoothScroller): HeaderController {
  const headerEl = document.getElementById('site-header')
  const desktopNav = document.getElementById('desktop-nav')
  const indicatorEl = document.getElementById('nav-indicator')
  const menuToggle = document.getElementById('menu-toggle')
  const menuBars = menuToggle?.querySelector('.menu-bars')
  const mobileDrawer = document.getElementById('mobile-drawer')

  const navTargets = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-target]'))
  const desktopLinks = new Map<string, HTMLAnchorElement>()
  const mobileLinks = new Map<string, HTMLAnchorElement>()

  for (const link of navTargets) {
    const id = link.dataset.navTarget
    if (!id) continue
    if (link.classList.contains('nav-link')) desktopLinks.set(id, link)
    if (link.classList.contains('mobile-link')) mobileLinks.set(id, link)
  }

  const sectionIds = ['home', 'flow', 'pillars', 'experience', 'contact']
  const sectionEls = sectionIds
    .map((id) => ({ id, el: document.getElementById(id) }))
    .filter((entry): entry is { id: string; el: HTMLElement } => entry.el !== null)

  let activeSection = 'home'
  let mobileOpen = false
  let labelProvider: (open: boolean) => string = (open) =>
    open ? 'Fechar menu de navegação' : 'Abrir menu de navegação'

  function syncIndicator() {
    if (!desktopNav || !indicatorEl) return
    const activeLink = desktopLinks.get(activeSection)
    if (!activeLink) return

    const navRect = desktopNav.getBoundingClientRect()
    const linkRect = activeLink.getBoundingClientRect()
    if (linkRect.width === 0) return

    indicatorEl.style.transform = `translate3d(${linkRect.left - navRect.left}px, 0, 0)`
    indicatorEl.style.width = `${linkRect.width}px`
    indicatorEl.classList.add('is-ready')
  }

  function setActiveSection(next: string) {
    if (next === activeSection) return
    activeSection = next

    for (const [id, link] of desktopLinks) {
      link.classList.toggle('is-active', id === activeSection)
    }
    for (const [id, link] of mobileLinks) {
      link.classList.toggle('is-active', id === activeSection)
    }

    syncIndicator()
  }

  function setMobileOpen(open: boolean) {
    mobileOpen = open
    document.body.style.overflow = open ? 'hidden' : ''
    mobileDrawer?.classList.toggle('is-open', open)
    mobileDrawer?.setAttribute('aria-hidden', String(!open))
    menuBars?.classList.toggle('is-open', open)
    menuToggle?.setAttribute('aria-expanded', String(open))
    menuToggle?.setAttribute('aria-label', labelProvider(open))
  }

  function handleScroll(scrollY: number) {
    headerEl?.classList.toggle('is-scrolled', scrollY > 24)

    if (scrollY < 180) {
      setActiveSection('home')
      return
    }

    const atBottom =
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40
    if (atBottom) {
      setActiveSection('contact')
      return
    }

    const offset = window.innerHeight * 0.35
    let current = 'home'
    for (const { id, el } of sectionEls) {
      const top = el.getBoundingClientRect().top + scrollY
      if (scrollY + offset >= top) {
        current = id
      }
    }
    setActiveSection(current)
  }

  for (const link of navTargets) {
    link.addEventListener('click', (e) => {
      const targetId = link.dataset.navTarget
      if (!targetId) return
      e.preventDefault()
      setMobileOpen(false)
      const offset = targetId === 'home' || targetId === 'pillars' ? 0 : -74
      scroller.scrollTo(`#${targetId}`, offset)
    })
  }

  menuToggle?.addEventListener('click', () => setMobileOpen(!mobileOpen))

  scroller.onScroll(handleScroll)
  window.addEventListener('resize', syncIndicator, { passive: true })

  if (document.fonts && 'ready' in document.fonts) {
    document.fonts.ready.then(syncIndicator)
  }

  handleScroll(window.scrollY)
  syncIndicator()

  return {
    syncIndicator,
    syncMenuLabel: (getLabel) => {
      labelProvider = getLabel
      menuToggle?.setAttribute('aria-label', labelProvider(mobileOpen))
    }
  }
}
