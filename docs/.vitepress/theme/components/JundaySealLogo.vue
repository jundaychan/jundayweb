<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    size?: number
    surface?: 'auto' | 'day' | 'dark'
    interactive?: boolean
    compact?: boolean
    ariaHidden?: boolean
  }>(),
  {
    size: 30,
    surface: 'auto',
    interactive: true,
    compact: false,
    ariaHidden: true,
  },
)

const isCompact = computed(() => props.compact || props.size <= 20)
const innerTransform = computed(() =>
  isCompact.value
    ? 'translate(32 32) scale(1.11) translate(-32 -32)'
    : 'translate(32 32) scale(1.04) translate(-32 -32)',
)
</script>

<template>
  <span
    class="jd-seal-logo"
    :class="[
      `is-surface-${surface}`,
      { 'is-interactive': interactive, 'is-compact': isCompact },
    ]"
    :style="{ width: `${size}px`, height: `${size}px` }"
    :aria-hidden="ariaHidden ? 'true' : undefined"
  >
    <svg
      class="jd-seal-svg"
      :width="size"
      :height="size"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
    >
      <circle class="jd-seal-badge" cx="32" cy="32" :r="isCompact ? 30.2 : 30" />
      <g class="jd-seal-character">
        <g :transform="innerTransform">
          <!-- 翘起小尾鳍与身体顺滑融合（隐形 J 单曲线小海豹侧影） -->
          <path
            class="jd-seal-body"
            d="M13.8 34.0C16.6 33.1 19.8 35.0 21.8 37.8C24.8 37.5 27.3 36.4 29.2 34.7C25.5 33.3 23.1 30.0 23.1 25.8C23.1 19.6 27.4 15.1 34.1 15.1C42.3 15.1 48.3 22.0 48.3 31.6C48.3 42.7 40.9 49.5 30.1 49.5C21.5 49.5 16.4 46.2 15.8 41.3C13.6 39.4 12.4 36.1 13.8 34.0Z"
          />
          <!-- 围巾右侧优雅下垂小尾摆（呼应底部 3D 像素小海豹红围巾） -->
          <path
            class="jd-seal-scarf-tail"
            d="M40.6 32.6C43.3 33.2 45.6 35.4 46.7 39.0C45.0 40.2 42.9 40.5 41.2 39.7C40.7 37.6 40.3 35.1 40.6 32.6Z"
          />
          <!-- 赤陶红颈部主围巾 -->
          <path
            class="jd-seal-scarf"
            d="M27.4 31.4C32.3 33.5 38.8 33.4 44.2 30.5C45.1 32.5 45.3 34.6 44.7 36.4C38.8 39.2 31.8 38.9 26.3 36.3C26.4 34.5 26.8 32.8 27.4 31.4Z"
          />
          <!-- 呆萌圆眼、高光白点与小巧鼻头 -->
          <circle class="jd-seal-eye" cx="33.1" cy="22.9" :r="isCompact ? 2.85 : 2.4" />
          <circle v-if="!isCompact" class="jd-seal-glint" cx="33.85" cy="22.1" r="0.78" />
          <ellipse
            class="jd-seal-nose"
            cx="27.3"
            cy="25.7"
            :rx="isCompact ? 2.2 : 1.95"
            :ry="isCompact ? 1.55 : 1.42"
          />
        </g>
      </g>
    </svg>
  </span>
</template>

