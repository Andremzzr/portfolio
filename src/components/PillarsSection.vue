<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { onLenisScroll } from '@/composables/useLenis'

const { t } = useI18n()

const runwayRef = ref<HTMLElement | null>(null)
const progress = ref<[number, number, number]>([0, 0, 0])

const pillarHeights = [88, 124, 160]
let unsubscribeLenis: (() => void) | null = null
let reducedMotion = false

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v))
}

function easeOutCubic(v: number): number {
  return 1 - Math.pow(1 - v, 3)
}

function updateFromScroll() {
  const runway = runwayRef.value
  if (!runway) return

  if (reducedMotion) {
    progress.value = [1, 1, 1]
    return
  }

  const rect = runway.getBoundingClientRect()
  const scrollableDistance = Math.max(1, runway.offsetHeight - window.innerHeight)
  // Pinned progress: 0 when section pins at top of viewport -> 1 right before unpinning to scroll down
  const pinnedProgress = clamp01(-rect.top / scrollableDistance)

  // Sequential reveal while pinned: Pillar 1 -> Pillar 2 -> Pillar 3, then page resumes scrolling
  const p0 = easeOutCubic(clamp01((pinnedProgress - 0.02) / 0.28))
  const p1 = easeOutCubic(clamp01((pinnedProgress - 0.34) / 0.28))
  const p2 = easeOutCubic(clamp01((pinnedProgress - 0.66) / 0.28))

  progress.value = [p0, p1, p2]
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  updateFromScroll()
  unsubscribeLenis = onLenisScroll(() => {
    updateFromScroll()
  })
  window.addEventListener('resize', updateFromScroll, { passive: true })
})

onUnmounted(() => {
  unsubscribeLenis?.()
  window.removeEventListener('resize', updateFromScroll)
})
</script>

<template>
  <section id="pillars" ref="runwayRef" class="pillars-runway">
    <div class="pillars-sticky">
      <div class="container pillars-inner">
        <div class="pillars-header">
          <h2 class="section-title">{{ t.pillars.heading }}</h2>
        </div>

        <div class="pillars-grid">
          <article
            v-for="(item, idx) in t.pillars.items"
            :key="item.id"
            class="pillar-col"
            :style="{ '--pillar-h': `${pillarHeights[idx]}px` }"
          >
            <!-- Pure CSS 3D Isometric Rising Pillar -->
            <div class="monolith-stage" aria-hidden="true">
              <div
                class="monolith-shadow"
                :style="{
                  opacity: progress[idx],
                  transform: `scale(${0.45 + progress[idx] * 0.55})`
                }"
              ></div>

              <div class="monolith-viewport">
                <div
                  class="monolith-lift"
                  :style="{
                    opacity: Math.min(1, progress[idx] * 1.4),
                    transform: `translate3d(0, ${(1 - progress[idx]) * (pillarHeights[idx] + 64)}px, 0)`
                  }"
                >
                  <div class="monolith-hover">
                    <div class="monolith-3d">
                      <div class="face face--top"></div>
                      <div class="face face--front"></div>
                      <div class="face face--right"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              class="pillar-copy"
              :style="{
                opacity: progress[idx],
                transform: `translate3d(0, ${(1 - progress[idx]) * 24}px, 0)`
              }"
            >
              <h3 class="pillar-title">{{ item.title }}</h3>
              <p class="pillar-desc">{{ item.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/*
  Scroll-pinned runway driven by Lenis:
  While the user scrolls through the 300vh runway, .pillars-sticky stays pinned in place
  so the page stops moving downward until all 3 pillars and their texts rise sequentially.
*/
.pillars-runway {
  position: relative;
  height: 300vh;
}

.pillars-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100svh;
  display: flex;
  align-items: center;
  padding-top: 72px;
  padding-bottom: 2rem;
}

.pillars-inner {
  width: 100%;
}

.pillars-header {
  max-width: 660px;
}

.section-title {
  margin: 0;
  font-size: clamp(1.65rem, 3.4vw, 2.5rem);
  font-weight: 600;
  line-height: 1.14;
  letter-spacing: -0.036em;
  color: var(--ink);
}

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(2rem, 4vw, 3rem);
  margin-top: clamp(2rem, 4.5vw, 3.25rem);
  align-items: start;
}

