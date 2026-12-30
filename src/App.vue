<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import PillarsSection from '@/components/PillarsSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import { useLenis } from '@/composables/useLenis'

const { isScrolled, scrollTo } = useLenis()
const activeSection = ref('home')

let updateActiveSection: (() => void) | null = null

onMounted(() => {
  const sectionIds = ['home', 'flow', 'pillars', 'experience', 'contact']

  updateActiveSection = () => {
    const scrollPos = window.scrollY
    if (scrollPos < 180) {
      activeSection.value = 'home'
      return
    }
    const atBottom =
      window.innerHeight + scrollPos >= document.documentElement.scrollHeight - 40
    if (atBottom) {
      activeSection.value = 'contact'
      return
    }
    const offset = window.innerHeight * 0.35
    let current = 'home'
    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (!el) continue
      const top = el.getBoundingClientRect().top + scrollPos
      if (scrollPos + offset >= top) {
        current = id
      }
    }
    activeSection.value = current
  }

  updateActiveSection()
  window.addEventListener('scroll', updateActiveSection, { passive: true })
})

onUnmounted(() => {
  if (updateActiveSection) {
    window.removeEventListener('scroll', updateActiveSection)
    updateActiveSection = null
  }
})

function handleNavigate(target: string) {
  const offset = target === '#home' || target === '#pillars' ? 0 : -74
  scrollTo(target, offset)
}
</script>

<template>
  <div class="page-shell">
    <AppHeader
      :is-scrolled="isScrolled"
      :active-section="activeSection"
      @navigate="handleNavigate"
    />
    <main>
      <HeroSection />
      <PillarsSection />
      <ExperienceSection />
    </main>
    <ContactSection />
  </div>
</template>
