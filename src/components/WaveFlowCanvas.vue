<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

interface FlowParticle {
  x: number // 0..1 normalized
  speed: number
  chaosAmp: number
  chaosFreq: number
  chaosPhase: number
  chaosOffset: number
  streamOffset: number // tiny vertical offset inside the thin centered stream
  radius: number
  tone: number // 0..1 determines dark vs #56F092 vs #14b857
  alpha: number
  px: number
  py: number
}

const containerRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)

let ctx: CanvasRenderingContext2D | null = null
let rafId = 0
let width = 0
let height = 0
let dpr = 1
let isVisible = true
let isTabVisible = true
let reducedMotion = false
let particles: FlowParticle[] = []
let resizeObserver: ResizeObserver | null = null
let intersectionObserver: IntersectionObserver | null = null

const pointer = { x: -1, y: -1, active: false }

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

function createParticles(count: number): FlowParticle[] {
  const list: FlowParticle[] = []
  for (let i = 0; i < count; i++) {
    list.push({
      x: Math.random(),
      speed: 0.0014 + Math.random() * 0.0019,
      chaosAmp: 0.35 + Math.random() * 0.65,
      chaosFreq: 3.0 + Math.random() * 7.5,
      chaosPhase: Math.random() * Math.PI * 2,
      chaosOffset: (Math.random() - 0.5) * 0.82,
      streamOffset: (Math.random() - 0.5) * 18,
      radius: 1.4 + Math.random() * 2.2,
      tone: Math.random(),
      alpha: 0.45 + Math.random() * 0.55,
      px: 0,
      py: 0
    })
  }
  return list
}

function computePosition(p: FlowParticle, timeSec: number): { x: number; y: number; order: number } {
  // Same logic as the pixel version: chaotic wide wave on left -> sharply thin & centered from midpoint onward
  const order = smoothstep(0.32, 0.58, p.x)
  const chaos = 1 - order

  const gentleCenterWave =
    Math.sin(p.x * 8.5 - timeSec * 2.4) * (height * 0.024 * (1 - order * 0.35))

  const turbulentWave =
    Math.sin(p.x * p.chaosFreq * 2.2 + timeSec * 2.6 + p.chaosPhase) * (height * 0.16 * p.chaosAmp) +
    Math.cos(p.x * (p.chaosFreq * 3.9) - timeSec * 3.1 + p.chaosPhase * 1.5) * (height * 0.095 * p.chaosAmp) +
    p.chaosOffset * (height * 0.46)

  // Thin centered band on the right (±9px around vertical center)
  const organizedOffset =
    p.streamOffset * 0.65 +
    Math.sin(p.x * 16 - timeSec * 3.8 + p.chaosPhase) * 3.2

  const x = p.x * width
  let y = height * 0.5 + gentleCenterWave + turbulentWave * chaos + organizedOffset * order

  // Subtle pointer interaction
  if (pointer.active) {
    const dx = x - pointer.x
    const dy = y - pointer.y
    const distSq = dx * dx + dy * dy
    const r = 95
    if (distSq < r * r) {
      const f = 1 - Math.sqrt(distSq) / r
      y += (dy >= 0 ? 1 : -1) * f * f * 16 * (0.35 + chaos * 0.65)
    }
  }

  return { x, y, order }
}

