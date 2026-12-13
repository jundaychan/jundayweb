<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { physicsPills, type PhysicsPillItem } from '../../data/brandHome'

interface PillBody {
  item: PhysicsPillItem
  x: number
  y: number
  vx: number
  vy: number
  angle: number
  omega: number
  w: number
  h: number
  r: number
  halfSpan: number
  invMass: number
  invInertia: number
  active: boolean
  spawnDelay: number
}

const stageRef = ref<HTMLElement | null>(null)
const pillRefs = ref<HTMLElement[]>([])

const zeroGravity = ref(false)
const draggedIndex = ref<number | null>(null)
const hasStarted = ref(false)
const interactionCount = ref(0)
const reducedMotion = ref(false)

const bodies: PillBody[] = []
const bodyTransforms = ref<string[]>(physicsPills.map(() => 'translate3d(-999px, -999px, 0)'))
const bodyOpacities = ref<number[]>(physicsPills.map(() => 0))

let stageW = 900
let stageH = 420
let rafId: number | null = null
let io: IntersectionObserver | null = null
let isVisible = false
let lastFrameTime = 0
let startTimestamp = 0

// 拖拽状态与速度采样（用于甩飞投掷）
const dragState = {
  pointerId: -1,
  offsetX: 0,
  offsetY: 0,
  lastX: 0,
  lastY: 0,
  vx: 0,
  vy: 0,
  lastTime: 0,
}

function measurePillsAndInit(dropFresh = true) {
  const stage = stageRef.value
  if (!stage) return
  const rect = stage.getBoundingClientRect()
  stageW = Math.max(280, Math.floor(rect.width))
  stageH = Math.max(300, Math.floor(rect.height))

  const isCompact = stageW < 640
  const prevLen = bodies.length

  physicsPills.forEach((item, idx) => {
    const el = pillRefs.value[idx]
    const measuredW = el ? el.offsetWidth : isCompact ? 116 : 156
    const measuredH = el ? el.offsetHeight : isCompact ? 40 : 52
    const w = Math.max(76, measuredW)
    const h = Math.max(36, measuredH)
    const r = h * 0.5
    const halfSpan = Math.max(0, w * 0.5 - r)
    const mass = Math.max(0.8, (w * h) / 6800)
    const inertia = (mass * (w * w + h * h)) / 12

    if (!dropFresh && prevLen === physicsPills.length) {
      const b = bodies[idx]
      b.w = w
      b.h = h
      b.r = r
      b.halfSpan = halfSpan
      b.invMass = 1 / mass
      b.invInertia = 1 / inertia
      b.x = Math.min(stageW - w * 0.5 - 6, Math.max(w * 0.5 + 6, b.x))
      b.y = Math.min(stageH - h * 0.5 - 6, Math.max(h * 0.5 + 6, b.y))
      return
    }

    // 错落排布在顶部上方，准备逐个坠落堆叠
    const cols = isCompact ? 3 : 5
    const col = idx % cols
    const row = Math.floor(idx / cols)
    const slotW = (stageW - 60) / cols
    const jitterX = (((idx * 73) % 29) - 14) * (isCompact ? 0.9 : 1.6)
    const spawnX = Math.min(stageW - w * 0.5 - 12, Math.max(w * 0.5 + 12, 30 + slotW * (col + 0.5) + jitterX))
    const spawnY = reducedMotion.value
      ? stageH - 52 - row * (h + 12)
      : -40 - row * 68 - (idx % 3) * 26

    bodies[idx] = {
      item,
      x: spawnX,
      y: Math.max(r + 8, spawnY),
      vx: (((idx * 37) % 21) - 10) * 8,
      vy: reducedMotion.value ? 0 : 40 + (idx % 4) * 35,
      angle: (((idx * 53) % 25) - 12) * 0.025,
      omega: (((idx * 19) % 11) - 5) * 0.12,
      w,
      h,
      r,
      halfSpan,
      invMass: 1 / mass,
      invInertia: 1 / inertia,
      active: reducedMotion.value,
      spawnDelay: idx * 58,
    }
    if (!reducedMotion.value) {
      bodies[idx].y = -48 - (idx % 4) * 32
    }
  })

  if (reducedMotion.value) {
    // 静态优雅堆叠布局
    let cursorX = 24
    let cursorY = stageH - 36
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i]
      if (cursorX + b.w + 14 > stageW - 18) {
        cursorX = 24 + (i % 2) * 14
        cursorY -= b.h + 14
      }
      b.x = cursorX + b.w * 0.5
      b.y = Math.max(b.r + 12, cursorY)
      b.angle = ((i % 5) - 2) * 0.04
      b.active = true
      cursorX += b.w + 12
    }
    syncTransforms()
  }
}

