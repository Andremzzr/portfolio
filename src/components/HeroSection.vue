<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from '@/composables/useI18n'
import WaveFlowCanvas from './WaveFlowCanvas.vue'

const { t } = useI18n()
const activeRole = ref<0 | 1>(0)
let roleTimer: number | null = null

function startRoleCycle() {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  roleTimer = window.setInterval(() => {
    activeRole.value = activeRole.value === 0 ? 1 : 0
  }, 3400)
}

onMounted(() => {
  startRoleCycle()
})

onUnmounted(() => {
  if (roleTimer) {
    window.clearInterval(roleTimer)
    roleTimer = null
  }
})
</script>

<template>
  <section id="home" class="hero">
    <div class="container hero-top">
      <p class="hero-kicker">{{ t.hero.rolePrefix }}</p>

      <!--
        SEO-first animated headline:
        Both titles live permanently in the HTML DOM (never v-if, never display:none,
        never JS-only strings). Visually they cross-fade via GPU-composited transform & opacity
        inside a zero-CLS CSS Grid cell, while screen readers read a single clean heading via .sr-only.
      -->
      <h1 class="hero-title">
        <span class="sr-only">{{ t.hero.rolesSrOnly }}</span>
        <span class="role-stage" aria-hidden="true">
          <span
            class="role-line"
            :class="{ 'is-active': activeRole === 0, 'is-inactive': activeRole !== 0 }"
          >
            Full Stack <br />Developer
          </span>
          <span
            class="role-line role-line--ai"
            :class="{ 'is-active': activeRole === 1, 'is-inactive': activeRole !== 1 }"
          >
            Product Developer <br />AI based
          </span>
        </span>
      </h1>

      <p class="hero-subtitle">{{ t.hero.subtitle }}</p>
    </div>

    <!-- Full-width kinetic wave directly on page background + centralized statement -->
    <div id="flow" class="flow-section">
      <div class="wave-band">
        <WaveFlowCanvas />
      </div>

      <div v-reveal class="container statement-wrap">
        <p class="statement-text">
          {{ t.hero.statementPrefix
          }}<span class="statement-highlight">{{ t.hero.statementHighlight }}</span
          >{{ t.hero.statementSuffix }}
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-top: clamp(7.25rem, 12vw, 9.75rem);
  padding-bottom: clamp(3.5rem, 6.5vw, 5.5rem);
}

.hero-top {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.hero-kicker {
  margin: 0 0 1.15rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 400;
  letter-spacing: 0.04em;
  color: var(--ink-muted);
}

.hero-title {
  margin: 0;
  width: 100%;
  font-size: clamp(2.35rem, 6.6vw, 4.9rem);
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.042em;
  color: var(--ink);
}

.role-stage {
  display: grid;
  justify-items: start;
  align-items: center;
  min-height: 2.15em;
}

.role-line {
  grid-area: 1 / 1;
  display: inline-block;
  will-change: transform, opacity;
  transition:
    opacity 0.65s var(--ease-spring),
    transform 0.65s var(--ease-spring),
    filter 0.55s var(--ease-spring);
}

.role-line--ai {
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.role-line.is-active {
  opacity: 1;
  transform: translate3d(0, 0, 0);
  filter: blur(0);
}

.role-line.is-inactive {
  opacity: 0;
  transform: translate3d(0, 16px, 0);
  filter: blur(6px);
  pointer-events: none;
  user-select: none;
}

.hero-subtitle {
  margin: 1.35rem 0 0;
  max-width: 52ch;
  font-size: clamp(0.98rem, 1.4vw, 1.12rem);
  line-height: 1.65;
  color: var(--ink-secondary);
}

/* Full-bleed kinetic wave directly on page background */
.flow-section {
  width: 100%;
  margin-top: clamp(3rem, 6vw, 4.5rem);
  scroll-margin-top: 90px;
}

.wave-band {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.statement-wrap {
  margin-top: clamp(2.5rem, 5vw, 3.75rem);
  text-align: center;
  padding-inline: 0.5rem;
}

.statement-text {
  margin: 0 auto;
  max-width: 28ch;
  font-size: clamp(1.42rem, 3.1vw, 2.25rem);
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.032em;
  color: var(--ink);
}

.statement-highlight {
  color: var(--accent-900);
  background: linear-gradient(
    to top,
    rgba(86, 240, 146, 0.48) 0%,
    rgba(86, 240, 146, 0.48) 32%,
    transparent 32%
  );
  padding-inline: 0.12em;
  border-radius: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .role-line {
    transition: none;
  }
}
</style>
