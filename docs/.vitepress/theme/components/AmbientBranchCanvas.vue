<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps<{
  isNight: boolean
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)

interface BranchTask {
  x: number
  y: number
  angle: number
  length: number
  depth: number
}

let ctx: CanvasRenderingContext2D | null = null
let rafId: number | null = null
let pending: BranchTask[] = []
let width = 0
let height = 0
let stepCounter = 0

function polar(x: number, y: number, len: number, rad: number) {
  return {
    x: x + len * Math.cos(rad),
    y: y + len * Math.sin(rad),
  }
}

function seedBranches() {
  if (!ctx) return
  ctx.clearRect(0, 0, width, height)
  pending = []
  stepCounter = 0

  // 仅从左右边缘优雅生长，避开正中内容阅读区
  const seeds: BranchTask[] = [
    { x: 0, y: height * 0.24, angle: 0.18, length: 9, depth: 0 },
    { x: width, y: height * 0.36, angle: Math.PI - 0.22, length: 9, depth: 0 },
    { x: 0, y: height * 0.72, angle: -0.25, length: 8.5, depth: 0 },
    { x: width, y: height * 0.8, angle: Math.PI + 0.16, length: 8.5, depth: 0 },
  ]
  pending.push(...seeds)
}

function setup() {
  const canvas = canvasRef.value
  if (!canvas || !canvas.parentElement) return
  const rect = canvas.parentElement.getBoundingClientRect()
  width = Math.max(1, Math.floor(rect.width))
  height = Math.max(1, Math.floor(rect.height))
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.floor(width * dpr)
  canvas.height = Math.floor(height * dpr)
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  seedBranches()
}

function growStep() {
  if (!ctx || pending.length === 0) return

  // 放慢节拍：像水墨在宣纸边缘缓慢晕染生长
  stepCounter++
  if (stepCounter % 3 !== 0) {
    rafId = requestAnimationFrame(growStep)
    return
  }

  const nextBatch: BranchTask[] = []
  const strokeColor = props.isNight
    ? 'rgba(232, 224, 210, 0.11)'
    : 'rgba(28, 26, 23, 0.095)'

  ctx.strokeStyle = strokeColor
  ctx.lineWidth = 0.85
  ctx.lineCap = 'round'

  const maxDepth = width < 768 ? 16 : 24
  const centerLeft = width * 0.2
  const centerRight = width * 0.8

  // 每次消费当前批次
  const current = pending.splice(0, 14)
  for (const b of current) {
    const end = polar(b.x, b.y, b.length, b.angle)

    // 不侵入中央正文核心阅读走廊
    if (end.x > centerLeft && end.x < centerRight && b.depth > 4) {
      continue
    }
    if (end.x < -30 || end.x > width + 30 || end.y < -30 || end.y > height + 30) {
      continue
    }

    ctx.beginPath()
    ctx.moveTo(b.x, b.y)
    ctx.lineTo(end.x, end.y)
    ctx.stroke()

    if (b.depth >= maxDepth) continue

    const prob = b.depth < 4 ? 0.95 : 0.46
    if (Math.random() < prob) {
      nextBatch.push({
        x: end.x,
        y: end.y,
        angle: b.angle + (Math.random() * 0.28 + 0.06),
        length: b.length * (0.95 + Math.random() * 0.07),
        depth: b.depth + 1,
      })
    }
    if (Math.random() < prob) {
      nextBatch.push({
        x: end.x,
        y: end.y,
        angle: b.angle - (Math.random() * 0.28 + 0.06),
        length: b.length * (0.95 + Math.random() * 0.07),
        depth: b.depth + 1,
      })
    }
  }

  if (pending.length + nextBatch.length < 240) {
    pending.push(...nextBatch)
  }

  if (pending.length > 0) {
    rafId = requestAnimationFrame(growStep)
  } else {
    rafId = null
  }
}

function restart() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  setup()
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) {
    // 静态快速绘制若干步，保持东方美学层次
    for (let i = 0; i < 42 && pending.length > 0; i++) {
      stepCounter = 2
      growStep()
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
    }
    return
  }
  rafId = requestAnimationFrame(growStep)
}

watch(
  () => props.isNight,
  () => {
    restart()
  }
)

let resizeTimer: number | null = null
function handleResize() {
  if (resizeTimer !== null) window.clearTimeout(resizeTimer)
  resizeTimer = window.setTimeout(() => {
    restart()
  }, 280)
}

onMounted(() => {
  if (typeof window === 'undefined') return
  restart()
  window.addEventListener('resize', handleResize, { passive: true })
})

onUnmounted(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
  if (resizeTimer !== null) window.clearTimeout(resizeTimer)
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', handleResize)
  }
})
</script>

<template>
  <canvas ref="canvasRef" class="ambient-branch-canvas" aria-hidden="true"></canvas>
</template>

<style scoped>
.ambient-branch-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
</style>
