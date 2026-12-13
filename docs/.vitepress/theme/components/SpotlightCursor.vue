<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

type CursorMode = 'default' | 'expand' | 'giant' | 'hide'

const enabled = ref(false)
const visible = ref(false)
const pressed = ref(false)
const mode = ref<CursorMode>('default')
const pos = ref({ x: -200, y: -200 })

const state = {
  tx: -200,
  ty: -200,
  x: -200,
  y: -200,
}

let rafId: number | null = null

function resolveMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return 'default'
  const explicit = target.closest('[data-cursor]')?.getAttribute('data-cursor')
  if (explicit === 'hide') return 'hide'
  if (explicit === 'giant') return 'giant'
  if (explicit === 'expand') return 'expand'

  if (target.closest('a, button, [role="button"], .interactive-pill')) {
    return 'expand'
  }
  return 'default'
}

function tick() {
  state.x += (state.tx - state.x) * 0.2
  state.y += (state.ty - state.y) * 0.2
  pos.value = { x: state.x, y: state.y }
  rafId = requestAnimationFrame(tick)
}

function handlePointerMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  if (!visible.value) {
    state.x = e.clientX
    state.y = e.clientY
    pos.value = { x: e.clientX, y: e.clientY }
    visible.value = true
  }
  state.tx = e.clientX
  state.ty = e.clientY
  mode.value = resolveMode(e.target)
}

function handlePointerDown(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  pressed.value = true
}

function handlePointerUp() {
  pressed.value = false
}

function handlePointerLeave() {
  visible.value = false
  pressed.value = false
}

function handleScrollSync() {
  if (!visible.value || typeof document === 'undefined') return
  const el = document.elementFromPoint(state.tx, state.ty)
  mode.value = resolveMode(el)
}

onMounted(() => {
  if (typeof window === 'undefined') return
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!fine || reduced) return

  enabled.value = true
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('pointerdown', handlePointerDown, { passive: true })
  window.addEventListener('pointerup', handlePointerUp, { passive: true })
  window.addEventListener('scroll', handleScrollSync, { passive: true })
  document.addEventListener('mouseleave', handlePointerLeave)
  rafId = requestAnimationFrame(tick)
})

onUnmounted(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
  if (typeof window !== 'undefined') {
    window.removeEventListener('pointermove', handlePointerMove)
    window.removeEventListener('pointerdown', handlePointerDown)
    window.removeEventListener('pointerup', handlePointerUp)
    window.removeEventListener('scroll', handleScrollSync)
  }
  if (typeof document !== 'undefined') {
    document.removeEventListener('mouseleave', handlePointerLeave)
  }
})
</script>

<template>
  <div
    class="spotlight-cursor"
    :class="[
      `mode-${mode}`,
      {
        'is-enabled': enabled,
        'is-visible': enabled && visible && mode !== 'hide',
        'is-pressed': pressed,
      },
    ]"
    :style="{
      transform: `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) translate(-50%, -50%)`,
    }"
    aria-hidden="true"
  >
    <div class="spotlight-disc"></div>
  </div>
</template>

<style scoped>
.spotlight-cursor {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  pointer-events: none;
  mix-blend-mode: difference;
  will-change: transform, opacity;
  opacity: 0;
  transition: opacity 0.22s ease;
}

.spotlight-cursor.is-enabled {
  display: block;
}

.spotlight-cursor.is-visible {
  opacity: 1;
}

.spotlight-disc {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #ffffff;
  transition:
    width 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    height 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.16s ease;
}

.spotlight-cursor.mode-expand .spotlight-disc {
  width: 74px;
  height: 74px;
}

.spotlight-cursor.mode-giant .spotlight-disc {
  width: 128px;
  height: 128px;
}

.spotlight-cursor.is-pressed .spotlight-disc {
  transform: scale(0.84);
}
</style>
