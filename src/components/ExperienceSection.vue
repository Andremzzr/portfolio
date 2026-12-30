<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { profile } from '@/data/profile'

const { locale, t } = useI18n()
const currentCv = computed(() => profile.cv[locale.value])

const storylineRef = ref<HTMLElement | null>(null)
const itemRefs = ref<HTMLElement[]>([])
const lineProgress = ref(0)
const activeStates = ref<boolean[]>([false, false, false])

let rafId = 0
let reducedMotion = false

function setItemRef(el: unknown, index: number) {
  if (el instanceof HTMLElement) {
    itemRefs.value[index] = el
  }
}

function measureStoryline() {
  rafId = 0
  const container = storylineRef.value
  if (!container) return

  if (reducedMotion) {
    lineProgress.value = 1
    activeStates.value = t.value.experience.pillars.map(() => true)
    return
  }

  const vh = window.innerHeight
  const rect = container.getBoundingClientRect()
  const triggerLine = vh * 0.78
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24

  // Smooth scroll progress along the vertical storyline track (0..1)
  const rawProgress = atBottom ? 1 : (triggerLine - rect.top) / Math.max(1, rect.height)
  lineProgress.value = Math.max(0, Math.min(1, rawProgress))

  // Open each milestone progressively as it crosses the scroll trigger
  activeStates.value = t.value.experience.pillars.map((_, idx) => {
    if (atBottom) return true
    const el = itemRefs.value[idx]
    if (!el) return false
    const itemRect = el.getBoundingClientRect()
    return itemRect.top <= vh * 0.86
  })
}

function scheduleMeasure() {
  if (rafId) return
  rafId = window.requestAnimationFrame(measureStoryline)
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  measureStoryline()
  window.addEventListener('scroll', scheduleMeasure, { passive: true })
  window.addEventListener('resize', scheduleMeasure, { passive: true })
})

onUnmounted(() => {
  if (rafId) window.cancelAnimationFrame(rafId)
  window.removeEventListener('scroll', scheduleMeasure)
  window.removeEventListener('resize', scheduleMeasure)
})
</script>

<template>
  <section id="experience" class="experience">
    <div class="container">
      <div v-reveal class="experience-header">
        <h2 class="section-title">{{ t.experience.heading }}</h2>
        <p class="synthesis">
          {{ t.experience.synthesis }}
          {{ t.experience.cvPromptPrefix
          }}<a
            :href="currentCv.href"
            :download="currentCv.filename"
            class="cv-inline-link"
          >{{ t.experience.cvLinkLabel }}</a>{{ t.experience.cvPromptSuffix }}
        </p>
      </div>

      <div ref="storylineRef" class="storyline">
        <!-- Vertical track (background + scroll-driven #56F092 fill) -->
        <div class="storyline-rail" aria-hidden="true">
          <span
            class="storyline-progress"
            :style="{ transform: `scaleY(${lineProgress})` }"
          ></span>
        </div>

        <ol class="storyline-list">
          <li
            v-for="(pillar, idx) in t.experience.pillars"
            :key="pillar.company"
            :ref="(el) => setItemRef(el, idx)"
            class="storyline-item"
            :class="{ 'is-open': activeStates[idx] }"
          >
            <span class="storyline-node" aria-hidden="true"></span>

            <div class="storyline-content">
              <div class="item-meta">
                <span class="item-company">{{ pillar.company }}</span>
                <span class="item-period">{{ pillar.period }}</span>
              </div>
              <h3 class="item-title">{{ pillar.title }}</h3>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience {
  position: relative;
  padding-block: clamp(4rem, 7.5vw, 6.5rem);
  scroll-margin-top: 76px;
}

.experience::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--grad-section-glow);
  pointer-events: none;
  z-index: 0;
}

.experience > .container {
  position: relative;
  z-index: 1;
}

.experience-header {
  max-width: 680px;
}

.section-title {
  margin: 0;
  font-size: clamp(1.7rem, 3.4vw, 2.5rem);
  font-weight: 600;
  line-height: 1.14;
  letter-spacing: -0.036em;
  color: var(--ink);
}

.synthesis {
  margin: 1rem 0 0;
  font-size: clamp(0.98rem, 1.3vw, 1.06rem);
  line-height: 1.68;
  color: var(--ink-secondary);
}

.cv-inline-link {
  color: var(--ink);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--accent-400);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
  transition:
    color 0.2s ease,
    text-decoration-color 0.2s ease;
}

.cv-inline-link:hover {
  color: var(--accent-800);
  text-decoration-color: var(--accent-600);
}

/* Vertical animated storyline */
.storyline {
  position: relative;
  margin-top: clamp(2.5rem, 5vw, 3.75rem);
  padding-left: clamp(2rem, 4vw, 3rem);
  max-width: 720px;
}

.storyline-rail {
  position: absolute;
  top: 0.55rem;
  bottom: 0.55rem;
  left: 6px;
  width: 2px;
  background: rgba(11, 18, 14, 0.08);
  border-radius: 999px;
  overflow: hidden;
}

.storyline-progress {
  display: block;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, var(--accent-400) 0%, var(--accent-600) 100%);
  transform-origin: top center;
  will-change: transform;
  transition: transform 0.14s linear;
}

.storyline-list {
  display: flex;
  flex-direction: column;
  gap: clamp(2rem, 4vw, 2.75rem);
  margin: 0;
  padding: 0;
  list-style: none;
}

.storyline-item {
  position: relative;
}

.storyline-node {
  position: absolute;
  left: calc(-1 * clamp(2rem, 4vw, 3rem) + 1px);
  top: 0.45rem;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--paper);
  box-shadow:
    0 0 0 3px rgba(11, 18, 14, 0.12),
    var(--shadow-xs);
  transform: scale(0.75);
  transition:
    background-color 0.4s var(--ease-spring),
    box-shadow 0.45s var(--ease-spring),
    transform 0.45s var(--ease-spring);
}

.storyline-item.is-open .storyline-node {
  background: var(--accent-400);
  transform: scale(1);
  box-shadow:
    0 0 0 4px rgba(86, 240, 146, 0.28),
    0 4px 12px rgba(20, 184, 87, 0.35);
}

.storyline-content {
  opacity: 0;
  transform: translate3d(0, 22px, 0);
  will-change: transform, opacity;
  transition:
    opacity 0.6s var(--ease-spring),
    transform 0.65s var(--ease-spring);
}

.storyline-item.is-open .storyline-content {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

.item-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.4rem;
}

.item-company {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--accent-800);
}

.item-period {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--ink-muted);
  white-space: nowrap;
}

.item-title {
  margin: 0;
  font-size: clamp(1.08rem, 1.9vw, 1.28rem);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.024em;
  color: var(--ink);
}

@media (max-width: 640px) {
  .item-meta {
    flex-direction: column;
    gap: 0.2rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .storyline-progress,
  .storyline-node,
  .storyline-content {
    transition: none;
  }

  .storyline-content {
    opacity: 1;
    transform: none;
  }
}
</style>
