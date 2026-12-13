<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { preloaderGreetings } from '../../data/brandHome'

const SESSION_KEY = 'junday_v2_preloaded'

const visible = ref(false)
const lifting = ref(false)
const currentIndex = ref(0)
const curvePath = ref('M0 0 L100 0 L100 100 Q50 100 0 100 Z')

let timers: number[] = []
let rafId: number | null = null

function clearAll() {
  timers.forEach((id) => window.clearTimeout(id))
  timers = []
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

function animateArcLift() {
  lifting.value = true
  const start = performance.now()
  const duration = 560

  // 底部 SVG 下凹圆弧：先随上拉形成深下凹弹性弧，随后展平收束
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration)
    // 缓动曲线：慢起快收
    const ease = 1 - Math.pow(1 - t, 3)
    // 中央控制点先向下鼓出形成弧形，再追平底部边缘
    const dip = Math.sin(t * Math.PI) * 32
    const edgeY = 100 - ease * 100
    const ctrlY = Math.min(130, edgeY + dip)
    curvePath.value = `M0 0 L100 0 L100 ${edgeY.toFixed(2)} Q50 ${ctrlY.toFixed(2)} 0 ${edgeY.toFixed(2)} Z`

    if (t < 1) {
      rafId = requestAnimationFrame(step)
    } else {
      visible.value = false
      lifting.value = false
      rafId = null
    }
  }
  rafId = requestAnimationFrame(step)
}

function runSequence(force = false) {
  if (typeof window === 'undefined') return
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced && !force) {
    visible.value = false
    return
  }

  if (!force) {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
        visible.value = false
        return
      }
      window.sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // sessionStorage 不可用时照常运行一次
    }
  }

  clearAll()
  visible.value = true
  lifting.value = false
  currentIndex.value = 0
  curvePath.value = 'M0 0 L100 0 L100 100 Q50 100 0 100 Z'

  // 总时长控制在 ~1.1s：4 组问候词快速律动闪现，随后弹性圆弧掀开
  const steps = [240, 440, 650]
  steps.forEach((delay, idx) => {
    timers.push(
      window.setTimeout(() => {
        currentIndex.value = idx + 1
      }, delay)
    )
  })

  timers.push(
    window.setTimeout(() => {
      animateArcLift()
    }, 880)
  )
}

function replay() {
  runSequence(true)
}

defineExpose({ replay })

onMounted(() => {
  runSequence(false)
})

onUnmounted(() => {
  clearAll()
})
</script>

<template>
  <div
    v-if="visible"
    class="preloader-root"
    :class="{ 'is-lifting': lifting }"
    aria-hidden="true"
  >
    <svg
      class="preloader-svg"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <path :d="curvePath" fill="#1C1D20" />
    </svg>

    <div class="preloader-word-wrap" :class="{ 'is-fading': lifting }">
      <span class="preloader-dot"></span>
      <span class="preloader-word">{{ preloaderGreetings[currentIndex] }}</span>
    </div>
  </div>
</template>

<style scoped>
.preloader-root {
  position: fixed;
  inset: 0;
  z-index: 200;
  pointer-events: all;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: visible;
}

.preloader-root.is-lifting {
  pointer-events: none;
}

.preloader-svg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 118vh;
  display: block;
}

.preloader-word-wrap {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  color: #f4f1ea;
  font-family: 'Instrument Serif', 'Newsreader', 'Noto Serif SC', Georgia, serif;
  font-size: clamp(32px, 5vw, 56px);
  letter-spacing: 0.02em;
  line-height: 1;
  transition: opacity 0.24s ease, transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

.preloader-word-wrap.is-fading {
  opacity: 0;
  transform: translateY(-28px);
}

.preloader-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #b84a39;
  box-shadow: 0 0 14px rgba(184, 74, 57, 0.65);
}
</style>
