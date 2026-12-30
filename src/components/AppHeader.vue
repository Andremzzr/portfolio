<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { profile } from '@/data/profile'

const props = defineProps<{
  isScrolled: boolean
  activeSection: string
}>()

const emit = defineEmits<{
  navigate: [sectionId: string]
}>()

const { locale, t, setLocale } = useI18n()
const mobileOpen = ref(false)
const navRef = ref<HTMLElement | null>(null)
const linkRefs = new Map<string, HTMLElement>()

const indicator = ref({ x: 0, width: 0, ready: false })

const navItems = computed(() => [
  { id: 'home', label: t.value.nav.home },
  { id: 'flow', label: t.value.nav.flow },
  { id: 'pillars', label: t.value.nav.pillars },
  { id: 'experience', label: t.value.nav.experience },
  { id: 'contact', label: t.value.nav.contact }
])

function setLinkRef(id: string, el: unknown) {
  if (el instanceof HTMLElement) {
    linkRefs.set(id, el)
  } else {
    linkRefs.delete(id)
  }
}

function updateIndicator() {
  const nav = navRef.value
  const activeEl = linkRefs.get(props.activeSection)
  if (!nav || !activeEl) return

  // Measure cleanly relative to the nav container
  const navRect = nav.getBoundingClientRect()
  const elRect = activeEl.getBoundingClientRect()

  if (elRect.width === 0) return

  indicator.value = {
    x: elRect.left - navRect.left,
    width: elRect.width,
    ready: true
  }
}

function handleNav(sectionId: string) {
  mobileOpen.value = false
  emit('navigate', `#${sectionId}`)
}

watch(
  [() => props.activeSection, locale],
  async () => {
    await nextTick()
    updateIndicator()
  },
  { flush: 'post' }
)

watch(mobileOpen, (open) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

onMounted(() => {
  updateIndicator()
  window.addEventListener('resize', updateIndicator, { passive: true })
  if (document.fonts && 'ready' in document.fonts) {
    document.fonts.ready.then(() => updateIndicator())
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', updateIndicator)
})
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': props.isScrolled }">
    <div class="container header-inner">
      <a
        href="#home"
        class="brand"
        aria-label="andremzzr — home"
        @click.prevent="handleNav('home')"
      >
        {{ profile.handle }}
      </a>

      <div class="header-right">
        <nav ref="navRef" class="desktop-nav" aria-label="Primary navigation">
          <a
            v-for="item in navItems"
            :key="item.id"
            :ref="(el) => setLinkRef(item.id, el)"
            :href="`#${item.id}`"
            class="nav-link"
            :class="{ 'is-active': props.activeSection === item.id }"
            @click.prevent="handleNav(item.id)"
          >
            {{ item.label }}
          </a>

          <span
            class="nav-indicator"
            :class="{ 'is-ready': indicator.ready }"
            :style="{
              transform: `translate3d(${indicator.x}px, 0, 0)`,
              width: `${indicator.width}px`
            }"
            aria-hidden="true"
          ></span>
        </nav>

        <div class="lang-switch" :aria-label="t.nav.langToggleLabel">
          <button
            type="button"
            class="lang-btn"
            :class="{ 'is-active': locale === 'pt' }"
            :aria-pressed="locale === 'pt'"
            @click="setLocale('pt')"
          >
            PT
          </button>
          <span class="lang-sep" aria-hidden="true">/</span>
          <button
            type="button"
            class="lang-btn"
            :class="{ 'is-active': locale === 'en' }"
            :aria-pressed="locale === 'en'"
            @click="setLocale('en')"
          >
            EN
          </button>
        </div>

        <button
          type="button"
          class="menu-toggle"
          :aria-expanded="mobileOpen"
          :aria-label="mobileOpen ? t.nav.menuClose : t.nav.menuOpen"
          @click="mobileOpen = !mobileOpen"
        >
          <span class="menu-bars" :class="{ 'is-open': mobileOpen }" aria-hidden="true">
            <span></span>
            <span></span>
          </span>
        </button>
      </div>
    </div>

    <Transition name="drawer">
      <div v-if="mobileOpen" class="mobile-drawer">
        <nav class="container mobile-nav" aria-label="Mobile navigation">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            class="mobile-link"
            :class="{ 'is-active': props.activeSection === item.id }"
            @click.prevent="handleNav(item.id)"
          >
            <span class="mobile-link-text">{{ item.label }}</span>
          </a>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  height: 72px;
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.56);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  transition:
    background-color 0.25s var(--ease-spring),
    box-shadow 0.25s var(--ease-spring);
}