.pillar-col {
  --cube-w: 64px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

/* 3D isometric monolith stage (borderless, directly on page background) */
.monolith-stage {
  position: relative;
  width: 100%;
  height: 224px;
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  padding-left: 0.75rem;
}

.monolith-shadow {
  position: absolute;
  left: 1rem;
  bottom: 10px;
  width: 112px;
  height: 30px;
  border-radius: 50%;
  background: radial-gradient(
    ellipse at center,
    rgba(11, 18, 14, 0.16) 0%,
    rgba(86, 240, 146, 0.16) 50%,
    rgba(255, 255, 255, 0) 76%
  );
  will-change: transform, opacity;
}

.monolith-viewport {
  position: relative;
  width: 152px;
  height: 220px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-top: 34px;
  padding-bottom: 24px;
  overflow: hidden;
  perspective: 840px;
}

.monolith-lift {
  transform-style: preserve-3d;
  will-change: transform, opacity;
}

.monolith-hover {
  transform-style: preserve-3d;
  transition: transform 0.45s var(--ease-spring);
}

.pillar-col:hover .monolith-hover {
  transform: translate3d(0, -8px, 0);
}

.monolith-3d {
  position: relative;
  width: var(--cube-w);
  height: var(--pillar-h);
  transform-style: preserve-3d;
  transform: rotateX(-24deg) rotateY(-36deg);
  transition: transform 0.5s var(--ease-spring);
}

.pillar-col:hover .monolith-3d {
  transform: rotateX(-21deg) rotateY(-28deg);
}

.face {
  position: absolute;
  left: 0;
  top: 0;
}

.face--top {
  width: var(--cube-w);
  height: var(--cube-w);
  background: linear-gradient(135deg, #98fac0 0%, #56f092 55%, #23cf69 100%);
  transform: rotateX(90deg) translateZ(calc(var(--cube-w) / 2));
  box-shadow: inset 0 0 14px rgba(255, 255, 255, 0.42);
}

.face--front {
  width: var(--cube-w);
  height: var(--pillar-h);
  background: linear-gradient(180deg, #dff7e8 0%, #ecf3ef 60%, #f7faf8 100%);
  transform: translateZ(calc(var(--cube-w) / 2));
}

.face--right {
  width: var(--cube-w);
  height: var(--pillar-h);
  background: linear-gradient(180deg, #111c16 0%, #1e3026 58%, #3c5346 100%);
  transform: rotateY(90deg) translateZ(calc(var(--cube-w) / 2));
}

.pillar-copy {
  margin-top: 1.1rem;
  will-change: transform, opacity;
}

.pillar-title {
  margin: 0;
  font-size: clamp(1.05rem, 1.7vw, 1.24rem);
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.024em;
  color: var(--ink);
}

.pillar-desc {
  margin: 0.5rem 0 0;
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--ink-secondary);
  max-width: 32ch;
}

/* Compact row pairing on mobile so all 3 pillars + texts fit comfortably inside the 100svh sticky pin */
@media (max-width: 860px) {
  .pillars-runway {
    height: 260vh;
  }

  .pillars-grid {
    grid-template-columns: 1fr;
    gap: 1.15rem;
    margin-top: 1.5rem;
  }

  .pillar-col {
    --cube-w: 36px;
    flex-direction: row;
    align-items: center;
    gap: 1rem;
  }

  .monolith-stage {
    width: 84px;
    min-width: 84px;
    height: 102px;
    padding-left: 0;
    justify-content: center;
  }

  .monolith-viewport {
    width: 84px;
    height: 102px;
    padding-top: 18px;
    padding-bottom: 14px;
  }

  .monolith-3d {
    height: calc(var(--pillar-h) * 0.44);
  }

  .face--front,
  .face--right {
    height: calc(var(--pillar-h) * 0.44);
  }

  .monolith-shadow {
    left: 50%;
    margin-left: -32px;
    bottom: 6px;
    width: 64px;
    height: 18px;
  }

  .pillar-copy {
    margin-top: 0;
  }

  .pillar-desc {
    font-size: 0.84rem;
    line-height: 1.45;
    max-width: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pillars-runway {
    height: auto;
  }

  .pillars-sticky {
    position: static;
    height: auto;
    padding-block: clamp(3.5rem, 7vw, 6rem);
  }

  .monolith-hover,
  .monolith-3d {
    transition: none;
  }
}
</style>