function getCapsuleCircles(b: PillBody): { x: number; y: number }[] {
  const cos = Math.cos(b.angle)
  const sin = Math.sin(b.angle)
  if (b.halfSpan < 4) {
    return [{ x: b.x, y: b.y }]
  }
  // 3 球胶囊体（左端点、中点、右端点）解析碰撞，完全杜绝穿模与卡死
  return [
    { x: b.x - cos * b.halfSpan, y: b.y - sin * b.halfSpan },
    { x: b.x, y: b.y },
    { x: b.x + cos * b.halfSpan, y: b.y + sin * b.halfSpan },
  ]
}

function resolveWalls(b: PillBody) {
  const restitution = zeroGravity.value ? 0.86 : 0.42
  const pad = 8
  const pts = getCapsuleCircles(b)

  for (let k = 0; k < pts.length; k++) {
    const p = pts[k]
    const rx = p.x - b.x
    const ry = p.y - b.y

    // 左墙
    if (p.x - b.r < pad) {
      const pen = pad - (p.x - b.r)
      b.x += pen
      if (b.vx < 0) {
        b.vx = -b.vx * restitution
        b.omega += (ry * b.vx) * 0.00025
      }
    }
    // 右墙
    if (p.x + b.r > stageW - pad) {
      const pen = p.x + b.r - (stageW - pad)
      b.x -= pen
      if (b.vx > 0) {
        b.vx = -b.vx * restitution
        b.omega -= (ry * b.vx) * 0.00025
      }
    }
    // 地板
    if (p.y + b.r > stageH - pad) {
      const pen = p.y + b.r - (stageH - pad)
      b.y -= pen
      if (b.vy > 0) {
        b.vy = -b.vy * restitution
        // 落地切向摩擦与力矩回正
        b.vx *= zeroGravity.value ? 0.99 : 0.86
        b.omega += (rx * b.vy) * 0.00045
      }
      // 静止贴地微调防抖
      if (!zeroGravity.value && Math.abs(b.vy) < 18) {
        b.vy = 0
        b.vx *= 0.92
        b.omega *= 0.84
      }
    }
    // 顶部（仅在进入舞台后或失重模式下封顶，避免新掉落胶囊被卡在外面）
    if ((zeroGravity.value || b.y > b.r + pad + 12) && p.y - b.r < pad) {
      const pen = pad - (p.y - b.r)
      b.y += pen
      if (b.vy < 0) {
        b.vy = -b.vy * restitution
        b.omega -= (rx * b.vy) * 0.0003
      }
    }
  }
}

