<script setup lang="ts">
import { computed, ref, watch } from 'vue'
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

const navItems = computed(() => [
  { id: 'home', label: t.value.nav.home },
  { id: 'flow', label: t.value.nav.flow },
  { id: 'experience', label: t.value.nav.experience },
  { id: 'contact', label: t.value.nav.contact }
])

function handleNav(sectionId: string) {
  mobileOpen.value = false
  emit('navigate', `#${sectionId}`)
}

watch(mobileOpen, (open) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = open ? 'hidden' : ''
  }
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
        <nav class="desktop-nav" aria-label="Primary navigation">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            class="nav-link"
            :class="{ 'is-active': props.activeSection === item.id }"
            @click.prevent="handleNav(item.id)"
          >
            {{ item.label }}
          </a>
        </nav>

        <div class="lang-switch" role="group" :aria-label="t.nav.langToggleLabel">
          <button
            type="button"
            class="lang-btn"
            :class="{ 'is-active': locale === 'pt' }"
            :aria-pressed="locale === 'pt'"
            @click="setLocale('pt')"
          >
            PT
          </button>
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
            {{ item.label }}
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
  gap: 1.4rem;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 0.2rem;
}

.nav-link {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ink-muted);
  padding: 0.44rem 0.82rem;
  border-radius: var(--radius-pill);
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease;
}

.nav-link:hover {
  color: var(--ink);
  background: rgba(11, 18, 14, 0.035);
}

.nav-link.is-active {
  color: var(--accent-900);
  background: var(--accent-50);
  box-shadow: 0 2px 10px -2px rgba(86, 240, 146, 0.35);
}

.lang-switch {
  display: inline-flex;
  align-items: center;
  padding: 3px;
  background: rgba(11, 18, 14, 0.04);
  border-radius: var(--radius-pill);
}

.lang-btn {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.03em;
  color: var(--ink-muted);
  padding: 0.28rem 0.6rem;
  border-radius: var(--radius-pill);
  transition:
    background-color 0.2s var(--ease-spring),
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.lang-btn:hover {
  color: var(--ink);
}

.lang-btn.is-active {
  background: var(--paper);
  color: var(--ink);
  box-shadow: var(--shadow-xs);
}

.menu-toggle {
  display: none;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.9);
  box-shadow: var(--shadow-xs);
}

.menu-bars {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 17px;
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
  gap: 0.35rem;
  padding-block: 0.9rem 1.35rem;
}

.mobile-link {
  font-size: 1rem;
  font-weight: 500;
  color: var(--ink-secondary);
  padding: 0.78rem 1rem;
  border-radius: var(--radius-sm);
  transition: color 0.2s ease, background-color 0.2s ease;
}

.mobile-link.is-active {
  color: var(--accent-900);
  background: var(--accent-50);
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
    gap: 0.65rem;
  }
}
</style>
