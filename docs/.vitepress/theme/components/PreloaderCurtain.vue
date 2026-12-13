<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { v3PreloaderWords } from '../../data/brandHome'
import JundaySealLogo from './JundaySealLogo.vue'

const emit = defineEmits<{
  (e: 'reveal'): void
}>()

const SESSION_KEY = 'junday_v3_preloaded'

const visible = ref(false)
const splitting = ref(false)
const progress = ref(0)
const wordIndex = ref(0)

let rafId: number | null = null
let splitTimer: number | null = null
let hideTimer: number | null = null

const formattedPercent = computed(() => String(Math.min(100, Math.round(progress.value))).padStart(2, '0'))
const activeWord = computed(() => v3PreloaderWords[wordIndex.value] ?? 'JUNDAY')
const isFinalBrand = computed(() => wordIndex.value === v3PreloaderWords.length - 1)

function clearAll() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  if (splitTimer !== null) {
    window.clearTimeout(splitTimer)
    splitTimer = null
  }
  if (hideTimer !== null) {
    window.clearTimeout(hideTimer)
    hideTimer = null
  }
}

function runSequence(force = false) {
  if (typeof window === 'undefined') return
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced && !force) {
    visible.value = false
    emit('reveal')
    return
  }

  if (!force) {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
        visible.value = false
        emit('reveal')
        return
      }
      window.sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // sessionStorage 不可用时照常执行一次
    }
  }

  clearAll()
  visible.value = true
  splitting.value = false
  progress.value = 0
  wordIndex.value = 0

  // 0 -> 100% 极速狂飙（760ms），随后 60ms 蓄力 + 330ms 双开门高张力掀开，总时长 ~1.15s
  const start = performance.now()
  const countDuration = 760

  const step = (now: number) => {
    const raw = Math.min(1, (now - start) / countDuration)
    // 快起略顿再冲刺到 100% 的戏剧化曲线
    const eased =
      raw < 0.72
        ? Math.pow(raw / 0.72, 1.35) * 82
        : 82 + (1 - Math.pow(1 - (raw - 0.72) / 0.28, 2.2)) * 18

    progress.value = Math.min(100, eased)

    if (progress.value < 28) {
      wordIndex.value = 0
    } else if (progress.value < 56) {
      wordIndex.value = 1
    } else if (progress.value < 82) {
      wordIndex.value = 2
    } else {
      wordIndex.value = 3
    }

    if (raw < 1) {
      rafId = requestAnimationFrame(step)
    } else {
      progress.value = 100
      wordIndex.value = 3
      rafId = null

      splitTimer = window.setTimeout(() => {
        splitting.value = true
        emit('reveal')
        hideTimer = window.setTimeout(() => {
          visible.value = false
          splitting.value = false
        }, 420)
      }, 65)
    }
  }

  rafId = requestAnimationFrame(step)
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
    class="v3-preloader"
    :class="{ 'is-splitting': splitting }"
    aria-hidden="true"
  >
    <!-- 顶部极细赤陶狂飙进度线 -->
    <div class="preloader-top-rail">
      <div class="preloader-top-bar" :style="{ transform: `scaleX(${progress / 100})` }"></div>
    </div>

    <!-- 左右双开门高张力弹性幕布 -->
    <div class="preloader-door door-left"></div>
    <div class="preloader-door door-right"></div>

    <!-- 中央赤陶光裂线（掀开瞬间点亮） -->
    <div class="preloader-seam"></div>

    <!-- 前景高能信息层 -->
    <div class="preloader-stage">
      <div class="preloader-meta-top">
        <span class="preloader-brand-mark">
          <JundaySealLogo :size="22" surface="dark" :interactive="false" />
          <span>JUNDAY.NET // V3 EDITION</span>
        </span>
        <span>LOADING EXPERIENCE</span>
      </div>

      <div class="preloader-center-word" :class="{ 'is-brand': isFinalBrand }">
        <span class="center-pulse"></span>
        <span class="center-text">{{ activeWord }}</span>
      </div>

      <div class="preloader-bottom-row">
        <div class="preloader-tag-note">
          <span>CONTENT × APPLIED AI × BRAND</span>
          <span>SHANGHAI · GMT+8</span>
        </div>

        <div class="preloader-counter">
          <span class="counter-num">{{ formattedPercent }}</span>
          <span class="counter-pct">%</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.v3-preloader {
  position: fixed;
  inset: 0;
  z-index: 260;
  pointer-events: all;
  overflow: hidden;
  user-select: none;
}