function resolvePair(a: PillBody, b: PillBody, aDragged: boolean, bDragged: boolean) {
  // 粗筛包围圆
  const maxReach = a.halfSpan + a.r + b.halfSpan + b.r
  const dx0 = b.x - a.x
  const dy0 = b.y - a.y
  if (dx0 * dx0 + dy0 * dy0 > maxReach * maxReach) return

  const ptsA = getCapsuleCircles(a)
  const ptsB = getCapsuleCircles(b)
  const minDist = a.r + b.r
  const minDistSq = minDist * minDist
  const restitution = zeroGravity.value ? 0.82 : 0.36

  for (let i = 0; i < ptsA.length; i++) {
    const pa = ptsA[i]
    for (let j = 0; j < ptsB.length; j++) {
      const pb = ptsB[j]
      let dx = pb.x - pa.x
      let dy = pb.y - pa.y
      let distSq = dx * dx + dy * dy

      if (distSq >= minDistSq) continue
      if (distSq < 0.0001) {
        dx = 0.5
        dy = -0.5
        distSq = 0.5
      }

      const dist = Math.sqrt(distSq)
      const nx = dx / dist
      const ny = dy / dist
      const overlap = minDist - dist

      const invA = aDragged ? 0 : a.invMass
      const invB = bDragged ? 0 : b.invMass
      const invSum = invA + invB
      if (invSum <= 0) continue

      // 位置分离松弛（防穿模核心）
      const corr = (overlap * 0.72) / invSum
      if (!aDragged) {
        a.x -= nx * corr * invA
        a.y -= ny * corr * invA
      }
      if (!bDragged) {
        b.x += nx * corr * invB
        b.y += ny * corr * invB
      }

      // 接触点相对速度与冲量计算（含旋转力臂）
      const rAx = pa.x - a.x
      const rAy = pa.y - a.y
      const rBx = pb.x - b.x
      const rBy = pb.y - b.y

      const vAx = a.vx - a.omega * rAy
      const vAy = a.vy + a.omega * rAx
      const vBx = b.vx - b.omega * rBy
      const vBy = b.vy + b.omega * rBx

      const rvx = vBx - vAx
      const rvy = vBy - vAy
      const velAlongNormal = rvx * nx + rvy * ny
      if (velAlongNormal > 0) continue

      const rACrossN = rAx * ny - rAy * nx
      const rBCrossN = rBx * ny - rBy * nx
      const invRotA = aDragged ? 0 : a.invInertia
      const invRotB = bDragged ? 0 : b.invInertia
      const denom = invSum + rACrossN * rACrossN * invRotA + rBCrossN * rBCrossN * invRotB

      const jImpulse = (-(1 + restitution) * velAlongNormal) / Math.max(0.0001, denom)
      const ix = jImpulse * nx
      const iy = jImpulse * ny

      if (!aDragged) {
        a.vx -= ix * invA
        a.vy -= iy * invA
        a.omega -= rACrossN * jImpulse * invRotA * 0.45
      }
      if (!bDragged) {
        b.vx += ix * invB
        b.vy += iy * invB
        b.omega += rBCrossN * jImpulse * invRotB * 0.45
      }

      // 切向阻尼摩擦，让堆叠更加稳定自然
      const tx = -ny
      const ty = nx
      const vt = rvx * tx + rvy * ty
      const jt = (-vt * 0.18) / Math.max(0.0001, denom)
      if (!aDragged) {
        a.vx -= jt * tx * invA
        a.vy -= jt * ty * invA
      }
      if (!bDragged) {
        b.vx += jt * tx * invB
        b.vy += jt * ty * invB
      }
    }
  }
}