.site-header.is-scrolled {
  background: rgba(255, 255, 255, 0.88);
  box-shadow: 0 8px 28px -12px rgba(11, 18, 14, 0.08);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand {
  font-family: var(--font-mono);
  font-size: 0.96rem;
  font-weight: 500;
  letter-spacing: -0.025em;
  color: var(--ink);
  padding: 0.35rem 0;
  transition: opacity 0.2s ease;
}

.brand:hover {
  opacity: 0.72;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 1.75rem;
}

.desktop-nav {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1.45rem;
}

.nav-link {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ink-muted);
  padding: 0.4rem 0;
  transition: color 0.25s ease;
}

.nav-link:hover {
  color: var(--ink-secondary);
}

.nav-link.is-active {
  color: var(--ink);
}

/* Smooth sliding underline beneath the active section name */
.nav-indicator {
  position: absolute;
  left: 0;
  bottom: 1px;
  height: 2px;
  border-radius: 999px;
  background: var(--accent-400);
  opacity: 0;
  pointer-events: none;
  will-change: transform, width;
  transition:
    transform 0.38s var(--ease-spring),
    width 0.38s var(--ease-spring),
    opacity 0.2s ease;
}

.nav-indicator.is-ready {
  opacity: 1;
}

/* Bare typographic language switch (no container box / no radio pill) */
.lang-switch {
  display: inline-flex;
  align-items: center;
  gap: 0.32rem;
}

.lang-btn {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 500;
  letter-spacing: 0.03em;
  color: var(--ink-muted);
  padding: 0.2rem 0.1rem;
  transition: color 0.2s ease;
}

.lang-btn:hover {
  color: var(--ink-secondary);
}

.lang-btn.is-active {
  color: var(--ink);
}

.lang-sep {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-muted);
  opacity: 0.45;
  user-select: none;
}

.menu-toggle {
  display: none;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
}

.menu-bars {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 18px;
}

.menu-bars span {
  display: block;
  height: 1.75px;
  width: 100%;
  background: var(--ink);
  border-radius: 2px;
  transition: transform 0.25s var(--ease-spring);
}

.menu-bars.is-open span:first-child {
  transform: translateY(3.4px) rotate(45deg);
}

.menu-bars.is-open span:last-child {
  transform: translateY(-3.4px) rotate(-45deg);
}

.mobile-drawer {
  position: fixed;
  top: 72px;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: 0 24px 48px -16px rgba(11, 18, 14, 0.12);
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding-block: 0.9rem 1.4rem;
}

.mobile-link {
  font-size: 1rem;
  font-weight: 500;
  color: var(--ink-muted);
  padding: 0.7rem 0;
  transition: color 0.2s ease;
}

.mobile-link.is-active {
  color: var(--ink);
}

.mobile-link-text {
  position: relative;
  display: inline-block;
  padding-bottom: 4px;
}

.mobile-link.is-active .mobile-link-text::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  border-radius: 999px;
  background: var(--accent-400);
}

.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.22s ease, transform 0.25s var(--ease-spring);
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 768px) {
  .desktop-nav {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }

  .header-right {
    gap: 0.9rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nav-indicator {
    transition: none;
  }
}
</style>
