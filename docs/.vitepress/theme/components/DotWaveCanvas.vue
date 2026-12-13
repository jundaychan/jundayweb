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
  nx: 0, // -1..1 归一化鼠标位置
  ny: 0,
  tnx: 0,
  tny: 0,
  px: -9999, // 画布像素坐标
  py: -9999,
  tpx: -9999,
  tpy: -9999,
  active: false,
}

interface PulseWave {
  x: number
  y: number
  born: number
}

const pulses: PulseWave[] = []

interface ProjectedNode {
  sx: number
  sy: number
  depth: number
  energy: number
  hot: number
}

interface OrbitParticle {
  u: number
  v: number
  speedU: number
  speedV: number
  size: number
  isAccent: boolean
}

const particles: OrbitParticle[] = []
for (let i = 0; i < 42; i++) {
  particles.push({
    u: (i * 0.6180339) % 1,
    v: ((i * 0.3712) + 0.13) % 1,
    speedU: (i % 2 === 0 ? 1 : -1) * (0.045 + (i % 5) * 0.014),
    speedV: (i % 3 === 0 ? 1 : -1) * (0.028 + (i % 4) * 0.011),
    size: 1.8 + (i % 3) * 0.95,
    isAccent: i % 3 !== 0,
  })
}

let cols = 24
let rows = 24
let gridCache: ProjectedNode[] = []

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

  // 移动端轻量网格，桌面端高密度 3D 神经网络曲面雕塑
  cols = width < 768 ? 16 : 25
  rows = width < 768 ? 15 : 23
  gridCache = new Array(cols * rows)
  drawFrame(performance.now())
}

/**
 * 3D 参数化神经网络波形环面/地形雕塑投影
 */
function sampleSurface3D(
  u: number, // -1..1
  v: number, // -1..1
  t: number,
  rotY: number,
  rotX: number,
  scale: number,
  cx: number,
  cy: number
) {
  // 扭曲的拓扑曲面 + 双频神经波峰
  const r = Math.sqrt(u * u + v * v)
  const theta = Math.atan2(v, u)

  // 雕塑基础曲面形态：鞍面 + 径向涟漪 + 螺旋隆起
  const ridgeA = Math.sin(u * 3.1 + t * 0.95) * Math.cos(v * 2.7 - t * 0.72) * 0.32
  const ridgeB = Math.sin(r * 4.6 - t * 1.45 + theta * 2.0) * 0.19 * Math.exp(-r * 0.35)
  const bowl = (u * u - v * v) * 0.18 + Math.cos(r * 2.2) * 0.22

  // 空间坐标（带轻微流体呼吸缩放）
  const x0 = u * 1.18
  const y0 = v * 0.94
  const z0 = ridgeA + ridgeB + bowl

  // 绕 Y 轴旋转（含基础缓转 + 鼠标视角倾转）
  const cosY = Math.cos(rotY)
  const sinY = Math.sin(rotY)
  const x1 = x0 * cosY - z0 * sinY
  const z1 = x0 * sinY + z0 * cosY

  // 绕 X 轴俯仰旋转
  const cosX = Math.cos(rotX)
  const sinX = Math.sin(rotX)
  const y2 = y0 * cosX - z1 * sinX
  const z2 = y0 * sinX + z1 * cosX

  // 透视投影
  const fov = 3.15
  const persp = fov / (fov + z2 + 1.45)
  const sx = cx + x1 * scale * persp
  const sy = cy + y2 * scale * persp

  // 归一化能量（0..1），波峰和中心靠前区域能量更高
  const energy = Math.min(1, Math.max(0, (z0 + 0.55) / 1.15))

  return { sx, sy, depth: persp, energy }
}

