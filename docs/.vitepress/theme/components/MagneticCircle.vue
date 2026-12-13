<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = withDefaults(
  defineProps<{
    tag?: 'button' | 'a'
    href?: string
    target?: string
    rel?: string
    size?: number
    variant?: 'dark' | 'accent' | 'footer' | 'burger'
    ariaLabel?: string
  }>(),
  {
    tag: 'button',
    size: 150,
    variant: 'dark',
  }
)

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

const wrapRef = ref<HTMLElement | null>(null)
const outerStyle = ref<Record<string, string>>({})
const innerStyle = ref<Record<string, string>>({})
const hovered = ref(false)
const leaving = ref(false)

let rafId: number | null = null
let leaveTimer: number | null = null
let enabled = false

const state = {
  ox: 0,
  oy: 0,
  ix: 0,
  iy: 0,
  tx: 0,
  ty: 0,
}

function startLoop() {
  if (rafId !== null) return
  const tick = () => {
    // 外层与内层不同阻尼系数，营造真实物理视差磁吸
    state.ox += (state.tx * 0.35 - state.ox) * 0.16
    state.oy += (state.ty * 0.35 - state.oy) * 0.16
    state.ix += (state.tx * 0.2 - state.ix) * 0.14
    state.iy += (state.ty * 0.2 - state.iy) * 0.14

    outerStyle.value = {
      transform: `translate3d(${state.ox.toFixed(2)}px, ${state.oy.toFixed(2)}px, 0)`,
    }
    innerStyle.value = {
      transform: `translate3d(${state.ix.toFixed(2)}px, ${state.iy.toFixed(2)}px, 0)`,
    }

    const done =
      Math.abs(state.tx * 0.35 - state.ox) < 0.06 &&
      Math.abs(state.ty * 0.35 - state.oy) < 0.06 &&
      Math.abs(state.tx * 0.2 - state.ix) < 0.06 &&
      Math.abs(state.ty * 0.2 - state.iy) < 0.06

    if (done && state.tx === 0 && state.ty === 0) {
      outerStyle.value = { transform: 'translate3d(0, 0, 0)' }
      innerStyle.value = { transform: 'translate3d(0, 0, 0)' }
      rafId = null
      return
    }
    rafId = requestAnimationFrame(tick)
  }
  rafId = requestAnimationFrame(tick)
}

function handlePointerMove(e: PointerEvent) {
  if (!enabled || e.pointerType !== 'mouse' || !wrapRef.value) return
  const rect = wrapRef.value.getBoundingClientRect()
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2
  state.tx = e.clientX - cx
  state.ty = e.clientY - cy
  startLoop()
}

function handlePointerEnter(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  if (leaveTimer !== null) {
    window.clearTimeout(leaveTimer)
    leaveTimer = null
  }
  leaving.value = false
  hovered.value = true
}

function handlePointerLeave() {
  state.tx = 0
  state.ty = 0
  startLoop()
  if (hovered.value) {
    hovered.value = false
    leaving.value = true
    leaveTimer = window.setTimeout(() => {
      leaving.value = false
      leaveTimer = null
    }, 480)
  }
}

onMounted(() => {
  if (typeof window === 'undefined') return
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  enabled = fine && !reduced
})

onUnmounted(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
  if (leaveTimer !== null) window.clearTimeout(leaveTimer)
})
</script>

<template>
  <component
    :is="tag"
    ref="wrapRef"
    :type="tag === 'button' ? 'button' : undefined"
    :href="tag === 'a' ? href : undefined"
    :target="tag === 'a' ? target : undefined"
    :rel="tag === 'a' ? rel : undefined"
    :aria-label="ariaLabel"
    class="magnetic-circle"
    :class="[`variant-${variant}`, { 'is-hovered': hovered, 'is-leaving': leaving }]"
    :style="[{ '--circle-size': `${size}px` }, outerStyle]"
    @pointermove="handlePointerMove"
    @pointerenter="handlePointerEnter"
    @pointerleave="handlePointerLeave"
    @click="(e: MouseEvent) => emit('click', e)"
  >
    <span class="magnetic-fill" aria-hidden="true"></span>
    <span class="magnetic-inner" :style="innerStyle">
      <slot />
    </span>
  </component>
</template>

<style scoped>
.magnetic-circle {
  position: relative;
  width: var(--circle-size, 150px);
  height: var(--circle-size, 150px);
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.14);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;
  overflow: hidden;
  padding: 0;
  will-change: transform;
  user-select: none;
  flex-shrink: 0;
  transition: border-color 0.35s ease, box-shadow 0.35s ease;
}

.variant-dark {
  background: #1c1d20;
  color: #f8f6f1;
  box-shadow: 0 18px 40px rgba(23, 22, 20, 0.18);
}

.variant-accent {
  background: #b84a39;
  color: #fdfbf7;
  border-color: rgba(255, 255, 255, 0.18);
  box-shadow: 0 18px 40px rgba(184, 74, 57, 0.28);
}

.variant-footer {
  background: #b84a39;
  color: #fdfbf7;
  border-color: rgba(255, 255, 255, 0.16);
  box-shadow: 0 22px 48px rgba(0, 0, 0, 0.38);
}

.variant-burger {
  background: #1c1d20;
  color: #f8f6f1;
  border-color: rgba(255, 255, 255, 0.18);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.24);
}

.magnetic-fill {
  position: absolute;
  left: -25%;
  top: 105%;
  width: 150%;
  height: 150%;
  border-radius: 50%;
  background: #b84a39;
  pointer-events: none;
  transform: translate3d(0, 0, 0);
  transition: transform 0.52s cubic-bezier(0.22, 1, 0.36, 1);
}

.variant-accent .magnetic-fill,
.variant-footer .magnetic-fill {
  background: #f5f1e8;
}

.magnetic-circle.is-hovered .magnetic-fill {
  transform: translate3d(0, -82%, 0);
}

.magnetic-circle.is-leaving .magnetic-fill {
  transform: translate3d(0, -175%, 0);
  transition: transform 0.46s cubic-bezier(0.4, 0, 0.2, 1);
}

.magnetic-inner {
  position: relative;
  z-index: 2;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.04em;
  line-height: 1.3;
  will-change: transform;
  transition: color 0.32s ease;
}

.variant-accent.is-hovered .magnetic-inner,
.variant-footer.is-hovered .magnetic-inner {
  color: #1c1d20;
}

@media (max-width: 767px) {
  .magnetic-circle:not(.variant-burger) {
    width: 124px;
    height: 124px;
  }
}
</style>