.v3-preloader.is-splitting {
  pointer-events: none;
}

.preloader-top-rail {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: rgba(244, 241, 234, 0.08);
  z-index: 5;
  transition: opacity 0.25s ease;
}

.v3-preloader.is-splitting .preloader-top-rail {
  opacity: 0;
}

.preloader-top-bar {
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, #b84a39 0%, #ef6c4d 60%, #ff9b7b 100%);
  transform-origin: left center;
  box-shadow: 0 0 18px rgba(239, 108, 77, 0.75);
}

.preloader-door {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 50.4%;
  background: #0e0e10;
  z-index: 1;
  will-change: transform;
  transition: transform 0.42s cubic-bezier(0.76, 0, 0.16, 1);
}

.door-left {
  left: 0;
}

.door-right {
  right: 0;
}

.v3-preloader.is-splitting .door-left {
  transform: translate3d(-104%, 0, 0);
}

.v3-preloader.is-splitting .door-right {
  transform: translate3d(104%, 0, 0);
}

.preloader-seam {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 2px;
  transform: translateX(-50%) scaleY(0);
  background: linear-gradient(180deg, transparent 0%, #e05d42 30%, #ff997a 50%, #e05d42 70%, transparent 100%);
  z-index: 4;
  opacity: 0;
  transition: transform 0.22s ease, opacity 0.26s ease;
}

.v3-preloader.is-splitting .preloader-seam {
  transform: translateX(-50%) scaleY(1);
  opacity: 0.9;
}

.preloader-stage {
  position: relative;
  z-index: 3;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(22px, 3vw, 40px);
  color: #f4f1ea;
  transition: opacity 0.2s ease, transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

.v3-preloader.is-splitting .preloader-stage {
  opacity: 0;
  transform: scale(1.06);
}

.preloader-meta-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.16em;
  color: rgba(244, 241, 234, 0.48);
}

.preloader-brand-mark {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}

.preloader-center-word {
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 16px;
  padding: 12px 24px;
  border-top: 1px solid rgba(244, 241, 234, 0.12);
  border-bottom: 1px solid rgba(244, 241, 234, 0.12);
}

.center-pulse {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #e05d42;
  box-shadow: 0 0 18px rgba(224, 93, 66, 0.9);
  flex-shrink: 0;
}

.center-text {
  font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace;
  font-size: clamp(20px, 3.8vw, 52px);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #f7f4ec;
  line-height: 1.05;
  text-align: center;
}

.preloader-center-word.is-brand .center-text {
  font-family: 'Instrument Serif', 'Newsreader', Georgia, serif;
  font-size: clamp(44px, 7.4vw, 108px);
  font-weight: 400;
  letter-spacing: 0.08em;
  color: #ff7e61;
}

.preloader-bottom-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
}

.preloader-tag-note {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: rgba(244, 241, 234, 0.42);
}

.preloader-counter {
  display: inline-flex;
  align-items: baseline;
  font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace;
  font-variant-numeric: tabular-nums;
  line-height: 0.84;
  letter-spacing: -0.04em;
}

.counter-num {
  font-size: clamp(72px, 14vw, 200px);
  font-weight: 700;
  color: #f6f3eb;
}

.counter-pct {
  font-size: clamp(24px, 4.2vw, 58px);
  font-weight: 600;
  color: #e05d42;
  margin-left: 6px;
}

@media (max-width: 640px) {
  .preloader-tag-note {
    display: none;
  }

  .preloader-bottom-row {
    justify-content: flex-end;
  }

  .preloader-center-word {
    gap: 10px;
    padding: 10px 14px;
  }
}
</style>