function drawFrame(now: number) {
  if (!ctx || width === 0 || height === 0) return
  const t = now * 0.001

  // 丝滑阻尼插值鼠标倾转与引力点
  pointer.nx += (pointer.tnx - pointer.nx) * 0.09
  pointer.ny += (pointer.tny - pointer.ny) * 0.09
  pointer.px += (pointer.tpx - pointer.px) * 0.14
  pointer.py += (pointer.tpy - pointer.py) * 0.14

  ctx.clearRect(0, 0, width, height)

  const night = props.isNight
  const isMobile = width < 768

  // 3D 雕塑视觉锚点：桌面端居右偏中，与左侧巨型排版形成黄金张力；移动端居偏中下
  const cx = isMobile ? width * 0.56 : width * 0.69
  const cy = isMobile ? height * 0.52 : height * 0.49
  const scale = isMobile ? Math.min(width, height) * 0.52 : Math.min(width * 0.36, height * 0.58)

  // 背景氛围光晕（为 3D 赤陶拓扑雕塑提供立体纵深）
  const glowGrad = ctx.createRadialGradient(cx, cy, scale * 0.06, cx, cy, scale * 1.12)
  if (night) {
    glowGrad.addColorStop(0, 'rgba(224, 93, 66, 0.24)')
    glowGrad.addColorStop(0.42, 'rgba(184, 74, 57, 0.08)')
    glowGrad.addColorStop(1, 'rgba(14, 15, 17, 0)')
  } else {
    glowGrad.addColorStop(0, 'rgba(206, 78, 54, 0.2)')
    glowGrad.addColorStop(0.45, 'rgba(184, 74, 57, 0.065)')
    glowGrad.addColorStop(1, 'rgba(247, 244, 236, 0)')
  }
  ctx.fillStyle = glowGrad
  ctx.fillRect(0, 0, width, height)

  // 视角倾转角：持续缓慢漂移 + 鼠标强烈交互倾转
  const rotY = Math.sin(t * 0.34) * 0.38 - 0.32 + pointer.nx * 0.55
  const rotX = 0.68 + Math.cos(t * 0.27) * 0.12 - pointer.ny * 0.42

  // 清理过期脉冲波
  for (let i = pulses.length - 1; i >= 0; i--) {
    if (now - pulses[i].born > 1200) {
      pulses.splice(i, 1)
    }
  }

  const gravityRadius = isMobile ? 120 : 220
  const gravityRadiusSq = gravityRadius * gravityRadius

  // 1. 投影所有 3D 拓扑节点并叠加鼠标引力吸附与赤陶脉冲
  for (let r = 0; r < rows; r++) {
    const v = (r / (rows - 1)) * 2 - 1
    for (let c = 0; c < cols; c++) {
      const u = (c / (cols - 1)) * 2 - 1
      const p = sampleSurface3D(u, v, t, rotY, rotX, scale, cx, cy)
      let sx = p.sx
      let sy = p.sy
      let hot = 0

      // 鼠标局部引力吸附 + 能量点燃
      if (pointer.active) {
        const dx = pointer.px - sx
        const dy = pointer.py - sy
        const dSq = dx * dx + dy * dy
        if (dSq < gravityRadiusSq && dSq > 1) {
          const d = Math.sqrt(dSq)
          const f = 1 - d / gravityRadius
          const pull = Math.sin(f * Math.PI * 0.5) * 26
          sx += (dx / d) * pull
          sy += (dy / d) * pull
          hot = Math.max(hot, Math.min(1, f * 1.35))
        }
      }

      // 脉冲波能量激发
      for (let k = 0; k < pulses.length; k++) {
        const pw = pulses[k]
        const age = (now - pw.born) / 1000
        const waveR = age * 360
        const dist = Math.hypot(sx - pw.x, sy - pw.y)
        const band = Math.abs(dist - waveR)
        if (band < 58) {
          const boost = (1 - band / 58) * Math.max(0, 1 - age * 0.85)
          hot = Math.max(hot, boost)
        }
      }

      gridCache[r * cols + c] = {
        sx,
        sy,
        depth: p.depth,
        energy: p.energy,
        hot,
      }
    }
  }

  const inkRgb = night ? '244, 240, 232' : '22, 20, 18'
  const accentRgb = night ? '240, 102, 74' : '196, 69, 48'

  // 2. 绘制 3D 拓扑经纬连线（横向 + 纵向 + 能量高亮斜连线）
  ctx.lineCap = 'round'
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c
      const a = gridCache[idx]
      const depthNorm = Math.min(1, Math.max(0, (a.depth - 0.45) / 0.55))

      // 横向连接
      if (c < cols - 1) {
        const b = gridCache[idx + 1]
        const hotness = Math.max(a.hot, b.hot)
        const avgEnergy = (a.energy + b.energy) * 0.5
        const isAccentLine = hotness > 0.14 || avgEnergy > 0.67
        const alpha = isAccentLine
          ? Math.min(0.88, (0.2 + avgEnergy * 0.34 + hotness * 0.52) * (0.45 + depthNorm * 0.65))
          : (night ? 0.1 : 0.12) + depthNorm * (night ? 0.24 : 0.28)

        ctx.strokeStyle = isAccentLine
          ? `rgba(${accentRgb}, ${alpha.toFixed(3)})`
          : `rgba(${inkRgb}, ${alpha.toFixed(3)})`
        ctx.lineWidth = isAccentLine ? 0.85 + hotness * 1.15 : 0.65 + depthNorm * 0.45
        ctx.beginPath()
        ctx.moveTo(a.sx, a.sy)
        ctx.lineTo(b.sx, b.sy)
        ctx.stroke()
      }

      // 纵向连接
      if (r < rows - 1) {
        const b = gridCache[idx + cols]
        const hotness = Math.max(a.hot, b.hot)
        const avgEnergy = (a.energy + b.energy) * 0.5
        const isAccentLine = hotness > 0.16 || avgEnergy > 0.72
        const alpha = isAccentLine
          ? Math.min(0.84, (0.18 + avgEnergy * 0.3 + hotness * 0.48) * (0.45 + depthNorm * 0.65))
          : (night ? 0.08 : 0.1) + depthNorm * (night ? 0.2 : 0.24)

        ctx.strokeStyle = isAccentLine
          ? `rgba(${accentRgb}, ${alpha.toFixed(3)})`
          : `rgba(${inkRgb}, ${alpha.toFixed(3)})`
        ctx.lineWidth = isAccentLine ? 0.8 + hotness * 1.05 : 0.6 + depthNorm * 0.4
        ctx.beginPath()
        ctx.moveTo(a.sx, a.sy)
        ctx.lineTo(b.sx, b.sy)
        ctx.stroke()
      }
    }
  }

  // 3. 绘制 3D 神经能量节点与赤陶辉光点
  for (let i = 0; i < gridCache.length; i++) {
    const n = gridCache[i]
    const depthNorm = Math.min(1, Math.max(0, (n.depth - 0.45) / 0.55))
    const isPeak = n.energy > 0.68 || n.hot > 0.18
    const radius = (0.95 + depthNorm * 1.45) + (isPeak ? 1.1 : 0) + n.hot * 2.1

    if (isPeak) {
      const alpha = Math.min(0.95, 0.42 + n.energy * 0.36 + n.hot * 0.45)
      if (n.hot > 0.35 || n.energy > 0.82) {
        // 赤陶能量外环辉光
        ctx.fillStyle = `rgba(${accentRgb}, ${(alpha * 0.24).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(n.sx, n.sy, radius * 2.6, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`
    } else {
      const alpha = (night ? 0.16 : 0.2) + depthNorm * (night ? 0.42 : 0.46)
      ctx.fillStyle = `rgba(${inkRgb}, ${alpha.toFixed(3)})`
    }

    ctx.beginPath()
    ctx.arc(n.sx, n.sy, radius, 0, Math.PI * 2)
    ctx.fill()
  }

  // 4. 绘制沿 3D 拓扑流场游走的发光数据微粒
  for (let i = 0; i < particles.length; i++) {
    const pt = particles[i]
    const uNorm = ((pt.u + t * pt.speedU) % 1 + 1) % 1
    const vNorm = ((pt.v + t * pt.speedV) % 1 + 1) % 1
    const u = uNorm * 2 - 1
    const v = vNorm * 2 - 1
    const proj = sampleSurface3D(u, v, t, rotY, rotX, scale, cx, cy)
    const r = pt.size * (0.65 + proj.depth * 0.55)

    if (pt.isAccent) {
      ctx.fillStyle = `rgba(${accentRgb}, 0.24)`
      ctx.beginPath()
      ctx.arc(proj.sx, proj.sy, r * 2.8, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = night ? 'rgba(255, 168, 140, 0.94)' : 'rgba(196, 69, 48, 0.92)'
    } else {
      ctx.fillStyle = night ? 'rgba(247, 244, 236, 0.85)' : 'rgba(23, 22, 20, 0.78)'
    }

    ctx.beginPath()
    ctx.arc(proj.sx, proj.sy, r, 0, Math.PI * 2)
    ctx.fill()
  }

  // 5. 绘制赤陶脉冲波扩散细环
  for (let k = 0; k < pulses.length; k++) {
    const pw = pulses[k]
    const age = (now - pw.born) / 1000
    const waveR = age * 360
    const alpha = Math.max(0, (1 - age / 1.15) * 0.42)
    ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`
    ctx.lineWidth = 1.4
    ctx.beginPath()
    ctx.arc(pw.x, pw.y, waveR, 0, Math.PI * 2)
    ctx.stroke()
  }
}

function tick(now: number) {
  if (isVisible && !reducedMotion) {
    drawFrame(now)
  }
  rafId = requestAnimationFrame(tick)
}

let lastPulseTime = 0

function handlePointerMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
    pointer.tpx = x
    pointer.tpy = y
    pointer.tnx = (x / rect.width) * 2 - 1
    pointer.tny = (y / rect.height) * 2 - 1
    pointer.active = true
  } else {
    pointer.active = false
    pointer.tnx = 0
    pointer.tny = 0
  }
}

function handlePointerDown(e: PointerEvent) {
  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const now = performance.now()
  if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height && now - lastPulseTime > 260) {
    lastPulseTime = now
    pulses.push({ x, y, born: now })
  }
}

function handlePointerLeave() {
  pointer.active = false
  pointer.tnx = 0
  pointer.tny = 0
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
  window.addEventListener('pointerdown', handlePointerDown, { passive: true })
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
    window.removeEventListener('pointerdown', handlePointerDown)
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