function syncTransforms() {
  const nextT: string[] = new Array(bodies.length)
  const nextO: number[] = new Array(bodies.length)
  for (let i = 0; i < bodies.length; i++) {
    const b = bodies[i]
    const x = b.x - b.w * 0.5
    const y = b.y - b.h * 0.5
    nextT[i] = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${b.angle.toFixed(3)}rad)`
    nextO[i] = b.active ? 1 : 0
  }
  bodyTransforms.value = nextT
  bodyOpacities.value = nextO
}

function stepPhysics(now: number) {
  if (!isVisible || reducedMotion.value) {
    rafId = null
    return
  }

  if (!lastFrameTime) lastFrameTime = now
  const dt = Math.min(0.032, (now - lastFrameTime) / 1000)
  lastFrameTime = now

  const elapsed = now - startTimestamp
  const subSteps = 3
  const subDt = dt / subSteps
  const gravity = zeroGravity.value ? 0 : 1280

  // 逐个激活顶部坠落的胶囊
  for (let i = 0; i < bodies.length; i++) {
    if (!bodies[i].active && elapsed >= bodies[i].spawnDelay) {
      bodies[i].active = true
    }
  }

  for (let s = 0; s < subSteps; s++) {
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i]
      if (!b.active) continue
      if (draggedIndex.value === i) continue

      if (zeroGravity.value) {
        // 失重微浮漂移力场
        const driftX = Math.sin(now * 0.0007 + i * 1.9) * 32
        const driftY = Math.cos(now * 0.0006 + i * 2.3) * 32
        b.vx += driftX * subDt
        b.vy += driftY * subDt
        b.vx *= 0.996
        b.vy *= 0.996
        b.omega *= 0.994
      } else {
        b.vy += gravity * subDt
        b.vx *= 0.994
        b.vy *= 0.997
        b.omega *= 0.975
      }

      // 速度上限保护（防极端甩飞穿墙）
      const maxSpeed = 1450
      const speedSq = b.vx * b.vx + b.vy * b.vy
      if (speedSq > maxSpeed * maxSpeed) {
        const sc = maxSpeed / Math.sqrt(speedSq)
        b.vx *= sc
        b.vy *= sc
      }
      b.omega = Math.max(-9, Math.min(9, b.omega))

      b.x += b.vx * subDt
      b.y += b.vy * subDt
      b.angle += b.omega * subDt

      resolveWalls(b)
    }

    // 胶囊两两碰撞解算
    for (let i = 0; i < bodies.length; i++) {
      if (!bodies[i].active) continue
      for (let j = i + 1; j < bodies.length; j++) {
        if (!bodies[j].active) continue
        resolvePair(bodies[i], bodies[j], draggedIndex.value === i, draggedIndex.value === j)
      }
    }

    // 二次墙壁夹紧，彻底防止边缘挤压出界
    for (let i = 0; i < bodies.length; i++) {
      if (!bodies[i].active || draggedIndex.value === i) continue
      resolveWalls(bodies[i])
    }
  }

  syncTransforms()
  rafId = requestAnimationFrame(stepPhysics)
}

function startLoop() {
  if (reducedMotion.value || rafId !== null) return
  lastFrameTime = performance.now()
  if (!hasStarted.value) {
    hasStarted.value = true
    startTimestamp = performance.now()
  }
  rafId = requestAnimationFrame(stepPhysics)
}

function handlePillPointerDown(idx: number, e: PointerEvent) {
  if (reducedMotion.value || !stageRef.value) return
  const b = bodies[idx]
  if (!b || !b.active) return

  const rect = stageRef.value.getBoundingClientRect()
  const px = e.clientX - rect.left
  const py = e.clientY - rect.top

  draggedIndex.value = idx
  interactionCount.value++
  dragState.pointerId = e.pointerId
  dragState.offsetX = b.x - px
  dragState.offsetY = b.y - py
  dragState.lastX = px
  dragState.lastY = py
  dragState.vx = 0
  dragState.vy = 0
  dragState.lastTime = performance.now()

  b.vx = 0
  b.vy = 0
  b.omega = 0

  ;(e.currentTarget as HTMLElement)?.setPointerCapture?.(e.pointerId)
  startLoop()
}

function handleStagePointerMove(e: PointerEvent) {
  const idx = draggedIndex.value
  if (idx === null || !stageRef.value) return
  if (dragState.pointerId !== -1 && e.pointerId !== dragState.pointerId) return

  const b = bodies[idx]
  const rect = stageRef.value.getBoundingClientRect()
  const px = e.clientX - rect.left
  const py = e.clientY - rect.top
  const now = performance.now()
  const dt = Math.max(0.008, (now - dragState.lastTime) / 1000)

  const instVx = (px - dragState.lastX) / dt
  const instVy = (py - dragState.lastY) / dt
  dragState.vx = dragState.vx * 0.42 + instVx * 0.58
  dragState.vy = dragState.vy * 0.42 + instVy * 0.58
  dragState.lastX = px
  dragState.lastY = py
  dragState.lastTime = now

  b.x = Math.min(stageW - b.r - 10, Math.max(b.r + 10, px + dragState.offsetX))
  b.y = Math.min(stageH - b.r - 10, Math.max(b.r + 10, py + dragState.offsetY))
  // 拖动时同步赋予轻微旋转甩尾感
  b.angle += Math.max(-0.18, Math.min(0.18, dragState.vx * 0.00014))
  b.vx = dragState.vx * 0.55
  b.vy = dragState.vy * 0.55
}

function releaseDraggedPill() {
  const idx = draggedIndex.value
  if (idx === null) return
  const b = bodies[idx]
  if (b) {
    b.vx = Math.max(-1350, Math.min(1350, dragState.vx * 0.92))
    b.vy = Math.max(-1350, Math.min(1350, dragState.vy * 0.92))
    b.omega = Math.max(-7.5, Math.min(7.5, dragState.vx * 0.0055))
  }
  draggedIndex.value = null
  dragState.pointerId = -1
}

function resetDrop() {
  zeroGravity.value = false
  hasStarted.value = true
  startTimestamp = performance.now()
  measurePillsAndInit(true)
  if (!reducedMotion.value) {
    isVisible = true
    startLoop()
  }
}

function toggleZeroGravity() {
  zeroGravity.value = !zeroGravity.value
  if (zeroGravity.value) {
    // 失重启动瞬间给每个胶囊一个轻盈的向上爆发冲量！
    bodies.forEach((b, idx) => {
      if (!b.active) return
      b.vy -= 220 + (idx % 5) * 65
      b.vx += (((idx * 31) % 21) - 10) * 26
      b.omega += (((idx * 17) % 11) - 5) * 0.42
    })
  } else {
    // 恢复重力瞬间微震唤醒
    bodies.forEach((b) => {
      b.vy += 45
    })
  }
  startLoop()
}

let resizeTimer: number | null = null
function handleResize() {
  if (resizeTimer !== null) window.clearTimeout(resizeTimer)
  resizeTimer = window.setTimeout(() => {
    measurePillsAndInit(false)
    syncTransforms()
  }, 180)
}

onMounted(() => {
  if (typeof window === 'undefined') return
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // 等待一帧确保字体和胶囊尺寸测量精准
  requestAnimationFrame(() => {
    measurePillsAndInit(true)
    if (reducedMotion.value) return

    if ('IntersectionObserver' in window && stageRef.value) {
      io = new IntersectionObserver(
        (entries) => {
          const intersecting = entries[0]?.isIntersecting ?? false
          isVisible = intersecting
          if (intersecting) {
            startLoop()
          } else if (rafId !== null) {
            cancelAnimationFrame(rafId)
            rafId = null
          }
        },
        { threshold: 0.14 }
      )
      io.observe(stageRef.value)
    } else {
      isVisible = true
      startLoop()
    }
  })

  window.addEventListener('resize', handleResize, { passive: true })
  window.addEventListener('pointerup', releaseDraggedPill, { passive: true })
  window.addEventListener('pointercancel', releaseDraggedPill, { passive: true })
})

onUnmounted(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
  if (resizeTimer !== null) window.clearTimeout(resizeTimer)
  io?.disconnect()
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', handleResize)
    window.removeEventListener('pointerup', releaseDraggedPill)
    window.removeEventListener('pointercancel', releaseDraggedPill)
  }
})
</script>

<template>
  <div class="physics-wrapper">
    <div class="physics-toolbar">
      <div class="physics-label-group">
        <span class="physics-live-dot" :class="{ 'is-zero': zeroGravity }"></span>
        <span class="physics-kicker">
          INTERACTIVE PLAYGROUND · 拖起标签随便甩 / 点击重落
        </span>
      </div>

      <div class="physics-controls">
        <button
          type="button"
          class="physics-btn"
          :class="{ 'is-active': zeroGravity }"
          @click="toggleZeroGravity"
        >
          <span>{{ zeroGravity ? '恢复重力 ↓' : '失重漂浮 ✦' }}</span>
        </button>
        <button type="button" class="physics-btn" @click="resetDrop">
          <span>重新撒落 ↻</span>
        </button>
      </div>
    </div>

    <div
      ref="stageRef"
      class="physics-stage"
      :class="{ 'is-zero-g': zeroGravity, 'is-dragging': draggedIndex !== null }"
      data-cursor="hide"
      @pointermove="handleStagePointerMove"
      @pointerup="releaseDraggedPill"
      @pointerleave="releaseDraggedPill"
    >
      <!-- 背景装饰水印 -->
      <div class="stage-watermark" aria-hidden="true">
        <span>{{ zeroGravity ? 'ZERO GRAVITY' : 'PLAY WITH JUNDAY' }}</span>
        <small>{{ zeroGravity ? 'DRAG & FLING IN ORBIT' : `${physicsPills.length} BRAND TAGS · LIVE 2D PHYSICS` }}</small>
      </div>

      <!-- 14 枚物理重力胶囊 -->
      <button
        v-for="(pill, idx) in physicsPills"
        :key="pill.id"
        :ref="(el) => { if (el) pillRefs[idx] = el as HTMLElement }"
        type="button"
        class="physics-pill"
        :class="[
          `pill-${pill.style}`,
          { 'is-grabbed': draggedIndex === idx },
        ]"
        :style="{
          transform: bodyTransforms[idx],
          opacity: bodyOpacities[idx],
        }"
        @pointerdown.prevent="handlePillPointerDown(idx, $event)"
      >
        <span class="pill-spark" aria-hidden="true"></span>
        <span>{{ pill.label }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.physics-wrapper {
  margin-top: 44px;
  border-radius: 20px;
  border: 1px solid var(--rule-strong, rgba(23, 22, 20, 0.2));
  background: var(--paper-elevated, #fdfbf7);
  overflow: hidden;
  box-shadow: 0 22px 60px rgba(23, 22, 20, 0.08);
}

.physics-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  border-bottom: 1px solid var(--rule, rgba(23, 22, 20, 0.12));
  background: var(--paper-soft, #f2efe8);
}

.physics-label-group {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.physics-live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #c44530;
  box-shadow: 0 0 10px rgba(196, 69, 48, 0.65);
  transition: background-color 0.25s ease, box-shadow 0.25s ease;
}

.physics-live-dot.is-zero {
  background: #3aa685;
  box-shadow: 0 0 12px rgba(58, 166, 133, 0.75);
}

.physics-kicker {
  font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--ink-secondary, #534f49);
}

.physics-controls {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.physics-btn {
  appearance: none;
  border: 1px solid var(--rule-strong, rgba(23, 22, 20, 0.2));
  background: var(--paper-elevated, #fdfbf7);
  color: var(--ink, #171614);
  font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  padding: 7px 13px;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.physics-btn:hover {
  transform: translateY(-1px);
  border-color: #c44530;
  color: #c44530;
}

.physics-btn.is-active {
  background: #171614;
  border-color: #171614;
  color: #f9f7f2;
}

.physics-stage {
  position: relative;
  width: 100%;
  height: 420px;
  overflow: hidden;
  touch-action: none;
  user-select: none;
  cursor: grab;
  background-color: var(--paper, #f7f4ec);
  background-image:
    linear-gradient(var(--rule, rgba(23, 22, 20, 0.08)) 1px, transparent 1px),
    linear-gradient(90deg, var(--rule, rgba(23, 22, 20, 0.08)) 1px, transparent 1px);
  background-size: 32px 32px;
  transition: background-color 0.4s ease;
}

.physics-stage.is-zero-g {
  background-color: #141518;
  background-image:
    radial-gradient(rgba(244, 241, 234, 0.14) 1px, transparent 1px);
  background-size: 26px 26px;
}

.physics-stage.is-dragging {
  cursor: grabbing;
}

.stage-watermark {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  text-align: center;
  padding: 20px;
}

.stage-watermark span {
  font-family: 'Instrument Serif', 'Newsreader', Georgia, serif;
  font-size: clamp(40px, 6.4vw, 88px);
  letter-spacing: 0.04em;
  line-height: 0.95;
  color: var(--ink, #171614);
  opacity: 0.065;
  transition: color 0.35s ease;
}

.physics-stage.is-zero-g .stage-watermark span {
  color: #f7f4ec;
  opacity: 0.09;
}

.stage-watermark small {
  margin-top: 8px;
  font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace;
  font-size: 10.5px;
  letter-spacing: 0.2em;
  color: var(--ink-muted, #787269);
  opacity: 0.55;
}

.physics-pill {
  position: absolute;
  top: 0;
  left: 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 52px;
  padding: 0 22px;
  border-radius: 999px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
  cursor: grab;
  will-change: transform;
  user-select: none;
  touch-action: none;
  box-shadow: 0 10px 24px rgba(14, 15, 17, 0.14);
  transition: box-shadow 0.2s ease, opacity 0.25s ease;
}

.physics-pill.is-grabbed {
  cursor: grabbing;
  z-index: 20;
  box-shadow: 0 22px 44px rgba(14, 15, 17, 0.32);
}

.pill-spark {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.72;
  flex-shrink: 0;
}

/* 多种高对比材质胶囊风格 */
.pill-terracotta {
  background: #c44530;
  color: #fff9f5;
  border: 1.5px solid #9c311f;
}

.pill-obsidian {
  background: #141518;
  color: #f7f4ec;
  border: 1.5px solid rgba(255, 255, 255, 0.16);
}

.pill-paper {
  background: #fffdf8;
  color: #141518;
  border: 2px solid #141518;
}

.pill-glow {
  background: linear-gradient(135deg, #d85239 0%, #9b311e 100%);
  color: #fff8f2;
  border: 1.5px solid #ff9d82;
}

.pill-charcoal-accent {
  background: #1d1e22;
  color: #ff9c82;
  border: 2px solid #d95a40;
  font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace;
}

.pill-ochre {
  background: #e9c987;
  color: #1c1812;
  border: 1.5px solid #bfa05d;
}

.pill-pine {
  background: #1d3a33;
  color: #eaf5f0;
  border: 1.5px solid #35665a;
}

.pill-serif-paper {
  background: #f3ede0;
  color: #171614;
  border: 1.5px solid #b84a39;
  font-family: 'Instrument Serif', 'Noto Serif SC', Georgia, serif;
  font-style: italic;
  font-size: 18px;
}

.pill-mono-dark {
  background: #0e0f11;
  color: #f4f1ea;
  border: 1.5px solid rgba(244, 241, 234, 0.34);
  font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace;
  font-size: 14px;
}

.pill-kraft {
  background: #dfd7c6;
  color: #1d1a16;
  border: 1.5px solid #8a8070;
}

.pill-brand-hero {
  background: #c44530;
  color: #ffffff;
  border: 2px solid #141518;
  font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace;
  letter-spacing: 0.05em;
  box-shadow: 0 12px 28px rgba(196, 69, 48, 0.34);
}

@media (max-width: 640px) {
  .physics-toolbar {
    padding: 12px 14px;
  }

  .physics-kicker {
    font-size: 9.5px;
    letter-spacing: 0.03em;
  }

  .physics-stage {
    height: 340px;
  }

  .physics-pill {
    height: 40px;
    padding: 0 15px;
    font-size: 13.5px;
    gap: 6px;
  }

  .pill-serif-paper {
    font-size: 15px;
  }

  .pill-mono-dark {
    font-size: 12px;
  }
}
</style>