<style>
.jd-seal-logo {
  --seal-bg: #171614;
  --seal-ring: transparent;
  --seal-ring-width: 0px;
  --seal-body: #F9F7F2;
  --seal-scarf: #B84A39;
  --seal-scarf-hover: #D45843;
  --seal-scarf-tail: #983526;
  --seal-scarf-tail-hover: #B84533;
  --seal-face: #171614;
  --seal-glint: #F9F7F2;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 50%;
  line-height: 0;
  vertical-align: middle;
  transition: transform 0.36s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* 夜刊与深色玻璃药丸顶栏自动切换为深炭细亮环高质感配色 */
.dark .jd-seal-logo.is-surface-auto,
[data-theme='dark'] .jd-seal-logo.is-surface-auto,
.is-dark-surface .jd-seal-logo.is-surface-auto,
.jd-seal-logo.is-surface-dark {
  --seal-bg: #1C1D20;
  --seal-ring: rgba(243, 239, 230, 0.34);
  --seal-ring-width: 1.6px;
  --seal-body: #F3EFE6;
  --seal-scarf: #E26650;
  --seal-scarf-hover: #F27862;
  --seal-scarf-tail: #BD4B38;
  --seal-scarf-tail-hover: #D45A45;
  --seal-face: #141517;
  --seal-glint: #FFFFFF;
}

.jd-seal-logo.is-surface-day {
  --seal-bg: #171614;
  --seal-ring: transparent;
  --seal-ring-width: 0px;
  --seal-body: #F9F7F2;
  --seal-scarf: #B84A39;
  --seal-scarf-hover: #D45843;
  --seal-scarf-tail: #983526;
  --seal-scarf-tail-hover: #B84533;
  --seal-face: #171614;
  --seal-glint: #F9F7F2;
}

.jd-seal-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.jd-seal-badge {
  fill: var(--seal-bg);
  stroke: var(--seal-ring);
  stroke-width: var(--seal-ring-width);
  transition: fill 0.28s ease, stroke 0.28s ease;
}

.jd-seal-character {
  transform-box: fill-box;
  transform-origin: 54% 58%;
  transition: transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.jd-seal-body {
  fill: var(--seal-body);
  transition: fill 0.28s ease;
}

.jd-seal-scarf {
  fill: var(--seal-scarf);
  transition: fill 0.24s ease;
}

.jd-seal-scarf-tail {
  fill: var(--seal-scarf-tail);
  transition: fill 0.24s ease;
}

.jd-seal-eye,
.jd-seal-nose {
  fill: var(--seal-face);
  transition: fill 0.28s ease;
}

.jd-seal-glint {
  fill: var(--seal-glint);
}

/* 克制可爱的悬停弹性微倾（小海豹轻点一下头 -6° + 赤陶红围巾微亮） */
.jd-seal-logo.is-interactive:hover,
.pill-logo:hover .jd-seal-logo.is-interactive,
.VPNavBarTitle .title:hover .jd-seal-logo.is-interactive {
  transform: scale(1.05);
}

.jd-seal-logo.is-interactive:hover .jd-seal-character,
.pill-logo:hover .jd-seal-logo.is-interactive .jd-seal-character,
.VPNavBarTitle .title:hover .jd-seal-logo.is-interactive .jd-seal-character {
  transform: rotate(-6deg) translateY(-0.5px);
}

.jd-seal-logo.is-interactive:hover .jd-seal-scarf,
.pill-logo:hover .jd-seal-logo.is-interactive .jd-seal-scarf,
.VPNavBarTitle .title:hover .jd-seal-logo.is-interactive .jd-seal-scarf {
  fill: var(--seal-scarf-hover);
}

.jd-seal-logo.is-interactive:hover .jd-seal-scarf-tail,
.pill-logo:hover .jd-seal-logo.is-interactive .jd-seal-scarf-tail,
.VPNavBarTitle .title:hover .jd-seal-logo.is-interactive .jd-seal-scarf-tail {
  fill: var(--seal-scarf-tail-hover);
}

@media (prefers-reduced-motion: reduce) {
  .jd-seal-logo,
  .jd-seal-character {
    transition: none !important;
  }

  .jd-seal-logo.is-interactive:hover,
  .pill-logo:hover .jd-seal-logo.is-interactive,
  .VPNavBarTitle .title:hover .jd-seal-logo.is-interactive,
  .jd-seal-logo.is-interactive:hover .jd-seal-character,
  .pill-logo:hover .jd-seal-logo.is-interactive .jd-seal-character,
  .VPNavBarTitle .title:hover .jd-seal-logo.is-interactive .jd-seal-character {
    transform: none !important;
  }
}
</style>
