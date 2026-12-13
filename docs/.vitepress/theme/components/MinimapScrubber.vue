<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

export interface ScrubberChapter {
  id: string
  label: string
}

const props = defineProps<{
  chapters: ScrubberChapter[]
}>()

const emit = defineEmits<{
  (e: 'jump', id: string): void
}>()

const TICK_COUNT = 22
const scrollProgress = ref(0)
const hoverIndex = ref<number | null>(null)

function updateProgress() {
  if (typeof window === 'undefined') return
  const doc = document.documentElement
  const max = Math.max(1, doc.scrollHeight - window.innerHeight)
  scrollProgress.value = Math.min(1, Math.max(0, window.scrollY / max))
}

const focusFloat = computed(() => {
  if (hoverIndex.value !== null) return hoverIndex.value
  return scrollProgress.value * (TICK_COUNT - 1)
})

const activeChapter = computed(() => {
  const idx = Math.min(
    props.chapters.length - 1,
    Math.floor((focusFloat.value / Math.max(1, TICK_COUNT - 1)) * props.chapters.length)
  )
  return props.chapters[Math.max(0, idx)]
})

function tickStyle(index: number) {
  const dist = Math.abs(index - focusFloat.value)
  // 高斯曲线弹性伸长，类似徕卡对焦刻度环
  const gaussian = Math.exp(-(dist * dist) / 4.2)
  const isMajor = index % 4 === 0 || index === TICK_COUNT - 1
  const baseWidth = isMajor ? 11 : 7
  const width = baseWidth + gaussian * 16
  const opacity = 0.28 + gaussian * 0.72
  return {
    width: `${width.toFixed(1)}px`,
    opacity: opacity.toFixed(2),
  }
}

function isTickHot(index: number) {
  return Math.abs(index - focusFloat.value) < 1.35
}

function handleClick(index: number) {
  const ratio = index / (TICK_COUNT - 1)
  const chapterIdx = Math.min(
    props.chapters.length - 1,
    Math.floor(ratio * props.chapters.length)
  )
  const target = props.chapters[chapterIdx]
  if (target) {
    emit('jump', target.id)
  }
}

onMounted(() => {
  if (typeof window === 'undefined') return
  updateProgress()
  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', updateProgress, { passive: true })
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', updateProgress)
    window.removeEventListener('resize', updateProgress)
  }
})
</script>

<template>
  <aside
    class="minimap-scrubber"
    aria-label="阅读进度刻度尺"
    @mouseleave="hoverIndex = null"
  >
    <div class="scrubber-label" :class="{ 'is-visible': hoverIndex !== null }">
      {{ activeChapter?.label }}
    </div>
    <div class="scrubber-rail">
      <button
        v-for="i in TICK_COUNT"
        :key="i"
        type="button"
        class="scrubber-tick-btn"
        :aria-label="`跳转到 ${chapters[Math.min(chapters.length - 1, Math.floor(((i - 1) / (TICK_COUNT - 1)) * chapters.length))]?.label ?? ''}`"
        @mouseenter="hoverIndex = i - 1"
        @click="handleClick(i - 1)"
      >
        <span
          class="scrubber-tick"
          :class="{ 'is-hot': isTickHot(i - 1) }"
          :style="tickStyle(i - 1)"
        ></span>
      </button>
    </div>
    <div class="scrubber-pct">
      {{ String(Math.round(scrollProgress * 100)).padStart(2, '0') }}%
    </div>
  </aside>
</template>

<style scoped>
.minimap-scrubber {
  position: fixed;
  right: 18px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 45;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  user-select: none;
}

.scrubber-label {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--accent, #b84a39);
  padding: 2px 7px;
  border-radius: 99px;
  background: var(--pill-bg, rgba(249, 247, 242, 0.85));
  border: 1px solid var(--rule, rgba(23, 22, 20, 0.12));
  opacity: 0;
  transform: translateX(4px);
  transition: opacity 0.2s ease, transform 0.2s ease;
  pointer-events: none;
  white-space: nowrap;
}

.scrubber-label.is-visible {
  opacity: 1;
  transform: translateX(0);
}

.scrubber-rail {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.scrubber-tick-btn {
  appearance: none;
  background: transparent;
  border: none;
  padding: 3.5px 0 3.5px 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.scrubber-tick {
  display: block;
  height: 1.5px;
  border-radius: 2px;
  background: var(--ink-muted, #7d776e);
  transition: width 0.24s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease, opacity 0.2s ease;
}

.scrubber-tick.is-hot {
  background: var(--accent, #b84a39);
  height: 2px;
}

.scrubber-pct {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 9.5px;
  letter-spacing: 0.08em;
  color: var(--ink-muted, #7d776e);
}

@media (max-width: 1120px) {
  .minimap-scrubber {
    display: none;
  }
}
</style>
