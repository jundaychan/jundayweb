<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps<{
  isNight: boolean
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)

let ctx: CanvasRenderingContext2D | null = null
let rafId: number | null = null
let io: IntersectionObserver | null = null
let isVisible = true
let width = 0
let height = 0
let dpr = 1
let reducedMotion = false

const pointer = {
  x: -9999,
  y: -9999,
  tx: -9999,
  ty: -9999,
  active: false,
}

interface GridPoint {
  bx: number
  by: number
  col: number
  row: number
  phase: number
}

let points: GridPoint[] = []

function buildGrid() {
  points = []
  const spacing = width < 768 ? 30 : 28
  const cols = Math.ceil(width / spacing) + 2
  const rows = Math.ceil(height / spacing) + 2
  const offsetX = (width - (cols - 1) * spacing) * 0.5
  const offsetY = (height - (rows - 1) * spacing) * 0.5

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      points.push({
        bx: offsetX + c * spacing,
        by: offsetY + r * spacing,
        col: c,
        row: r,
        phase: c * 0.24 + r * 0.31,
      })
    }
  }
}

function resize() {
  const canvas = canvasRef.value
  if (!canvas || !canvas.parentElement) return
  const rect = canvas.parentElement.getBoundingClientRect()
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
  buildGrid()
  drawFrame(performance.now())
}

function drawFrame(now: number) {
  if (!ctx || width === 0 || height === 0) return
  const t = now * 0.0011

  // 平滑鼠标坐标
  pointer.x += (pointer.tx - pointer.x) * 0.14
  pointer.y += (pointer.ty - pointer.y) * 0.14

  ctx.clearRect(0, 0, width, height)

  const night = props.isNight
  const baseRgb = night ? '220, 214, 204' : '44, 40, 35'
  const accentRgb = night ? '224, 114, 92' : '184, 74, 57'
  const influenceRadius = width < 768 ? 110 : 175
  const influenceSq = influenceRadius * influenceRadius

  for (let i = 0; i < points.length; i++) {
    const p = points[i]

    // 三维正弦流体波浪起伏
    const waveA = Math.sin(p.col * 0.23 + t * 1.15) * Math.cos(p.row * 0.2 - t * 0.85)
    const waveB = Math.sin((p.col + p.row) * 0.16 - t * 0.72)
    const elevation = (waveA * 0.65 + waveB * 0.35 + 1) * 0.5 // 0..1

    let x = p.bx + Math.cos(p.phase + t * 0.9) * 3.5
    let y = p.by + (waveA * 9 + waveB * 5)

    // 边缘自然淡出，聚焦中右视觉呼吸感
    const nx = p.bx / width
    const ny = p.by / height
    const edgeFade =
      Math.sin(Math.min(1, Math.max(0, nx)) * Math.PI) *
      Math.sin(Math.min(1, Math.max(0, ny)) * Math.PI)
    const focusBoost = 0.45 + 0.55 * Math.exp(-((nx - 0.68) ** 2 / 0.26 + (ny - 0.44) ** 2 / 0.3))

    let accentMix = 0
    if (pointer.active) {
      const dx = x - pointer.x
      const dy = y - pointer.y
      const distSq = dx * dx + dy * dy
      if (distSq < influenceSq && distSq > 0.01) {
        const dist = Math.sqrt(distSq)
        const force = 1 - dist / influenceRadius
        const ripple = Math.sin(force * Math.PI)
        // 柔和排斥 + 涟漪微浮
        x += (dx / dist) * force * 22
        y += (dy / dist) * force * 22 - ripple * 5
        accentMix = Math.min(1, force * 1.15)
      }
    }

    const radius = 0.95 + elevation * 1.35 + accentMix * 1.3
    const alphaBase = night
      ? (0.08 + elevation * 0.22) * focusBoost * (0.35 + edgeFade * 0.65)
      : (0.06 + elevation * 0.17) * focusBoost * (0.35 + edgeFade * 0.65)

    if (accentMix > 0.08 || (elevation > 0.78 && focusBoost > 0.78)) {
      const a = Math.min(night ? 0.75 : 0.58, alphaBase + accentMix * 0.42 + (elevation > 0.78 ? 0.06 : 0))
      ctx.fillStyle = `rgba(${accentRgb}, ${a.toFixed(3)})`
    } else {
      ctx.fillStyle = `rgba(${baseRgb}, ${alphaBase.toFixed(3)})`
    }

    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()
  }
}

function tick(now: number) {
  if (isVisible && !reducedMotion) {
    drawFrame(now)
  }
  rafId = requestAnimationFrame(tick)
}

function handlePointerMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
    pointer.tx = x
    pointer.ty = y
    pointer.active = true
  } else {
    pointer.active = false
  }
}

function handlePointerLeave() {
  pointer.active = false
}

watch(
  () => props.isNight,
  () => {
    if (reducedMotion) {
      drawFrame(performance.now())
    }
  }
)

onMounted(() => {
  if (typeof window === 'undefined') return
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  resize()

  if ('IntersectionObserver' in window && canvasRef.value) {
    io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.01 }
    )
    io.observe(canvasRef.value)
  }

  window.addEventListener('resize', resize, { passive: true })
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('pointerleave', handlePointerLeave, { passive: true })

  if (!reducedMotion) {
    rafId = requestAnimationFrame(tick)
  }
})

onUnmounted(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
  io?.disconnect()
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', handlePointerMove)
    window.removeEventListener('pointerleave', handlePointerLeave)
  }
})
</script>

<template>
  <canvas ref="canvasRef" class="dot-wave-canvas" aria-hidden="true"></canvas>
</template>

<style scoped>
.dot-wave-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
</style>
