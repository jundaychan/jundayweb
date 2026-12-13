<script setup lang="ts">
import { computed, onMounted, onUnmounted, watch } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import {
  applyThemeToDom,
  JUNDAY_THEME_KEY,
  persistTheme,
  readStoredTheme,
  VP_APPEARANCE_KEY,
} from './themeSync'

const { Layout } = DefaultTheme
const { isDark, frontmatter } = useData()

const isBrandHome = computed(() => frontmatter.value.pageClass === 'junday-brand-page')

function toggleJournalTheme() {
  isDark.value = !isDark.value
  persistTheme(isDark.value ? 'night' : 'day')
}

function handleStorageSync(e: StorageEvent) {
  if (e.key !== JUNDAY_THEME_KEY && e.key !== VP_APPEARANCE_KEY) return
  const nextNight = readStoredTheme() === 'night'
  if (isDark.value !== nextNight) {
    isDark.value = nextNight
  }
  applyThemeToDom(nextNight ? 'night' : 'day')
}

onMounted(() => {
  const mode = readStoredTheme()
  const shouldBeDark = mode === 'night'
  if (isDark.value !== shouldBeDark) {
    isDark.value = shouldBeDark
  }
  persistTheme(mode)
  window.addEventListener('storage', handleStorageSync)
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('storage', handleStorageSync)
  }
})

watch(isDark, (dark) => {
  persistTheme(dark ? 'night' : 'day')
})
</script>

<template>
  <Layout>
    <template #layout-top>
      <div v-if="!isBrandHome" class="jd-film-grain" aria-hidden="true"></div>
    </template>

    <template #nav-bar-title-before>
      <span class="jd-nav-orb" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="15" height="15">
          <path
            d="M14.5 5v9.2c0 2.5-1.6 4.3-4.3 4.3-1.6 0-2.9-.7-3.7-1.9"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
          <circle cx="14.5" cy="5" r="1.4" fill="currentColor" />
        </svg>
      </span>
    </template>

    <template #nav-bar-content-after>
      <button
        type="button"
        class="jd-theme-pill"
        aria-label="切换日刊暖纸或夜刊深黑模式"
        @click="toggleJournalTheme"
      >
        <svg
          class="jd-icon-sun"
          viewBox="0 0 20 20"
          width="14"
          height="14"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="3.8" stroke="currentColor" stroke-width="1.5" />
          <path
            d="M10 2.2v1.6M10 16.2v1.6M2.2 10h1.6M16.2 10h1.6M4.5 4.5l1.1 1.1M14.4 14.4l1.1 1.1M15.5 4.5l-1.1 1.1M5.6 14.4l-1.1 1.1"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
          />
        </svg>
        <svg
          class="jd-icon-moon"
          viewBox="0 0 20 20"
          width="14"
          height="14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M15.6 12.2A6.2 6.2 0 0 1 7.8 4.4a6.4 6.4 0 1 0 7.8 7.8Z"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
        </svg>
        <span class="jd-label-day">日刊</span>
        <span class="jd-label-night">夜刊</span>
      </button>
    </template>
  </Layout>
</template>