function renderFrame(timeSec: number, stepParticles: boolean) {
  if (!ctx || width === 0 || height === 0) return

  ctx.clearRect(0, 0, width, height)

  // 1. Subtle luminous core filament along the organized centered right half
  const centerGrad = ctx.createLinearGradient(width * 0.35, 0, width, 0)
  centerGrad.addColorStop(0, 'rgba(86, 240, 146, 0)')
  centerGrad.addColorStop(0.28, 'rgba(86, 240, 146, 0.25)')
  centerGrad.addColorStop(0.65, 'rgba(20, 184, 87, 0.42)')
  centerGrad.addColorStop(1, 'rgba(86, 240, 146, 0.22)')

  ctx.save()
  ctx.strokeStyle = centerGrad
  ctx.lineWidth = 2
  ctx.beginPath()
  const segs = 48
  for (let s = 0; s <= segs; s++) {
    const xNorm = 0.35 + (s / segs) * 0.65
    const ord = smoothstep(0.32, 0.58, xNorm)
    const gx = xNorm * width
    const gy =
      height * 0.5 +
      Math.sin(xNorm * 8.5 - timeSec * 2.4) * (height * 0.024 * (1 - ord * 0.35))
    if (s === 0) ctx.moveTo(gx, gy)
    else ctx.lineTo(gx, gy)
  }
  ctx.stroke()
  ctx.restore()

  // 2. Update positions first
  const chaosIndices: number[] = []
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]
    if (stepParticles) {
      const speedBoost = 1 + smoothstep(0.32, 0.62, p.x) * 1.15
      p.x += p.speed * speedBoost
      if (p.x > 1.03) {
        p.x = -0.03
      }
    }
    const pos = computePosition(p, timeSec)
    p.px = pos.x
    p.py = pos.y
    if (p.x < 0.54) {
      chaosIndices.push(i)
    }
  }

  // 3. Lightweight micro-constellation links inside the chaotic left half (bounded local pairs)
  ctx.save()
  ctx.lineWidth = 0.85
  const maxDist = 52
  const maxDistSq = maxDist * maxDist
  const sampleLimit = Math.min(chaosIndices.length, 95)

  for (let a = 0; a < sampleLimit; a++) {
    const pA = particles[chaosIndices[a]]
    for (let b = a + 1; b < Math.min(a + 14, sampleLimit); b++) {
      const pB = particles[chaosIndices[b]]
      const dx = pA.px - pB.px
      const dy = pA.py - pB.py
      const dSq = dx * dx + dy * dy
      if (dSq < maxDistSq) {
        const fade = (1 - Math.sqrt(dSq) / maxDist) * (1 - smoothstep(0.34, 0.54, pA.x))
        ctx.strokeStyle = `rgba(11, 18, 14, ${(fade * 0.16).toFixed(3)})`
        ctx.beginPath()
        ctx.moveTo(pA.px, pA.py)
        ctx.lineTo(pB.px, pB.py)
        ctx.stroke()
      }
    }
  }
  ctx.restore()

  // 4. Draw kinetic particles + sleek velocity streaks on the thin organized right side
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]
    const order = smoothstep(0.32, 0.58, p.x)
    const edgeFade = Math.min(1, p.x * 12) * Math.min(1, (1 - p.x) * 12)
    if (edgeFade <= 0.01) continue

    const x = p.px
    const y = p.py

    // Color transitions from obsidian black (#0b120e) chaos to crisp #56F092 / #14b857 centered flow
    let r = 11
    let g = 18
    let b = 14

    if (order > 0.55) {
      if (p.tone < 0.55) {
        // #56F092
        r = 86
        g = 240
        b = 146
      } else if (p.tone < 0.84) {
        // #14B857
        r = 20
        g = 184
        b = 87
      } else {
        // High-contrast obsidian accent pulse
        r = 11
        g = 18
        b = 14
      }
    } else if (order > 0.18) {
      const mix = (order - 0.18) / 0.37
      const tR = p.tone > 0.35 ? 86 : 11
      const tG = p.tone > 0.35 ? 240 : 18
      const tB = p.tone > 0.35 ? 146 : 14
      r = Math.round(11 + (tR - 11) * mix)
      g = Math.round(18 + (tG - 18) * mix)
      b = Math.round(14 + (tB - 14) * mix)
    } else if (p.tone > 0.86) {
      // Rare #56F092 spark inside the dark chaos
      r = 86
      g = 240
      b = 146
    }

    const alpha = Math.min(1, p.alpha * (0.55 + order * 0.45) * edgeFade)

    // Sleek velocity streak as particles compress into the thin centered stream
    if (order > 0.25) {
      const streakLen = (10 + p.radius * 7.5) * order
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.65).toFixed(3)})`
      ctx.lineWidth = Math.max(1.1, p.radius * (0.72 + order * 0.2))
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(x - streakLen, y)
      ctx.lineTo(x, y)
      ctx.stroke()
    }

    // Crisp anti-aliased particle head
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
    ctx.beginPath()
    ctx.arc(x, y, p.radius * (1 - order * 0.2), 0, Math.PI * 2)
    ctx.fill()

    // Soft halo on bright #56F092 flow particles
    if (order > 0.58 && p.tone < 0.35) {
      ctx.fillStyle = `rgba(86, 240, 146, ${(alpha * 0.22).toFixed(3)})`
      ctx.beginPath()
      ctx.arc(x, y, p.radius * 2.8, 0, Math.PI * 2)
      ctx.fill()
    }
  }
}

function resizeCanvas() {
  const container = containerRef.value
  const canvas = canvasRef.value
  if (!container || !canvas) return

  const rect = container.getBoundingClientRect()
  width = Math.max(1, Math.floor(rect.width))
  height = Math.max(1, Math.floor(rect.height))
  dpr = Math.min(window.devicePixelRatio || 1, 2)

  canvas.width = Math.floor(width * dpr)
  canvas.height = Math.floor(height * dpr)
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`

  ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  const targetCount = width < 560 ? 150 : width < 960 ? 220 : 300
  if (Math.abs(particles.length - targetCount) > 25) {
    particles = createParticles(targetCount)
  }

  if (reducedMotion) {
    renderFrame(2.4, false)
  }
}

function startLoop() {
  if (rafId || reducedMotion || !isVisible || !isTabVisible) return
  const tick = (now: number) => {
    if (!isVisible || !isTabVisible || reducedMotion) {
      rafId = 0
      return
    }
    renderFrame(now * 0.001, true)
    rafId = window.requestAnimationFrame(tick)
  }
  rafId = window.requestAnimationFrame(tick)
}

function stopLoop() {
  if (rafId) {
    window.cancelAnimationFrame(rafId)
    rafId = 0
  }
}

function handlePointerMove(e: PointerEvent) {
  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  pointer.x = e.clientX - rect.left
  pointer.y = e.clientY - rect.top
  pointer.active = true
}

function handlePointerLeave() {
  pointer.active = false
}

function handleVisibilityChange() {
  isTabVisible = document.visibilityState === 'visible'
  if (isTabVisible) startLoop()
  else stopLoop()
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  resizeCanvas()

  if (containerRef.value && 'ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(() => resizeCanvas())
    resizeObserver.observe(containerRef.value)
  }

  if (containerRef.value && 'IntersectionObserver' in window) {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting)
        if (isVisible) startLoop()
        else stopLoop()
      },
      { threshold: 0.02 }
    )
    intersectionObserver.observe(containerRef.value)
  }

  document.addEventListener('visibilitychange', handleVisibilityChange)

  if (reducedMotion) {
    renderFrame(2.4, false)
  } else {
    startLoop()
  }
})

onUnmounted(() => {
  stopLoop()
  resizeObserver?.disconnect()
  intersectionObserver?.disconnect()
  document.removeEventListener('visibilitychange', handleVisibilityChange)
})
</script>

<template>
  <div
    ref="containerRef"
    class="wave-stage"
    aria-hidden="true"
    @pointermove="handlePointerMove"
    @pointerleave="handlePointerLeave"
  >
    <canvas ref="canvasRef" class="wave-canvas"></canvas>
  </div>
</template>

<style scoped>
.wave-stage {
  position: relative;
  width: 100%;
  height: clamp(200px, 24vw, 290px);
  overflow: hidden;
}

.wave-canvas {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
