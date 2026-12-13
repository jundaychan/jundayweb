<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import {
  brandMeta,
  nowFocus,
  editorialPillars,
  selectedWorks,
  featuredEssays,
  collaborationTopics,
  scrambleRoles,
  marqueeText,
  statMetrics,
  toolStackGroups,
  type EssayItem,
  type WorkItem,
} from '../../data/brandHome'
import PreloaderCurtain from './PreloaderCurtain.vue'
import DotWaveCanvas from './DotWaveCanvas.vue'
import AmbientBranchCanvas from './AmbientBranchCanvas.vue'
import MagneticCircle from './MagneticCircle.vue'
import WorkVisualPreview from './WorkVisualPreview.vue'
import MinimapScrubber, { type ScrubberChapter } from './MinimapScrubber.vue'

/* ============================================================
   基础状态：双主题（日刊暖纸默认 / 夜刊深黑）、抽屉与交互
   ============================================================ */
const THEME_KEY = 'junday_editorial_theme_v2'
const isNight = ref(false)
const preloaderRef = ref<InstanceType<typeof PreloaderCurtain> | null>(null)
const readerPanelRef = ref<HTMLElement | null>(null)

const activeEssayId = ref<string | null>(null)
const activeWork = ref<WorkItem | null>(null)
const sideDrawerOpen = ref(false)
const showFloatingBurger = ref(false)
const activeSection = ref('top')

// Toast 提示
const toastVisible = ref(false)
const toastMessage = ref('')
let toastTimer: number | null = null

function showToast(msg: string) {
  toastMessage.value = msg
  toastVisible.value = true
  if (toastTimer !== null) window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    toastVisible.value = false
  }, 2400)
}

function toggleTheme() {
  isNight.value = !isNight.value
  try {
    window.localStorage.setItem(THEME_KEY, isNight.value ? 'night' : 'day')
  } catch {
    // 忽略存储限制
  }
}

const navLinks = [
  { id: 'pillars', label: '主张' },
  { id: 'works', label: '作品' },
  { id: 'essays', label: '思考' },
  { id: 'about', label: '关于' },
  { id: 'connect', label: '连接' },
]

const scrubberChapters: ScrubberChapter[] = [
  { id: 'top', label: '00 封面' },
  { id: 'pillars', label: '01 主张' },
  { id: 'works', label: '02 作品' },
  { id: 'essays', label: '03 思考' },
  { id: 'about', label: '04 关于' },
  { id: 'connect', label: '05 连接' },
]

const activeEssay = computed<EssayItem | null>(() => {
  if (!activeEssayId.value) return null
  return featuredEssays.find((e) => e.id === activeEssayId.value) ?? null
})

const activeEssayIndex = computed(() => {
  if (!activeEssayId.value) return -1
  return featuredEssays.findIndex((e) => e.id === activeEssayId.value)
})

const prevEssay = computed(() => {
  if (activeEssayIndex.value <= 0) return null
  return featuredEssays[activeEssayIndex.value - 1]
})

const nextEssay = computed(() => {
  if (activeEssayIndex.value < 0 || activeEssayIndex.value >= featuredEssays.length - 1) {
    return null
  }
  return featuredEssays[activeEssayIndex.value + 1]
})

const isReaderOpen = computed(() => Boolean(activeEssay.value || activeWork.value))

function scrollToSection(id: string) {
  sideDrawerOpen.value = false
  if (typeof window === 'undefined') return
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function openEssay(id: string) {
  activeWork.value = null
  activeEssayId.value = id
}

function openWorkDetail(work: WorkItem) {
  activeEssayId.value = null
  activeWork.value = work
}

function closeReader() {
  activeEssayId.value = null
  activeWork.value = null
}

function replayPreloader() {
  sideDrawerOpen.value = false
  preloaderRef.value?.replay()
}

async function copyEmail() {
  if (typeof navigator === 'undefined') return
  try {
    await navigator.clipboard.writeText(brandMeta.email)
    showToast(`已复制邮箱 ${brandMeta.email}`)
  } catch {
    showToast(`请通过邮件联系 ${brandMeta.email}`)
    window.location.href = `mailto:${brandMeta.email}`
  }
}

/* ============================================================
   要素 #9：身份标签「字符矩阵解密切换动画」（Scramble Text Morph）
   ============================================================ */
const SCRAMBLE_GLYPHS = '▄▪/|?○◈%◆░▒'
const roleIndex = ref(0)
const scrambleDisplay = ref(scrambleRoles[0])
let scrambleInterval: number | null = null
let scrambleRaf: number | null = null

function runScrambleTo(targetText: string) {
  if (typeof window === 'undefined') {
    scrambleDisplay.value = targetText
    return
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scrambleDisplay.value = targetText
    return
  }
  if (scrambleRaf !== null) cancelAnimationFrame(scrambleRaf)

  const start = performance.now()
  const duration = 680
  const chars = Array.from(targetText)

  const frame = (now: number) => {
    const progress = Math.min(1, (now - start) / duration)
    const revealed = Math.floor(progress * chars.length)
    let out = ''
    for (let i = 0; i < chars.length; i++) {
      if (i < revealed || chars[i] === ' ') {
        out += chars[i]
      } else {
        const glyphIdx = Math.floor((now * 0.035 + i * 7.3) % SCRAMBLE_GLYPHS.length)
        out += SCRAMBLE_GLYPHS[glyphIdx]
      }
    }
    scrambleDisplay.value = out
    if (progress < 1) {
      scrambleRaf = requestAnimationFrame(frame)
    } else {
      scrambleDisplay.value = targetText
      scrambleRaf = null
    }
  }
  scrambleRaf = requestAnimationFrame(frame)
}

function triggerNextRole() {
  roleIndex.value = (roleIndex.value + 1) % scrambleRoles.length
  runScrambleTo(scrambleRoles[roleIndex.value])
}

/* ============================================================
   要素 #2：首屏底部 200px 级速度感应跑马灯（Giant Velocity Marquee）
   ============================================================ */
const marqueeTrackRef = ref<HTMLElement | null>(null)
const marqueeOffset = ref(0)
const marqueeHovered = ref(false)
let marqueeRaf: number | null = null
let marqueeDirection = -1 // -1 向左流，1 向右反向流
let scrollVelocity = 0
let lastScrollY = 0
let lastMarqueeTime = 0

function stepMarquee(now: number) {
  if (!lastMarqueeTime) lastMarqueeTime = now
  const dt = Math.min(40, now - lastMarqueeTime)
  lastMarqueeTime = now

  // 悬停微减速，滚动时叠加速度冲量
  const hoverFactor = marqueeHovered.value ? 0.35 : 1
  const baseSpeed = 0.055 * marqueeDirection * hoverFactor
  const boost = scrollVelocity * 0.12
  scrollVelocity *= 0.92
  if (Math.abs(scrollVelocity) < 0.01) scrollVelocity = 0

  marqueeOffset.value += (baseSpeed + boost) * dt

  const track = marqueeTrackRef.value
  if (track) {
    const halfWidth = track.scrollWidth / 2
    if (halfWidth > 0) {
      if (marqueeOffset.value <= -halfWidth) {
        marqueeOffset.value += halfWidth
      } else if (marqueeOffset.value >= 0) {
        marqueeOffset.value -= halfWidth
      }
    }
  }
  marqueeRaf = requestAnimationFrame(stepMarquee)
}

/* ============================================================
   要素 #5：代表作品悬停跟随浮现画册卡 + 圆形「查看 ↗」光标
   ============================================================ */
const hoverCardEnabled = ref(false)
const hoverCardVisible = ref(false)
const hoveredWorkIndex = ref(0)
const cardPos = ref({ x: 0, y: 0 })
const cursorPos = ref({ x: 0, y: 0 })

const hoverState = {
  tx: 0,
  ty: 0,
  cx: 0,
  cy: 0,
  bx: 0,
  by: 0,
}
let hoverRaf: number | null = null

function startHoverLoop() {
  if (hoverRaf !== null) return
  const tick = () => {
    // 预览画册卡与中心「查看 ↗」圆形光标采用双层 lerp 阻尼
    hoverState.cx += (hoverState.tx - hoverState.cx) * 0.13
    hoverState.cy += (hoverState.ty - hoverState.cy) * 0.13
    hoverState.bx += (hoverState.tx - hoverState.bx) * 0.095
    hoverState.by += (hoverState.ty - hoverState.by) * 0.095

    cardPos.value = { x: hoverState.cx, y: hoverState.cy }
    cursorPos.value = { x: hoverState.bx, y: hoverState.by }

    if (hoverCardVisible.value) {
      hoverRaf = requestAnimationFrame(tick)
    } else {
      hoverRaf = null
    }
  }
  hoverRaf = requestAnimationFrame(tick)
}

function clampCardPosition(clientX: number, clientY: number) {
  if (typeof window === 'undefined') return { x: clientX, y: clientY }
  const halfW = 190
  const halfH = 145
  return {
    x: Math.min(window.innerWidth - halfW - 12, Math.max(halfW + 12, clientX)),
    y: Math.min(window.innerHeight - halfH - 12, Math.max(halfH + 12, clientY)),
  }
}

function handleWorkEnter(idx: number, e: MouseEvent) {
  if (!hoverCardEnabled.value) return
  hoveredWorkIndex.value = idx
  const pos = clampCardPosition(e.clientX, e.clientY)
  if (!hoverCardVisible.value) {
    hoverState.cx = pos.x
    hoverState.cy = pos.y
    hoverState.bx = pos.x
    hoverState.by = pos.y
    cardPos.value = { x: pos.x, y: pos.y }
    cursorPos.value = { x: pos.x, y: pos.y }
  }
  hoverState.tx = pos.x
  hoverState.ty = pos.y
  hoverCardVisible.value = true
  startHoverLoop()
}

function handleWorkMove(e: MouseEvent) {
  if (!hoverCardEnabled.value) return
  const pos = clampCardPosition(e.clientX, e.clientY)
  hoverState.tx = pos.x
  hoverState.ty = pos.y
  if (!hoverCardVisible.value) {
    hoverCardVisible.value = true
    startHoverLoop()
  }
}

function handleWorkListLeave() {
  hoverCardVisible.value = false
}

/* ============================================================
   要素 #6：右侧 SVG 弧形深炭黑全屏侧拉抽屉路径动画
   ============================================================ */
const drawerCurvePath = ref('M100 0 L100 100 Q0 50 100 0')
let drawerCurveRaf: number | null = null

function animateDrawerCurve(opening: boolean) {
  if (typeof window === 'undefined') return
  if (drawerCurveRaf !== null) cancelAnimationFrame(drawerCurveRaf)
  const start = performance.now()
  const duration = 560

  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration)
    const ease = 1 - Math.pow(1 - t, 3)
    // 打开时左侧边缘从向外弯曲的弧线拉平为直线
    const bend = opening ? (1 - ease) * 95 : ease * 95
    drawerCurvePath.value = `M100 0 L100 100 L${bend.toFixed(1)} 100 Q0 50 ${bend.toFixed(1)} 0 Z`
    if (t < 1) {
      drawerCurveRaf = requestAnimationFrame(step)
    } else {
      drawerCurvePath.value = 'M100 0 L100 100 L100 100 Q100 50 100 0 Z'
      drawerCurveRaf = null
    }
  }
  drawerCurveRaf = requestAnimationFrame(step)
}

watch(sideDrawerOpen, (open) => {
  if (open) {
    animateDrawerCurve(true)
  }
})

/* ============================================================
   要素 #7：弧形过渡深炭黑电影感页脚 + 实时 GMT+8 时钟 + 手写签名描边
   ============================================================ */
const footerRef = ref<HTMLElement | null>(null)
const footerArcCurve = ref('M0 0 Q720 110 1440 0 L1440 120 L0 120 Z')
const signatureDrawn = ref(false)
const localTimeStr = ref('00:00:00')
let clockTimer: number | null = null

function updateGmt8Clock() {
  try {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
    localTimeStr.value = formatter.format(new Date())
  } catch {
    const now = new Date()
    const hh = String(now.getHours()).padStart(2, '0')
    const mm = String(now.getMinutes()).padStart(2, '0')
    const ss = String(now.getSeconds()).padStart(2, '0')
    localTimeStr.value = `${hh}:${mm}:${ss}`
  }
}

function updateFooterArc() {
  if (!footerRef.value || typeof window === 'undefined') return
  const rect = footerRef.value.getBoundingClientRect()
  const vh = window.innerHeight
  // 页脚进入视口时，弧度从深凹平滑展平
  const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.85)))
  const sag = Math.round(115 * (1 - progress * 0.78))
  footerArcCurve.value = `M0 0 Q720 ${sag} 1440 0 L1440 120 L0 120 Z`
  if (rect.top < vh * 0.9) {
    signatureDrawn.value = true
  }
}

/* ============================================================
   滚入数字计数统计条（Count-up Metrics）
   ============================================================ */
const metricsRef = ref<HTMLElement | null>(null)
const metricDisplayValues = ref<number[]>(statMetrics.map((m) => m.value ?? 0))
let metricsAnimated = false
let metricsIo: IntersectionObserver | null = null

function runMetricsCountUp() {
  if (metricsAnimated) return
  metricsAnimated = true
  if (typeof window === 'undefined') return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    metricDisplayValues.value = statMetrics.map((m) => m.value ?? 0)
    return
  }

  const start = performance.now()
  const duration = 950
  const targets = statMetrics.map((m) => m.value ?? 0)

  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration)
    const ease = 1 - Math.pow(1 - t, 3)
    metricDisplayValues.value = targets.map((target) => Math.round(target * ease))
    if (t < 1) {
      requestAnimationFrame(tick)
    } else {
      metricDisplayValues.value = targets
    }
  }
  requestAnimationFrame(tick)
}

/* ============================================================
   全局滚动监听、键盘快捷键与锁定滚动
   ============================================================ */
function handleScroll() {
  if (typeof window === 'undefined') return
  const y = window.scrollY
  const delta = y - lastScrollY
  lastScrollY = y

  if (Math.abs(delta) > 0.5) {
    marqueeDirection = delta > 0 ? -1 : 1
    scrollVelocity = Math.max(-24, Math.min(24, -delta * 0.45))
  }

  // 滚出首屏后弹性弹出右上角磁性圆球汉堡按钮
  showFloatingBurger.value = y > 320

  // 当前高亮章节
  const sectionIds = ['top', 'pillars', 'works', 'essays', 'about', 'connect']
  const offsets = sectionIds
    .map((id) => {
      const el = document.getElementById(id)
      return el ? { id, top: el.getBoundingClientRect().top } : null
    })
    .filter((x): x is { id: string; top: number } => x !== null)

  const current = offsets.filter((x) => x.top <= 220).pop()
  if (current) {
    activeSection.value = current.id
  }

  updateFooterArc()
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    if (isReaderOpen.value) {
      closeReader()
    } else if (sideDrawerOpen.value) {
      sideDrawerOpen.value = false
    }
  }
}

watch([isReaderOpen, sideDrawerOpen], ([readerOpen, drawerOpen]) => {
  if (typeof document === 'undefined') return
  document.documentElement.style.overflow = readerOpen || drawerOpen ? 'hidden' : ''
  if (readerOpen) {
    window.setTimeout(() => {
      readerPanelRef.value?.focus()
    }, 30)
  }
})

function updateDeviceCapabilities() {
  if (typeof window === 'undefined') return
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  hoverCardEnabled.value = fine && window.innerWidth >= 768
  if (!hoverCardEnabled.value) {
    hoverCardVisible.value = false
  }
}

onMounted(() => {
  if (typeof window === 'undefined') return

  // 读取主题偏好（默认日刊暖纸 #F9F7F2）
  try {
    const saved = window.localStorage.getItem(THEME_KEY)
    if (saved === 'night') isNight.value = true
  } catch {
    // 忽略
  }

  // 异步注入杂志衬线字体（不阻塞首屏渲染）
  const fontId = 'junday-editorial-fonts'
  if (typeof document !== 'undefined' && !document.getElementById(fontId)) {
    const link = document.createElement('link')
    link.id = fontId
    link.rel = 'stylesheet'
    link.href =
      'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..600&family=Noto+Serif+SC:wght@500;600;700&display=swap'
    document.head.appendChild(link)
  }

  updateDeviceCapabilities()
  updateGmt8Clock()
  clockTimer = window.setInterval(updateGmt8Clock, 1000)

  // 字符矩阵解密周期轮播（3.2s）
  scrambleInterval = window.setInterval(() => {
    triggerNextRole()
  }, 3200)

  // 跑马灯物理循环
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reduced) {
    marqueeRaf = requestAnimationFrame(stepMarquee)
  }

  // 滚入数字计数统计条观察器
  if ('IntersectionObserver' in window && metricsRef.value) {
    metricsIo = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runMetricsCountUp()
          metricsIo?.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    metricsIo.observe(metricsRef.value)
  } else {
    runMetricsCountUp()
  }

  lastScrollY = window.scrollY
  document.addEventListener('keydown', handleKeydown, true)
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', updateDeviceCapabilities, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  if (marqueeRaf !== null) cancelAnimationFrame(marqueeRaf)
  if (hoverRaf !== null) cancelAnimationFrame(hoverRaf)
  if (scrambleRaf !== null) cancelAnimationFrame(scrambleRaf)
  if (drawerCurveRaf !== null) cancelAnimationFrame(drawerCurveRaf)
  if (scrambleInterval !== null) window.clearInterval(scrambleInterval)
  if (clockTimer !== null) window.clearInterval(clockTimer)
  if (toastTimer !== null) window.clearTimeout(toastTimer)
  metricsIo?.disconnect()

  if (typeof document !== 'undefined') {
    document.documentElement.style.overflow = ''
    document.removeEventListener('keydown', handleKeydown, true)
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', handleScroll)
    window.removeEventListener('resize', updateDeviceCapabilities)
  }
})
</script>

<template>
  <div class="editorial-root" :class="{ 'is-night': isNight }">
    <!-- 要素 #1：开场多语言/品牌黑幕弧形预加载 -->
    <PreloaderCurtain ref="preloaderRef" />

    <!-- 要素 #11（下）：全局纸张胶片微噪点纹理层 -->
    <div class="film-grain-overlay" aria-hidden="true"></div>

    <!-- 要素 #8：顶部悬浮玻璃药丸导航栏（Floating Glass Pill Nav） -->
    <header class="floating-pill-header">
      <nav class="glass-pill-nav" aria-label="主导航">
        <a
          href="#top"
          class="pill-logo"
          aria-label="Junday 首页顶部"
          @click.prevent="scrollToSection('top')"
        >
          <span class="logo-orb">
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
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
          <span class="logo-text">Junday</span>
        </a>

        <div class="pill-links">
          <a
            v-for="item in navLinks"
            :key="item.id"
            :href="`#${item.id}`"
            class="pill-link"
            :class="{ 'is-active': activeSection === item.id }"
            @click.prevent="scrollToSection(item.id)"
          >
            {{ item.label }}
          </a>
          <a href="/guide/" class="pill-guide-link">
            <span>AI 商业指南</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="pill-actions">
          <button
            type="button"
            class="theme-switch-btn"
            :aria-label="isNight ? '切换为日刊暖纸主题' : '切换为夜刊深黑主题'"
            @click="toggleTheme"
          >
            <svg
              v-if="isNight"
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
              v-else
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
            <span class="theme-label">{{ isNight ? '夜刊' : '日刊' }}</span>
          </button>

          <button
            type="button"
            class="pill-mobile-menu"
            aria-label="打开导航抽屉"
            :aria-expanded="sideDrawerOpen"
            @click="sideDrawerOpen = !sideDrawerOpen"
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>

    <!-- 要素 #6（上）：滚动触发的右上角「磁性圆球汉堡菜单」 -->
    <div
      class="floating-burger-wrap"
      :class="{ 'is-shown': showFloatingBurger || sideDrawerOpen }"
    >
      <MagneticCircle
        :size="60"
        variant="burger"
        :aria-label="sideDrawerOpen ? '关闭全屏导航菜单' : '打开全屏导航菜单'"
        @click="sideDrawerOpen = !sideDrawerOpen"
      >
        <span class="burger-bars" :class="{ 'is-open': sideDrawerOpen }" aria-hidden="true">
          <i></i>
          <i></i>
        </span>
      </MagneticCircle>
    </div>

    <!-- 要素 #13：Rauno 风格极简右侧视觉刻度进度尺 -->
    <MinimapScrubber :chapters="scrubberChapters" @jump="scrollToSection" />

    <main id="top" class="editorial-main">
      <!-- ========================================================
           首屏 Hero：点阵流体波纹 + 贴边经纬地球 + 字符解密 + 速度跑马灯
           ======================================================== -->
      <section class="hero-section">
        <!-- 要素 #10：交互式点阵流体波纹 Canvas -->
        <DotWaveCanvas :is-night="isNight" />

        <!-- 要素 #3：贴边「坐标 + 缓转经纬地球」胶囊（桌面端左侧贴边，精算宽度绝不遮挡正文） -->
        <div class="located-badge" aria-label="Based in China">
          <div class="located-copy">
            <span class="located-k">Based in</span>
            <span class="located-v">China</span>
          </div>
          <div class="globe-orb" aria-hidden="true">
            <svg class="globe-svg" viewBox="0 0 36 36" width="26" height="26">
              <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" stroke-width="1.2" />
              <ellipse cx="18" cy="18" rx="7.5" ry="14" fill="none" stroke="currentColor" stroke-width="1.1" />
              <ellipse cx="18" cy="18" rx="14" ry="5.5" fill="none" stroke="currentColor" stroke-width="1" />
              <line x1="4" y1="18" x2="32" y2="18" stroke="currentColor" stroke-width="1" />
              <line x1="18" y1="4" x2="18" y2="32" stroke="currentColor" stroke-width="1" />
            </svg>
          </div>
        </div>

        <div class="container hero-container">
          <!-- 杂志封面眉标行 -->
          <div class="issue-bar">
            <span class="mono-label">{{ brandMeta.eyebrow }}</span>
            <span class="mono-label issue-edition">{{ brandMeta.issueLabel }}</span>
          </div>

          <div class="hero-grid">
            <div class="hero-primary">
              <h1 class="hero-headline">
                用 AI 重构内容营销，<br class="desktop-br" />做有<em class="headline-accent">复利</em>的个人与商业品牌。
              </h1>

              <!-- 要素 #9：字符矩阵解密切换身份句 -->
              <p class="hero-scramble-sentence">
                我是 <strong>Junday</strong>，一位长期深耕
                <button
                  type="button"
                  class="scramble-chip"
                  title="点击或悬停切换领域标签"
                  @mouseenter="triggerNextRole"
                  @click="triggerNextRole"
                >
                  <span class="scramble-dot" aria-hidden="true"></span>
                  <span class="scramble-text">{{ scrambleDisplay }}</span>
                </button>
                的实践者。
              </p>

              <p class="hero-lead">
                长期实践于 AI 工程落地、内容营销体系与品牌增长模型的交叉地带——不追逐转瞬即逝的流量噪音，专注把前沿技术与底层商业逻辑，打磨成可复制的增长系统。
              </p>

              <div class="hero-actions">
                <a
                  href="#works"
                  class="btn-primary"
                  @click.prevent="scrollToSection('works')"
                >
                  <span>探索代表作品</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a href="/guide/" class="btn-secondary">
                  <span>进入 AI 商业指南</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="/min-profit-model"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-ghost"
                >
                  <span>最小盈利模型</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div class="hero-footnote">
                <span class="footnote-item">
                  <span class="footnote-k">LOCATION</span>
                  <span class="footnote-v">China · GMT+8</span>
                </span>
                <span class="footnote-sep" aria-hidden="true">/</span>
                <span class="footnote-item">
                  <span class="footnote-k">FOCUS</span>
                  <span class="footnote-v">内容营销 · Applied AI · 品牌复利</span>
                </span>
              </div>
            </div>

            <!-- 右侧：当期焦点 / NOW 杂志卡片 -->
            <aside class="now-card" aria-label="当期焦点">
              <div class="now-header">
                <span class="now-status">
                  <span class="status-dot" aria-hidden="true"></span>
                  <span class="mono-label">{{ nowFocus.label }}</span>
                </span>
                <span class="mono-label muted">{{ nowFocus.edition }}</span>
              </div>

              <p class="now-summary">{{ nowFocus.summary }}</p>

              <ol class="now-list">
                <li v-for="item in nowFocus.items" :key="item.code" class="now-item">
                  <div class="now-item-top">
                    <span class="mono-code">{{ item.code }}</span>
                    <h2 class="now-item-title">{{ item.title }}</h2>
                  </div>
                  <p class="now-item-detail">{{ item.detail }}</p>
                </li>
              </ol>
            </aside>
          </div>
        </div>

        <!-- 要素 #2：首屏底部 200px 级速度感应跑马灯 -->
        <div
          class="velocity-marquee"
          aria-hidden="true"
          @mouseenter="marqueeHovered = true"
          @mouseleave="marqueeHovered = false"
        >
          <div
            ref="marqueeTrackRef"
            class="marquee-track"
            :style="{ transform: `translate3d(${marqueeOffset.toFixed(1)}px, 0, 0)` }"
          >
            <div class="marquee-segment">
              <span>{{ marqueeText }}</span>
              <span>{{ marqueeText }}</span>
            </div>
            <div class="marquee-segment">
              <span>{{ marqueeText }}</span>
              <span>{{ marqueeText }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 滚入数字计数统计条 -->
      <section ref="metricsRef" class="metrics-strip" aria-label="核心坐标数据">
        <div class="container">
          <div class="metrics-grid">
            <div v-for="(metric, idx) in statMetrics" :key="metric.code" class="metric-cell">
              <span class="mono-label muted">{{ metric.code }}</span>
              <div class="metric-number">
                <template v-if="metric.symbol">{{ metric.symbol }}</template>
                <template v-else>
                  {{ metricDisplayValues[idx] }}<span class="metric-suffix">{{ metric.suffix }}</span>
                </template>
              </div>
              <div class="metric-label">{{ metric.label }}</div>
              <p class="metric-note">{{ metric.note }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ========================================================
           中段内容包裹层：嵌入 Anthony Fu 风格背景边缘「水墨分形枝桠」
           ======================================================== -->
      <div class="ambient-mid-wrapper">
        <AmbientBranchCanvas :is-night="isNight" />

        <!-- SECTION 01：核心主张 + 要素 #4 150px 磁性大圆球 CTA -->
        <section id="pillars" class="editorial-section">
          <div class="container">
            <div class="manifesto-banner">
              <div class="manifesto-copy">
                <p class="mono-label accent-label">SECTION 01 · EDITORIAL MANIFESTO</p>
                <h2 class="section-title">核心主张</h2>
                <p class="manifesto-lead">
                  技术周期每十八个月刷新一次，但<strong>信任积累</strong>、<strong>效率杠杆</strong>与<strong>盈利模型</strong>的底层规律始终不变。
                </p>
              </div>

              <!-- 要素 #4：Dennis 经典 150px 磁性大圆球 CTA -->
              <div class="manifesto-cta-wrap">
                <MagneticCircle
                  :size="150"
                  variant="dark"
                  aria-label="了解更多关于 Junday"
                  @click="scrollToSection('about')"
                >
                  <span class="mc-en">ABOUT ME</span>
                  <span class="mc-cn">关于我 ↓</span>
                </MagneticCircle>
              </div>
            </div>

            <div class="pillars-grid">
              <article
                v-for="pillar in editorialPillars"
                :key="pillar.number"
                class="pillar-column"
              >
                <div class="pillar-top">
                  <span class="pillar-num">{{ pillar.number }}</span>
                  <span class="mono-label muted">{{ pillar.enLabel }}</span>
                </div>

                <h3 class="pillar-title">{{ pillar.title }}</h3>
                <p class="pillar-thesis">{{ pillar.thesis }}</p>
                <p class="pillar-desc">{{ pillar.description }}</p>

                <ul class="keyword-list">
                  <li v-for="kw in pillar.keywords" :key="kw" class="keyword-chip">
                    {{ kw }}
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <!-- SECTION 02：代表作品与公开资产（要素 #5 悬停画册浮卡 + 移动端直出卡片） -->
        <section id="works" class="editorial-section section-tinted">
          <div class="container">
            <div class="section-head">
              <div>
                <p class="mono-label accent-label">SECTION 02 · SELECTED WORKS & PUBLIC ASSETS</p>
                <h2 class="section-title">代表作品与公开资产</h2>
              </div>
              <p class="section-note">
                悬停任意作品行预览微缩画册视觉，点击直达线上专题或展开深度方法论。
              </p>
            </div>

            <!-- 桌面端：极简杂志高对比编目行（悬停唤起 4:3 画册浮卡 + 赤陶光标） -->
            <div
              class="catalog-list desktop-works-catalog"
              @mouseleave="handleWorkListLeave"
              @mousemove="handleWorkMove"
            >
              <div
                v-for="(work, idx) in selectedWorks"
                :key="work.index"
                class="catalog-row"
                :class="{ 'is-hovered': hoverCardVisible && hoveredWorkIndex === idx }"
                @mouseenter="handleWorkEnter(idx, $event)"
              >
                <template v-if="work.href">
                  <a
                    :href="work.href"
                    :target="work.href.startsWith('/min-profit-model') ? '_blank' : undefined"
                    :rel="work.href.startsWith('/min-profit-model') ? 'noopener noreferrer' : undefined"
                    class="catalog-link-wrap"
                  >
                    <div class="catalog-index">
                      <span class="serif-index">{{ work.index }}</span>
                      <span class="mono-status">{{ work.status }}</span>
                    </div>

                    <div class="catalog-title-col">
                      <h3 class="catalog-title">{{ work.title }}</h3>
                      <p class="catalog-sub-inline">{{ work.summary }}</p>
                    </div>

                    <div class="catalog-meta-col">
                      <span class="mono-cat">{{ work.category }}</span>
                      <div class="tag-row">
                        <span v-for="tag in work.tags" :key="tag" class="subtle-tag">
                          {{ tag }}
                        </span>
                      </div>
                    </div>

                    <div class="catalog-year-col">
                      <span class="mono-year">{{ work.year }}</span>
                      <span class="catalog-cta">
                        {{ work.ctaText }}
                        <span class="cta-arrow" aria-hidden="true">↗</span>
                      </span>
                    </div>
                  </a>
                </template>

                <template v-else>
                  <button
                    type="button"
                    class="catalog-link-wrap is-button"
                    @click="openWorkDetail(work)"
                  >
                    <div class="catalog-index">
                      <span class="serif-index">{{ work.index }}</span>
                      <span class="mono-status">{{ work.status }}</span>
                    </div>

                    <div class="catalog-title-col">
                      <h3 class="catalog-title">{{ work.title }}</h3>
                      <p class="catalog-sub-inline">{{ work.summary }}</p>
                    </div>

                    <div class="catalog-meta-col">
                      <span class="mono-cat">{{ work.category }}</span>
                      <div class="tag-row">
                        <span v-for="tag in work.tags" :key="tag" class="subtle-tag">
                          {{ tag }}
                        </span>
                      </div>
                    </div>

                    <div class="catalog-year-col">
                      <span class="mono-year">{{ work.year }}</span>
                      <span class="catalog-cta">
                        {{ work.ctaText }}
                        <span class="cta-arrow" aria-hidden="true">→</span>
                      </span>
                    </div>
                  </button>
                </template>
              </div>
            </div>

            <!-- 移动端 / 触屏：直出 4:3 微缩视觉封面卡片网格 -->
            <div class="mobile-works-grid">
              <article v-for="work in selectedWorks" :key="work.index" class="mobile-work-card">
                <div class="mobile-work-preview">
                  <WorkVisualPreview :visual-id="work.visualId" compact />
                </div>
                <div class="mobile-work-body">
                  <div class="mobile-work-meta">
                    <span class="mono-label accent-label">{{ work.index }} · {{ work.category }}</span>
                    <span class="mono-label muted">{{ work.year }}</span>
                  </div>
                  <h3 class="mobile-work-title">{{ work.title }}</h3>
                  <p class="mobile-work-summary">{{ work.summary }}</p>
                  <div class="tag-row">
                    <span v-for="tag in work.tags" :key="tag" class="subtle-tag">{{ tag }}</span>
                  </div>
                  <div class="mobile-work-foot">
                    <a
                      v-if="work.href"
                      :href="work.href"
                      :target="work.href.startsWith('/min-profit-model') ? '_blank' : undefined"
                      :rel="work.href.startsWith('/min-profit-model') ? 'noopener noreferrer' : undefined"
                      class="mobile-work-cta"
                    >
                      {{ work.ctaText }} <span aria-hidden="true">↗</span>
                    </a>
                    <button
                      v-else
                      type="button"
                      class="mobile-work-cta is-btn"
                      @click="openWorkDetail(work)"
                    >
                      {{ work.ctaText }} <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <!-- SECTION 03：精选思考（杂志目录 + 页内毛玻璃抽屉全文阅读） -->
        <section id="essays" class="editorial-section">
          <div class="container">
            <div class="section-head">
              <div>
                <p class="mono-label accent-label">SECTION 03 · ESSAYS & NOTES</p>
                <h2 class="section-title">精选思考</h2>
              </div>
              <p class="section-note">
                写给一线创始人与独立创作者的商业观察笔记。点击任意篇目即可在页内展开全文阅读。
              </p>
            </div>

            <div class="essays-list">
              <article
                v-for="essay in featuredEssays"
                :key="essay.id"
                class="essay-card"
              >
                <button
                  type="button"
                  class="essay-trigger"
                  @click="openEssay(essay.id)"
                >
                  <div class="essay-meta-col">
                    <span class="essay-issue">{{ essay.issue }}</span>
                    <span class="mono-label muted">{{ essay.category }}</span>
                    <span class="essay-meta-sub">{{ essay.date }} · {{ essay.readTime }}</span>
                  </div>

                  <div class="essay-content-col">
                    <h3 class="essay-title">{{ essay.title }}</h3>
                    <p class="essay-excerpt">{{ essay.excerpt }}</p>
                  </div>

                  <div class="essay-action-col">
                    <span class="read-link">
                      阅读全文
                      <span class="cta-arrow" aria-hidden="true">→</span>
                    </span>
                  </div>
                </button>
              </article>
            </div>
          </div>
        </section>

        <!-- SECTION 04：关于 Junday / 我在构建什么（要素 #12 Anthony Fu 内嵌图标徽章 + AI 工具栈） -->
        <section id="about" class="editorial-section section-tinted">
          <div class="container">
            <div class="section-head">
              <div>
                <p class="mono-label accent-label">SECTION 04 · ABOUT & BUILDING</p>
                <h2 class="section-title">关于 Junday 与我正在构建的事</h2>
              </div>
              <p class="section-note">
                高密度自述与个人 AI × 内容工程工具栈，把隐性经验沉淀为可公开验证的长期复利。
              </p>
            </div>

            <!-- 要素 #12：Anthony Fu 风格正文内嵌带图标微型品牌徽章 -->
            <div class="antfu-bio-box">
              <p class="bio-paragraph">
                你好，我是 <strong>Junday</strong>。过去几年我一直专注在商业内容与前沿技术的交界处，试图回答一个朴素的问题：<em>如何让小团队与超级个体，在流量红利消退后依然拥有持续增长的复利引擎？</em>
              </p>
              <p class="bio-paragraph">
                目前我正在持续维护面向创始人的公开知识库
                <a href="/guide/" class="inline-badge">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <path d="M2.5 3.2h4.2c1 0 1.3.5 1.3 1.3v8.3c0-.7-.6-1.1-1.4-1.1H2.5V3.2Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
                    <path d="M13.5 3.2H9.3c-1 0-1.3.5-1.3 1.3v8.3c0-.7.6-1.1 1.4-1.1h4.1V3.2Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
                  </svg>
                  <span>AI 商业指南</span>
                </a>
                ，并打造了帮助创业者先算清高 ROI 原点的交互工具
                <a
                  href="/min-profit-model"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-badge"
                >
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <path d="M2.5 12.5h11M4 10V7.2M7.3 10V4.5M10.6 10V6M13 10V8.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
                  </svg>
                  <span>最小盈利模型</span>
                </a>
                。
              </p>
              <p class="bio-paragraph">
                在日常实战中，我围绕
                <a
                  href="#pillars"
                  class="inline-badge"
                  @click.prevent="scrollToSection('pillars')"
                >
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <path d="M3 12.5 12.5 3M6.5 3H12.5V9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  <span>内容营销</span>
                </a>
                的信任基建方法论，用多角色协作的
                <button
                  type="button"
                  class="inline-badge"
                  @click="openWorkDetail(selectedWorks[2])"
                >
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <circle cx="4" cy="8" r="2" stroke="currentColor" stroke-width="1.3" />
                    <circle cx="12" cy="4.2" r="2" stroke="currentColor" stroke-width="1.3" />
                    <circle cx="12" cy="11.8" r="2" stroke="currentColor" stroke-width="1.3" />
                    <path d="M5.8 7.1 10.2 5M5.8 8.9 10.2 11" stroke="currentColor" stroke-width="1.2" />
                  </svg>
                  <span>AI Agent</span>
                </button>
                工作流承接调研、生产与分发，同时通过
                <button
                  type="button"
                  class="inline-badge"
                  @click="openWorkDetail(selectedWorks[3])"
                >
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <path d="M8 2.2 13 5v6l-5 2.8L3 11V5l5-2.8Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
                  </svg>
                  <span>独立品牌</span>
                </button>
                实验把思考和代码持续开源沉淀在
                <a
                  :href="brandMeta.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-badge"
                >
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
                    <path d="M8 1.5a6.5 6.5 0 0 0-2.05 12.67c.32.06.44-.14.44-.31v-1.1c-1.8.39-2.18-.76-2.18-.76-.29-.75-.72-.95-.72-.95-.59-.4.04-.39.04-.39.65.05 1 .67 1 .67.58 1 1.52.71 1.9.54.06-.42.23-.71.41-.87-1.44-.16-2.95-.72-2.95-3.2 0-.71.25-1.29.67-1.74-.07-.16-.29-.82.06-1.72 0 0 .55-.18 1.79.66a6.2 6.2 0 0 1 3.26 0c1.24-.84 1.79-.66 1.79-.66.35.9.13 1.56.06 1.72.42.45.67 1.03.67 1.74 0 2.49-1.52 3.04-2.96 3.2.23.2.44.6.44 1.2v1.78c0 .17.12.37.45.31A6.5 6.5 0 0 0 8 1.5Z" />
                  </svg>
                  <span>GitHub</span>
                </a>
                与独立域名 <strong>junday.net</strong> 之上。
              </p>
            </div>

            <!-- 我的 AI × 内容工具栈 -->
            <div class="stack-header">
              <span class="mono-label accent-label">TOOLKIT · MY AI × CONTENT STACK</span>
              <span class="mono-label muted">日常高频运转的生产力底座</span>
            </div>
            <div class="stack-grid">
              <div v-for="group in toolStackGroups" :key="group.code" class="stack-card">
                <div class="stack-card-top">
                  <span class="mono-label accent-label">{{ group.code }}</span>
                  <h3 class="stack-title">{{ group.title }}</h3>
                  <p class="stack-subtitle">{{ group.subtitle }}</p>
                </div>
                <ul class="stack-items">
                  <li v-for="item in group.items" :key="item.name" class="stack-item">
                    <span class="stack-item-name">{{ item.name }}</span>
                    <span class="stack-item-role">{{ item.role }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- 合作与交流方向 -->
            <div class="topics-header">
              <span class="mono-label accent-label">COLLABORATION · 欢迎碰撞的方向</span>
            </div>
            <div class="topics-grid">
              <div v-for="topic in collaborationTopics" :key="topic.code" class="topic-card">
                <span class="mono-label accent-label">{{ topic.code }}</span>
                <h3 class="topic-title">{{ topic.title }}</h3>
                <p class="topic-desc">{{ topic.description }}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>

    <!-- ========================================================
         要素 #7：弧形过渡深炭黑电影感页脚（Curved Dark Footer）
         ======================================================== -->
    <footer id="connect" ref="footerRef" class="curved-dark-footer">
      <!-- 顶部随滚动动态展平的 SVG 下凹圆弧过渡 -->
      <div class="footer-arc-wrap" aria-hidden="true">
        <svg class="footer-arc-svg" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path :d="footerArcCurve" fill="#1C1D20" />
        </svg>
      </div>

      <div class="footer-body">
        <div class="container">
          <p class="mono-label footer-kicker">SECTION 05 · LET'S BUILD COMPOUNDING THINGS</p>

          <div class="footer-hero-row">
            <h2 class="footer-giant-title">
              一起做<br />有<em>复利</em>的事。
            </h2>

            <!-- 150px 磁性大圆球联系按钮 -->
            <div class="footer-cta-orb">
              <MagneticCircle
                tag="a"
                :href="`mailto:${brandMeta.email}`"
                :size="150"
                variant="footer"
                aria-label="发送邮件给 Junday"
                @click.prevent="copyEmail"
              >
                <span class="mc-en">GET IN TOUCH</span>
                <span class="mc-cn">一起聊聊 ↗</span>
              </MagneticCircle>
            </div>
          </div>

          <div class="footer-divider"></div>

          <!-- 交互式联系胶囊 + 快捷直达 -->
          <div class="footer-capsules-row">
            <button type="button" class="footer-pill-btn is-primary" @click="copyEmail">
              <span class="pill-dot"></span>
              <span>{{ brandMeta.email }}</span>
              <span class="pill-hint">点击复制</span>
            </button>

            <a
              :href="brandMeta.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-pill-btn"
            >
              <span>{{ brandMeta.githubHandle }}</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a href="/guide/" class="footer-pill-btn">
              <span>《AI 商业指南》</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="/min-profit-model"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-pill-btn"
            >
              <span>最小盈利模型</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <!-- 底部元信息 + 实时 GMT+8 时钟 + Junday 手写体 SVG 签名描边 -->
          <div class="footer-meta-bar">
            <div class="footer-meta-col">
              <span class="footer-meta-k">EDITION</span>
              <span class="footer-meta-v">{{ brandMeta.copyright }}</span>
            </div>

            <div class="footer-meta-col">
              <span class="footer-meta-k">LOCAL TIME · GMT+8</span>
              <span class="footer-meta-v is-clock">{{ localTimeStr }}</span>
            </div>

            <!-- Junday 手写体 SVG 签名描边绘制动画 -->
            <div class="footer-signature-col">
              <span class="footer-meta-k">SIGNED BY</span>
              <svg
                class="signature-svg"
                :class="{ 'is-drawn': signatureDrawn }"
                viewBox="0 0 220 56"
                width="165"
                height="42"
                aria-label="Junday 手写体签名"
              >
                <path
                  class="sig-stroke"
                  d="M28 12 C28 32, 24 46, 13 47 C6 47, 5 40, 12 36 C22 31, 36 28, 44 25 C43 34, 48 39, 55 34 C60 30, 63 23, 66 23 C65 32, 69 37, 75 33 C80 29, 84 22, 88 23 C87 32, 92 36, 98 32 C104 28, 108 21, 114 23 C111 33, 117 37, 124 31 C131 25, 136 10, 140 8 C136 22, 133 36, 141 35 C148 34, 154 24, 160 23 C156 32, 162 37, 169 31 C175 26, 180 21, 184 23 C181 34, 178 46, 168 49 C161 51, 162 43, 175 38 C189 33, 202 31, 212 30"
                  fill="none"
                  stroke="#e7dfd2"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  class="sig-accent"
                  d="M18 14 C30 11, 44 10, 56 12"
                  fill="none"
                  stroke="#d9644a"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />
              </svg>
            </div>

            <div class="footer-meta-actions">
              <button type="button" class="footer-mini-btn" @click="replayPreloader">
                重播开场 ✦
              </button>
              <button type="button" class="footer-mini-btn" @click="scrollToSection('top')">
                回到顶部 ↑
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>

    <!-- ========================================================
         要素 #5（浮层）：桌面端鼠标跟随 4:3 画册浮卡 + 赤陶「查看 ↗」光标
         （始终参与 SSR，避免 VitePress .lean.js 裁剪动态挂载静态块）
         ======================================================== -->
    <div
      class="hover-preview-card"
      :class="{ 'is-enabled': hoverCardEnabled, 'is-visible': hoverCardEnabled && hoverCardVisible }"
      :style="{
        transform: `translate3d(${cardPos.x.toFixed(1)}px, ${cardPos.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${hoverCardVisible ? 1 : 0.72})`,
      }"
      aria-hidden="true"
    >
      <div
        class="hover-preview-reel"
        :style="{ transform: `translate3d(0, -${hoveredWorkIndex * 100}%, 0)` }"
      >
        <div v-for="work in selectedWorks" :key="work.index" class="hover-preview-slide">
          <WorkVisualPreview :visual-id="work.visualId" />
        </div>
      </div>
    </div>

    <div
      class="hover-preview-cursor"
      :class="{ 'is-enabled': hoverCardEnabled, 'is-visible': hoverCardEnabled && hoverCardVisible }"
      :style="{
        transform: `translate3d(${cursorPos.x.toFixed(1)}px, ${cursorPos.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${hoverCardVisible ? 1 : 0.3})`,
      }"
      aria-hidden="true"
    >
      <span>查看 ↗</span>
    </div>

    <!-- ========================================================
         要素 #6（下）：SVG 弧形深炭黑全屏侧拉导航抽屉
         ======================================================== -->
    <Transition name="side-drawer">
      <div
        v-if="sideDrawerOpen"
        class="side-drawer-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="全屏导航抽屉"
        @click.self="sideDrawerOpen = false"
      >
        <div class="side-drawer-shell">
          <svg
            class="side-drawer-curve"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path :d="drawerCurvePath" fill="#1C1D20" />
          </svg>

          <div class="side-drawer-panel">
            <div class="side-drawer-top">
              <span class="mono-label">NAVIGATION · JUNDAY.NET</span>
              <button
                type="button"
                class="side-drawer-close"
                aria-label="关闭侧拉菜单"
                @click="sideDrawerOpen = false"
              >
                关闭 ESC
              </button>
            </div>

            <nav class="side-drawer-nav" aria-label="侧栏大号导航">
              <a
                v-for="(item, idx) in navLinks"
                :key="item.id"
                :href="`#${item.id}`"
                class="side-nav-item"
                :class="{ 'is-active': activeSection === item.id }"
                @click.prevent="scrollToSection(item.id)"
              >
                <span class="side-nav-idx">0{{ idx + 1 }}</span>
                <span class="side-nav-label">{{ item.label }}</span>
              </a>
            </nav>

            <div class="side-drawer-assets">
              <span class="mono-label">FEATURED DESTINATIONS</span>
              <div class="side-asset-links">
                <a href="/guide/" class="side-asset-chip">《AI 商业指南》文档站 ↗</a>
                <a
                  href="/min-profit-model"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="side-asset-chip"
                >
                  企业最小盈利模型 ↗
                </a>
                <a
                  :href="brandMeta.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="side-asset-chip"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <div class="side-drawer-foot">
              <button type="button" class="side-util-btn" @click="toggleTheme">
                切换为{{ isNight ? '日刊暖纸' : '夜刊深黑' }}
              </button>
              <button type="button" class="side-util-btn" @click="replayPreloader">
                重播开场幕布 ✦
              </button>
              <button type="button" class="side-util-btn" @click="copyEmail">
                复制邮箱 {{ brandMeta.email }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- ========================================================
         页内毛玻璃阅读抽屉（文章全文 & 作品方法论说明）
         ======================================================== -->
    <Transition name="drawer-fade">
      <div
        v-if="isReaderOpen"
        class="reader-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="activeEssay ? activeEssay.title : activeWork?.title"
        @click.self="closeReader"
      >
        <div ref="readerPanelRef" class="reader-panel" tabindex="-1">
          <div class="reader-topbar">
            <div class="reader-topbar-meta">
              <span v-if="activeEssay" class="mono-label accent-label">
                {{ activeEssay.issue }} · {{ activeEssay.category }}
              </span>
              <span v-else-if="activeWork" class="mono-label accent-label">
                WORK {{ activeWork.index }} · {{ activeWork.category }}
              </span>
            </div>
            <button
              type="button"
              class="reader-close"
              aria-label="关闭阅读视图"
              @click="closeReader"
            >
              <span>关闭</span>
              <span class="close-key">ESC</span>
            </button>
          </div>

          <!-- 文章全文阅读 -->
          <div v-if="activeEssay" class="reader-scroll">
            <article class="reader-article">
              <header class="reader-header">
                <p class="mono-label muted">
                  {{ activeEssay.date }} · {{ activeEssay.readTime }} · BY JUNDAY
                </p>
                <h2 class="reader-title">{{ activeEssay.title }}</h2>
                <p class="reader-subtitle">{{ activeEssay.subtitle }}</p>
              </header>

              <blockquote class="reader-quote">
                {{ activeEssay.pullQuote }}
              </blockquote>

              <div class="reader-body">
                <section
                  v-for="(sec, sIdx) in activeEssay.sections"
                  :key="sIdx"
                  class="reader-section"
                >
                  <h3 v-if="sec.heading" class="reader-h3">{{ sec.heading }}</h3>
                  <p v-for="(p, pIdx) in sec.paragraphs" :key="pIdx">
                    {{ p }}
                  </p>
                </section>
              </div>

              <footer class="reader-footer">
                <div class="reader-nav-row">
                  <button
                    v-if="prevEssay"
                    type="button"
                    class="reader-switch"
                    @click="openEssay(prevEssay.id)"
                  >
                    <span class="mono-label muted">← 上一篇</span>
                    <span class="switch-title">{{ prevEssay.title }}</span>
                  </button>
                  <div v-else></div>

                  <button
                    v-if="nextEssay"
                    type="button"
                    class="reader-switch is-right"
                    @click="openEssay(nextEssay.id)"
                  >
                    <span class="mono-label muted">下一篇 →</span>
                    <span class="switch-title">{{ nextEssay.title }}</span>
                  </button>
                </div>
              </footer>
            </article>
          </div>

          <!-- 作品方法论说明 -->
          <div v-else-if="activeWork" class="reader-scroll">
            <article class="reader-article">
              <header class="reader-header">
                <p class="mono-label muted">
                  SELECTED WORK {{ activeWork.index }} · {{ activeWork.status }}
                </p>
                <h2 class="reader-title">{{ activeWork.title }}</h2>
                <p class="reader-subtitle">{{ activeWork.summary }}</p>
              </header>

              <div class="reader-work-visual">
                <WorkVisualPreview :visual-id="activeWork.visualId" />
              </div>

              <div class="reader-body">
                <p
                  v-for="(para, idx) in activeWork.detailParagraphs"
                  :key="idx"
                >
                  {{ para }}
                </p>
              </div>

              <footer class="reader-footer">
                <div class="work-drawer-actions">
                  <a href="/guide/" class="btn-primary">
                    浏览《AI 商业指南》完整内容 →
                  </a>
                  <button
                    type="button"
                    class="btn-secondary"
                    @click="closeReader(); scrollToSection('connect')"
                  >
                    与 Junday 交流合作
                  </button>
                </div>
              </footer>
            </article>
          </div>
        </div>
      </div>
    </Transition>

    <!-- 精致 Toast 提示 -->
    <Transition name="toast-pop">
      <div v-if="toastVisible" class="copy-toast" role="status" aria-live="polite">
        <span class="toast-dot" aria-hidden="true"></span>
        <span>{{ toastMessage }}</span>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
/* ============================================================
   双主题色彩与排版设计令牌
   默认日刊暖纸 (#F9F7F2) + 一键夜刊深黑 (#141517)
   ============================================================ */
.editorial-root {
  --paper: #f9f7f2;
  --paper-soft: #f2efe8;
  --paper-elevated: #fdfbf7;
  --ink: #171614;
  --ink-secondary: #534f49;
  --ink-muted: #787269;
  --accent: #b84a39;
  --accent-deep: #96392b;
  --accent-soft: rgba(184, 74, 57, 0.1);
  --rule: rgba(23, 22, 20, 0.12);
  --rule-strong: rgba(23, 22, 20, 0.24);
  --pill-bg: rgba(249, 247, 242, 0.78);
  --pill-border: rgba(23, 22, 20, 0.12);
  --pill-shadow: 0 10px 32px rgba(23, 22, 20, 0.08);
  --badge-bg: rgba(23, 22, 20, 0.055);
  --badge-border: rgba(23, 22, 20, 0.13);
  --marquee-color: rgba(23, 22, 20, 0.11);

  --font-display: 'Instrument Serif', 'Newsreader', 'Noto Serif SC', Georgia, serif;
  --font-serif: 'Newsreader', 'Noto Serif SC', 'Songti SC', 'STSong',
    'Noto Serif CJK SC', Georgia, serif;
  --font-sans: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB',
    'Noto Sans SC', 'Helvetica Neue', sans-serif;
  --font-mono: 'SF Mono', 'JetBrains Mono', ui-monospace, Menlo, Monaco, Consolas, monospace;

  position: relative;
  min-height: 100vh;
  background-color: var(--paper);
  color: var(--ink);
  font-family: var(--font-sans);
  line-height: 1.72;
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  transition: background-color 0.35s ease, color 0.35s ease;
}

.editorial-root.is-night {
  --paper: #141517;
  --paper-soft: #1a1b1f;
  --paper-elevated: #1e2025;
  --ink: #f3efe7;
  --ink-secondary: #b9b3a9;
  --ink-muted: #8b857c;
  --accent: #d96b52;
  --accent-deep: #e8846c;
  --accent-soft: rgba(217, 107, 82, 0.16);
  --rule: rgba(243, 239, 231, 0.12);
  --rule-strong: rgba(243, 239, 231, 0.24);
  --pill-bg: rgba(24, 25, 29, 0.78);
  --pill-border: rgba(243, 239, 231, 0.14);
  --pill-shadow: 0 14px 36px rgba(0, 0, 0, 0.42);
  --badge-bg: rgba(243, 239, 231, 0.08);
  --badge-border: rgba(243, 239, 231, 0.16);
  --marquee-color: rgba(243, 239, 231, 0.1);
}

.editorial-root *,
.editorial-root *::before,
.editorial-root *::after {
  box-sizing: border-box;
}

.editorial-root :focus {
  outline: none;
}

.editorial-root :focus-visible {
  outline: 1.5px solid var(--accent);
  outline-offset: 2px;
}

/* 纸张胶片微噪点层 */
.film-grain-overlay {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 90;
  opacity: 0.032;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 32px;
}

.mono-label {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  line-height: 1.4;
}

.muted {
  color: var(--ink-muted);
}

.accent-label {
  color: var(--accent);
}

/* ============================================================
   要素 #8：顶部悬浮玻璃药丸导航栏（Floating Glass Pill Nav）
   ============================================================ */
.floating-pill-header {
  position: fixed;
  top: 18px;
  left: 0;
  right: 0;
  z-index: 60;
  display: flex;
  justify-content: center;
  padding: 0 16px;
  pointer-events: none;
}

.glass-pill-nav {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 7px 9px 7px 10px;
  border-radius: 999px;
  background: var(--pill-bg);
  border: 1px solid var(--pill-border);
  box-shadow: var(--pill-shadow);
  backdrop-filter: blur(14px) saturate(140%);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
  max-width: 100%;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

.pill-logo {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  text-decoration: none;
  color: var(--ink);
  padding-right: 6px;
  flex-shrink: 0;
}

.logo-orb {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--ink);
  color: var(--paper);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s ease;
}

.pill-logo:hover .logo-orb {
  transform: rotate(-10deg) scale(1.06);
  background: var(--accent);
  color: #fdfbf7;
}

.logo-text {
  font-family: var(--font-display);
  font-size: 20px;
  letter-spacing: -0.01em;
  line-height: 1;
}

.pill-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.pill-link {
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 13.5px;
  color: var(--ink-secondary);
  text-decoration: none;
  transition: color 0.2s ease, background-color 0.2s ease;
  white-space: nowrap;
}

.pill-link:hover,
.pill-link.is-active {
  color: var(--ink);
  background: var(--badge-bg);
}

.pill-guide-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: 4px;
  padding: 6px 13px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
  color: var(--accent);
  background: var(--accent-soft);
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.pill-guide-link:hover {
  background: var(--accent);
  color: #fdfbf7;
}

.pill-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.theme-switch-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--rule);
  background: transparent;
  color: var(--ink);
  font-size: 12.5px;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
  white-space: nowrap;
}

.theme-switch-btn:hover {
  background: var(--badge-bg);
  border-color: var(--rule-strong);
}

.pill-mobile-menu {
  display: none;
  appearance: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--rule);
  background: transparent;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 4px;
  cursor: pointer;
  padding: 0;
}

.pill-mobile-menu span {
  width: 13px;
  height: 1.5px;
  background: var(--ink);
  border-radius: 2px;
}

/* ============================================================
   要素 #6（上）：右上角磁性圆球汉堡按钮
   ============================================================ */
.floating-burger-wrap {
  position: fixed;
  top: 20px;
  right: 24px;
  z-index: 85;
  transform: scale(0.3);
  opacity: 0;
  pointer-events: none;
  transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
}

.floating-burger-wrap.is-shown {
  transform: scale(1);
  opacity: 1;
  pointer-events: auto;
}

.burger-bars {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 20px;
}

.burger-bars i {
  display: block;
  width: 100%;
  height: 1.5px;
  background: currentColor;
  border-radius: 2px;
  transition: transform 0.3s ease;
}

.burger-bars.is-open i:first-child {
  transform: translateY(3.75px) rotate(45deg);
}

.burger-bars.is-open i:last-child {
  transform: translateY(-3.75px) rotate(-45deg);
}

/* ============================================================
   首屏 Hero（点阵波浪 + 贴边经纬地球 + 字符解密 + 跑马灯）
   ============================================================ */
.hero-section {
  position: relative;
  min-height: 100vh;
  padding: 112px 0 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  border-bottom: 1px solid var(--rule);
}

.hero-container {
  position: relative;
  z-index: 2;
  width: 100%;
  padding-bottom: 24px;
}

/* 要素 #3：贴边「坐标 + 缓转经纬地球」胶囊（宽度 ~130px，1440px 下距正文左缘留 32px 安全净空） */
.located-badge {
  position: absolute;
  left: 0;
  top: 52%;
  transform: translateY(-50%);
  z-index: 5;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 9px 8px 16px;
  background: #1c1d20;
  color: #f4f1ea;
  border-radius: 0 999px 999px 0;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-left: none;
  cursor: default;
}

.located-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.located-k {
  font-family: var(--font-mono);
  font-size: 8.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(244, 241, 234, 0.58);
}

.located-v {
  font-size: 12px;
  font-weight: 500;
  color: #f4f1ea;
}

.globe-orb {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  color: #f4f1ea;
  display: flex;
  align-items: center;
  justify-content: center;
}

.globe-svg {
  animation: globe-spin 16s linear infinite;
}

.located-badge:hover .globe-svg {
  animation-duration: 5s;
}

@keyframes globe-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.issue-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding-bottom: 16px;
  margin-bottom: 42px;
  border-bottom: 1px solid var(--rule);
  color: var(--ink-muted);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.32fr) minmax(300px, 0.78fr);
  gap: 48px;
  align-items: start;
}

.hero-headline {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(36px, 4.7vw, 60px);
  font-weight: 600;
  line-height: 1.18;
  letter-spacing: -0.025em;
  color: var(--ink);
}

.headline-accent {
  font-style: italic;
  color: var(--accent);
  font-weight: 600;
  padding: 0 3px;
}

/* 要素 #9：字符矩阵解密身份句 */
.hero-scramble-sentence {
  margin: 24px 0 0;
  font-size: clamp(16px, 1.65vw, 19px);
  line-height: 1.7;
  color: var(--ink);
}

.scramble-chip {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 4px;
  padding: 2px 12px 3px;
  border-radius: 999px;
  border: 1px solid var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.9em;
  font-weight: 600;
  vertical-align: baseline;
  cursor: pointer;
  min-width: 142px;
  justify-content: center;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.scramble-chip:hover {
  background: var(--accent);
  color: #fdfbf7;
}

.scramble-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  flex-shrink: 0;
}

.hero-lead {
  margin: 16px 0 0;
  max-width: 620px;
  font-size: 16px;
  line-height: 1.85;
  color: var(--ink-secondary);
}

.hero-actions {
  margin-top: 30px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.btn-primary,
.btn-secondary,
.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 22px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.22s ease, background-color 0.22s ease, border-color 0.22s ease, color 0.22s ease;
}

.btn-primary {
  background: var(--ink);
  color: var(--paper);
  border: 1px solid var(--ink);
}

.btn-primary:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #fdfbf7;
  transform: translateY(-2px);
}

.btn-secondary {
  background: var(--paper-elevated);
  color: var(--ink);
  border: 1px solid var(--rule-strong);
}

.btn-secondary:hover {
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-2px);
}

.btn-ghost {
  background: transparent;
  color: var(--ink-secondary);
  border: 1px solid transparent;
  padding-left: 12px;
  padding-right: 12px;
}

.btn-ghost:hover {
  color: var(--accent);
}

.hero-footnote {
  margin-top: 34px;
  padding-top: 18px;
  border-top: 1px solid var(--rule);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
  font-size: 12.5px;
}

.footnote-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.footnote-k {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  color: var(--accent);
}

.footnote-v {
  color: var(--ink-secondary);
}

.footnote-sep {
  color: var(--rule-strong);
}

/* 当期焦点 NOW 卡片 */
.now-card {
  background: var(--pill-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--rule);
  border-radius: 16px;
  padding: 24px 24px 20px;
  box-shadow: 0 18px 42px rgba(23, 22, 20, 0.06);
}

.now-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--rule);
}

.now-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px var(--accent-soft);
}

.now-summary {
  margin: 14px 0 18px;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--ink-secondary);
}

.now-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.now-item {
  padding-top: 12px;
  border-top: 1px dashed var(--rule);
}

.now-item-top {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.mono-code {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent);
}

.now-item-title {
  margin: 0;
  font-size: 14.5px;
  font-weight: 600;
  color: var(--ink);
}

.now-item-detail {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.65;
  color: var(--ink-muted);
}

/* ============================================================
   要素 #2：首屏底部 200px 级速度感应跑马灯
   ============================================================ */
.velocity-marquee {
  position: relative;
  z-index: 2;
  width: 100%;
  overflow: hidden;
  padding: 10px 0 18px;
  margin-top: 12px;
  user-select: none;
  border-top: 1px solid var(--rule);
}

.marquee-track {
  display: flex;
  width: max-content;
  will-change: transform;
}

.marquee-segment {
  display: flex;
  flex-shrink: 0;
}

.marquee-segment span {
  font-family: var(--font-display);
  font-size: clamp(64px, 11vw, 178px);
  line-height: 0.94;
  letter-spacing: -0.02em;
  white-space: nowrap;
  padding-right: 0.3em;
  color: var(--marquee-color);
  transition: color 0.3s ease;
}

.velocity-marquee:hover .marquee-segment span {
  color: var(--accent-soft);
}

/* ============================================================
   滚入数字计数统计条
   ============================================================ */
.metrics-strip {
  background: var(--paper-soft);
  border-bottom: 1px solid var(--rule);
  padding: 40px 0;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.metric-cell {
  padding-left: 20px;
  border-left: 1px solid var(--rule);
}

.metric-cell:first-child {
  padding-left: 0;
  border-left: none;
}

.metric-number {
  margin-top: 8px;
  font-family: var(--font-display);
  font-size: clamp(40px, 4.4vw, 58px);
  line-height: 1;
  color: var(--ink);
  letter-spacing: -0.02em;
}

.metric-suffix {
  color: var(--accent);
  font-size: 0.72em;
  margin-left: 2px;
}

.metric-label {
  margin-top: 8px;
  font-size: 14.5px;
  font-weight: 600;
  color: var(--ink);
}

.metric-note {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: var(--ink-muted);
}

/* ============================================================
   中段包裹层 + 通用章节样式
   ============================================================ */
.ambient-mid-wrapper {
  position: relative;
  overflow: hidden;
}

.editorial-section {
  position: relative;
  z-index: 1;
  padding: 96px 0;
  border-bottom: 1px solid var(--rule);
  scroll-margin-top: 76px;
}

.curved-dark-footer {
  scroll-margin-top: 64px;
}

.section-tinted {
  background: rgba(242, 239, 232, 0.56);
}

.is-night .section-tinted {
  background: rgba(26, 27, 31, 0.65);
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 28px;
  margin-bottom: 48px;
}

.section-title {
  margin: 8px 0 0;
  font-family: var(--font-serif);
  font-size: clamp(28px, 3.2vw, 40px);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.section-note {
  margin: 0;
  max-width: 420px;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--ink-secondary);
}

/* SECTION 01：核心主张 + 磁性大圆球 */
.manifesto-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 36px;
  margin-bottom: 54px;
}

.manifesto-copy {
  max-width: 720px;
}

.manifesto-lead {
  margin: 16px 0 0;
  font-size: clamp(17px, 1.9vw, 22px);
  line-height: 1.65;
  color: var(--ink-secondary);
}

.manifesto-lead strong {
  color: var(--ink);
  font-weight: 600;
}

.manifesto-cta-wrap {
  flex-shrink: 0;
}

.mc-en {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  opacity: 0.72;
}

.mc-cn {
  font-size: 15px;
  font-weight: 600;
}

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
}

.pillar-column {
  padding: 28px 26px;
  border-radius: 16px;
  background: var(--paper-elevated);
  border: 1px solid var(--rule);
  display: flex;
  flex-direction: column;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.28s ease;
}

.pillar-column:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
}

.pillar-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--rule);
}

.pillar-num {
  font-family: var(--font-display);
  font-size: 36px;
  line-height: 1;
  color: var(--accent);
}

.pillar-title {
  margin: 20px 0 6px;
  font-family: var(--font-serif);
  font-size: 24px;
  font-weight: 600;
  color: var(--ink);
}

.pillar-thesis {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--accent);
}

.pillar-desc {
  margin: 12px 0 22px;
  font-size: 14.5px;
  line-height: 1.8;
  color: var(--ink-secondary);
  flex: 1;
}

.keyword-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.keyword-chip {
  font-family: var(--font-mono);
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--badge-bg);
  color: var(--ink-secondary);
  border: 1px solid var(--rule);
}

/* ============================================================
   SECTION 02：代表作品编目行 + 要素 #5 悬停画册浮卡
   ============================================================ */
.catalog-list {
  border-top: 1px solid var(--rule-strong);
}

.catalog-row {
  border-bottom: 1px solid var(--rule);
  transition: background-color 0.25s ease, opacity 0.25s ease;
}

.catalog-link-wrap {
  width: 100%;
  display: grid;
  grid-template-columns: 96px minmax(0, 1.45fr) minmax(0, 0.95fr) 140px;
  gap: 24px;
  align-items: center;
  padding: 34px 18px;
  text-decoration: none;
  color: inherit;
  background: transparent;
  border: none;
  text-align: left;
  cursor: pointer;
  transition: padding-left 0.3s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s ease;
}

.catalog-row:hover .catalog-link-wrap {
  padding-left: 28px;
  background: var(--badge-bg);
}

.catalog-index {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.serif-index {
  font-family: var(--font-display);
  font-size: 38px;
  line-height: 1;
  color: var(--accent);
}

.mono-status {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--ink-muted);
}

.catalog-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(22px, 2.4vw, 31px);
  font-weight: 600;
  line-height: 1.25;
  color: var(--ink);
  transition: color 0.22s ease;
}

.catalog-row:hover .catalog-title {
  color: var(--accent);
}

.catalog-sub-inline {
  margin: 8px 0 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--ink-secondary);
}

.catalog-meta-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mono-cat {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  color: var(--ink-muted);
  text-transform: uppercase;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.subtle-tag {
  font-size: 11.5px;
  padding: 3px 9px;
  border-radius: 6px;
  background: var(--badge-bg);
  color: var(--ink-secondary);
  border: 1px solid var(--rule);
}

.catalog-year-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

.mono-year {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--ink-muted);
}

.catalog-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--ink);
  transition: color 0.2s ease, transform 0.2s ease;
}

.catalog-row:hover .catalog-cta {
  color: var(--accent);
}

.cta-arrow {
  display: inline-block;
  transition: transform 0.25s ease;
}

.catalog-row:hover .cta-arrow,
.essay-trigger:hover .cta-arrow {
  transform: translateX(4px);
}

/* 桌面端悬停跟随 4:3 画册预览卡 + 赤陶圆形「查看 ↗」光标 */
.hover-preview-card {
  position: fixed;
  top: 0;
  left: 0;
  width: 368px;
  height: 276px;
  border-radius: 14px;
  overflow: hidden;
  pointer-events: none;
  z-index: 72;
  opacity: 0;
  visibility: hidden;
  box-shadow: 0 28px 65px rgba(0, 0, 0, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.22);
  will-change: transform, opacity;
  transition: opacity 0.28s ease, visibility 0.28s ease;
}

.hover-preview-card.is-enabled.is-visible {
  opacity: 1;
  visibility: visible;
}

.hover-preview-reel {
  width: 100%;
  height: 100%;
  transition: transform 0.48s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.hover-preview-slide {
  width: 100%;
  height: 100%;
  flex-shrink: 0;
}

.hover-preview-cursor {
  position: fixed;
  top: 0;
  left: 0;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: rgba(184, 74, 57, 0.92);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  color: #fdfbf7;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  pointer-events: none;
  z-index: 75;
  opacity: 0;
  visibility: hidden;
  box-shadow: 0 12px 28px rgba(184, 74, 57, 0.42);
  will-change: transform, opacity;
  transition: opacity 0.22s ease, visibility 0.22s ease;
}

.hover-preview-cursor.is-enabled.is-visible {
  opacity: 1;
  visibility: visible;
}

/* 移动端直出作品封面卡片网格（默认桌面隐藏） */
.mobile-works-grid {
  display: none;
  grid-template-columns: 1fr;
  gap: 20px;
}

.mobile-work-card {
  background: var(--paper-elevated);
  border: 1px solid var(--rule);
  border-radius: 16px;
  overflow: hidden;
}

.mobile-work-preview {
  aspect-ratio: 4 / 3;
  width: 100%;
  border-bottom: 1px solid var(--rule);
}

.mobile-work-body {
  padding: 18px 18px 20px;
}

.mobile-work-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.mobile-work-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 20px;
  line-height: 1.3;
  color: var(--ink);
}

.mobile-work-summary {
  margin: 8px 0 12px;
  font-size: 13.5px;
  line-height: 1.68;
  color: var(--ink-secondary);
}

.mobile-work-foot {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--rule);
}

.mobile-work-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
}

/* ============================================================
   SECTION 03：精选思考
   ============================================================ */
.essays-list {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--rule-strong);
}

.essay-card {
  border-bottom: 1px solid var(--rule);
}

.essay-trigger {
  width: 100%;
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr) 120px;
  gap: 24px;
  align-items: center;
  padding: 30px 16px;
  background: transparent;
  border: none;
  text-align: left;
  cursor: pointer;
  color: inherit;
  transition: background-color 0.22s ease, padding-left 0.28s ease;
}

.essay-trigger:hover {
  background: var(--badge-bg);
  padding-left: 24px;
}

.essay-meta-col {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.essay-issue {
  font-family: var(--font-display);
  font-size: 28px;
  line-height: 1;
  color: var(--accent);
}

.essay-meta-sub {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--ink-muted);
}

.essay-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(20px, 2.2vw, 26px);
  font-weight: 600;
  line-height: 1.32;
  color: var(--ink);
  transition: color 0.2s ease;
}

.essay-trigger:hover .essay-title {
  color: var(--accent);
}

.essay-excerpt {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.72;
  color: var(--ink-secondary);
}

.essay-action-col {
  text-align: right;
}

.read-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--accent);
}

/* ============================================================
   SECTION 04：要素 #12 Anthony Fu 内嵌图标徽章 + 工具栈 + 合作方向
   ============================================================ */
.antfu-bio-box {
  background: var(--paper-elevated);
  border: 1px solid var(--rule);
  border-radius: 18px;
  padding: 36px 40px;
  margin-bottom: 48px;
}

.bio-paragraph {
  margin: 0 0 18px;
  font-size: clamp(16px, 1.55vw, 18.5px);
  line-height: 1.95;
  color: var(--ink-secondary);
}

.bio-paragraph:last-child {
  margin-bottom: 0;
}

.bio-paragraph strong {
  color: var(--ink);
  font-weight: 600;
}

.bio-paragraph em {
  color: var(--ink);
  font-style: italic;
}

.inline-badge {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin: 0 4px;
  padding: 2px 9px 2px 7px;
  border-radius: 7px;
  border: 1px solid var(--badge-border);
  background: var(--badge-bg);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 0.86em;
  font-weight: 500;
  line-height: 1.45;
  text-decoration: none;
  vertical-align: 1px;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.inline-badge svg {
  color: var(--accent);
  flex-shrink: 0;
}

.inline-badge:hover {
  border-color: var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
  transform: translateY(-1px);
}

.stack-header,
.topics-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
  gap: 12px;
}

.topics-header {
  margin-top: 48px;
}

.stack-grid,
.topics-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.stack-card,
.topic-card {
  background: var(--paper-elevated);
  border: 1px solid var(--rule);
  border-radius: 14px;
  padding: 24px;
}

.stack-title,
.topic-title {
  margin: 8px 0 4px;
  font-family: var(--font-serif);
  font-size: 19px;
  font-weight: 600;
  color: var(--ink);
}

.stack-subtitle,
.topic-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.68;
  color: var(--ink-secondary);
}

.stack-items {
  list-style: none;
  margin: 18px 0 0;
  padding: 14px 0 0;
  border-top: 1px solid var(--rule);
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.stack-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stack-item-name {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink);
}

.stack-item-role {
  font-size: 12.5px;
  color: var(--ink-muted);
}

/* ============================================================
   要素 #7：弧形过渡深炭黑电影感页脚（Curved Dark Footer）
   ============================================================ */
.curved-dark-footer {
  position: relative;
  color: #f4f1ea;
  background: transparent;
}

.footer-arc-wrap {
  width: 100%;
  height: 92px;
  overflow: hidden;
  line-height: 0;
  background: var(--paper-soft);
}

.is-night .footer-arc-wrap {
  background: #1a1b1f;
}

.footer-arc-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.footer-body {
  background: #1c1d20;
  padding: 56px 0 44px;
}

.footer-kicker {
  color: #d96b52;
  margin: 0 0 18px;
}

.footer-hero-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 32px;
}

.footer-giant-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(44px, 6.8vw, 88px);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: #f6f3ec;
}

.footer-giant-title em {
  color: #d96b52;
  font-style: italic;
}

.footer-cta-orb {
  flex-shrink: 0;
}

.footer-divider {
  height: 1px;
  background: rgba(244, 241, 234, 0.14);
  margin: 44px 0 32px;
}

.footer-capsules-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.footer-pill-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 22px;
  border-radius: 999px;
  border: 1px solid rgba(244, 241, 234, 0.22);
  background: rgba(255, 255, 255, 0.03);
  color: #f4f1ea;
  font-size: 14px;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}

.footer-pill-btn:hover {
  background: #b84a39;
  border-color: #b84a39;
  color: #fff;
  transform: translateY(-2px);
}

.pill-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #d96b52;
}

.footer-pill-btn:hover .pill-dot {
  background: #fff;
}

.pill-hint {
  font-family: var(--font-mono);
  font-size: 10.5px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(244, 241, 234, 0.12);
  color: rgba(244, 241, 234, 0.85);
}

.footer-meta-bar {
  margin-top: 56px;
  padding-top: 24px;
  border-top: 1px solid rgba(244, 241, 234, 0.1);
  display: grid;
  grid-template-columns: 1.1fr 1fr 1.1fr auto;
  gap: 24px;
  align-items: end;
}

.footer-meta-col,
.footer-signature-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.footer-meta-k {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  color: rgba(244, 241, 234, 0.48);
}

.footer-meta-v {
  font-size: 13.5px;
  color: rgba(244, 241, 234, 0.86);
}

.footer-meta-v.is-clock {
  font-family: var(--font-mono);
  letter-spacing: 0.08em;
  color: #f4f1ea;
}

.signature-svg {
  display: block;
  overflow: visible;
}

.sig-stroke {
  stroke-dasharray: 540;
  stroke-dashoffset: 540;
  transition: stroke-dashoffset 1.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.sig-accent {
  stroke-dasharray: 60;
  stroke-dashoffset: 60;
  transition: stroke-dashoffset 0.7s ease 1.1s;
}

.signature-svg.is-drawn .sig-stroke,
.signature-svg.is-drawn .sig-accent {
  stroke-dashoffset: 0;
}

.footer-meta-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.footer-mini-btn {
  appearance: none;
  padding: 8px 13px;
  border-radius: 999px;
  border: 1px solid rgba(244, 241, 234, 0.18);
  background: transparent;
  color: rgba(244, 241, 234, 0.8);
  font-size: 12px;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.footer-mini-btn:hover {
  border-color: #d96b52;
  color: #fff;
  background: rgba(217, 107, 82, 0.15);
}

/* ============================================================
   要素 #6（下）：SVG 弧形深炭黑全屏侧拉抽屉
   ============================================================ */
.side-drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(12, 12, 14, 0.56);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  justify-content: flex-end;
}

.side-drawer-shell {
  position: relative;
  width: min(500px, 100vw);
  height: 100%;
  display: flex;
}

.side-drawer-curve {
  position: absolute;
  left: -88px;
  top: 0;
  width: 90px;
  height: 100%;
  pointer-events: none;
}

.side-drawer-panel {
  width: 100%;
  height: 100%;
  background: #1c1d20;
  color: #f4f1ea;
  padding: 32px 36px 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow-y: auto;
}

.side-drawer-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 68px 22px 0;
  border-bottom: 1px solid rgba(244, 241, 234, 0.14);
  color: rgba(244, 241, 234, 0.58);
}

.side-drawer-close {
  display: none;
  appearance: none;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgba(244, 241, 234, 0.22);
  background: transparent;
  color: #f4f1ea;
  font-family: var(--font-mono);
  font-size: 11px;
  cursor: pointer;
}

.side-drawer-nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 24px 0;
}

.side-nav-item {
  display: flex;
  align-items: baseline;
  gap: 18px;
  padding: 8px 0;
  text-decoration: none;
  color: rgba(244, 241, 234, 0.86);
  transition: color 0.2s ease, transform 0.25s ease;
}

.side-nav-item:hover,
.side-nav-item.is-active {
  color: #d96b52;
  transform: translateX(8px);
}

.side-nav-idx {
  font-family: var(--font-mono);
  font-size: 12px;
  color: rgba(244, 241, 234, 0.42);
}

.side-nav-label {
  font-family: var(--font-serif);
  font-size: clamp(32px, 5vw, 44px);
  line-height: 1.15;
}

.side-drawer-assets {
  padding-top: 18px;
  border-top: 1px solid rgba(244, 241, 234, 0.14);
}

.side-drawer-assets .mono-label {
  color: rgba(244, 241, 234, 0.48);
}

.side-asset-links {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.side-asset-chip {
  padding: 7px 13px;
  border-radius: 999px;
  border: 1px solid rgba(244, 241, 234, 0.2);
  color: #f4f1ea;
  font-size: 13px;
  text-decoration: none;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.side-asset-chip:hover {
  background: #b84a39;
  border-color: #b84a39;
}

.side-drawer-foot {
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid rgba(244, 241, 234, 0.14);
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.side-util-btn {
  appearance: none;
  padding: 7px 12px;
  border-radius: 8px;
  border: 1px solid rgba(244, 241, 234, 0.16);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(244, 241, 234, 0.82);
  font-size: 12px;
  cursor: pointer;
}

.side-util-btn:hover {
  border-color: #d96b52;
  color: #fff;
}

.side-drawer-enter-active,
.side-drawer-leave-active {
  transition: opacity 0.32s ease;
}

.side-drawer-enter-active .side-drawer-shell,
.side-drawer-leave-active .side-drawer-shell {
  transition: transform 0.44s cubic-bezier(0.22, 1, 0.36, 1);
}

.side-drawer-enter-from,
.side-drawer-leave-to {
  opacity: 0;
}

.side-drawer-enter-from .side-drawer-shell,
.side-drawer-leave-to .side-drawer-shell {
  transform: translateX(100%);
}

/* ============================================================
   页内毛玻璃文章/作品阅读抽屉
   ============================================================ */
.reader-backdrop {
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 14, 13, 0.56);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  display: flex;
  justify-content: flex-end;
}

.reader-panel {
  width: min(720px, 100vw);
  height: 100%;
  background: var(--paper-elevated);
  color: var(--ink);
  display: flex;
  flex-direction: column;
  box-shadow: -24px 0 60px rgba(0, 0, 0, 0.26);
  border-left: 1px solid var(--rule);
}

.reader-topbar {
  padding: 18px 28px;
  border-bottom: 1px solid var(--rule);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
}

.reader-close {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--rule-strong);
  background: transparent;
  color: var(--ink);
  font-size: 13px;
  cursor: pointer;
}

.reader-close:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.close-key {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--ink-muted);
}

.reader-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 36px 36px 56px;
}

.reader-title {
  margin: 12px 0 10px;
  font-family: var(--font-serif);
  font-size: clamp(24px, 3vw, 34px);
  line-height: 1.25;
  color: var(--ink);
}

.reader-subtitle {
  margin: 0;
  font-size: 16px;
  line-height: 1.72;
  color: var(--ink-secondary);
}

.reader-quote {
  margin: 26px 0;
  padding: 18px 22px;
  border-left: 3px solid var(--accent);
  background: var(--accent-soft);
  border-radius: 0 10px 10px 0;
  font-family: var(--font-serif);
  font-size: 18px;
  line-height: 1.6;
  color: var(--ink);
}

.reader-work-visual {
  margin: 24px 0;
  aspect-ratio: 4 / 3;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--rule);
}

.reader-body {
  margin-top: 24px;
  font-size: 15.5px;
  line-height: 1.9;
  color: var(--ink-secondary);
}

.reader-h3 {
  margin: 28px 0 10px;
  font-family: var(--font-serif);
  font-size: 20px;
  color: var(--ink);
}

.reader-body p {
  margin: 0 0 14px;
}

.reader-footer {
  margin-top: 36px;
  padding-top: 24px;
  border-top: 1px solid var(--rule);
}

.reader-nav-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.reader-switch {
  appearance: none;
  background: var(--badge-bg);
  border: 1px solid var(--rule);
  border-radius: 10px;
  padding: 14px 16px;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 5px;
  color: var(--ink);
}

.reader-switch.is-right {
  text-align: right;
}

.reader-switch:hover {
  border-color: var(--accent);
}

.switch-title {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}

.work-drawer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 0.28s ease;
}

.drawer-fade-enter-active .reader-panel,
.drawer-fade-leave-active .reader-panel {
  transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
}

.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}

.drawer-fade-enter-from .reader-panel,
.drawer-fade-leave-to .reader-panel {
  transform: translateX(48px);
}

/* Toast */
.copy-toast {
  position: fixed;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 120;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 11px 20px;
  border-radius: 999px;
  background: #1c1d20;
  color: #f4f1ea;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.32);
  font-size: 13.5px;
}

.toast-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #d96b52;
}

.toast-pop-enter-active,
.toast-pop-leave-active {
  transition: opacity 0.24s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.toast-pop-enter-from,
.toast-pop-leave-to {
  opacity: 0;
  transform: translate(-50%, 14px);
}

/* ============================================================
   响应式适配（平板 & 手机 390x844 零横向溢出）
   ============================================================ */
@media (max-width: 1380px) {
  .located-badge {
    display: none;
  }
}

@media (max-width: 1024px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .pillars-grid,
  .stack-grid,
  .topics-grid {
    grid-template-columns: 1fr;
  }

  .metrics-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .metric-cell:nth-child(3) {
    padding-left: 0;
    border-left: none;
  }

  .catalog-link-wrap {
    grid-template-columns: 74px minmax(0, 1fr) 120px;
  }

  .catalog-meta-col {
    display: none;
  }

  .footer-meta-bar {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 767px) {
  .container {
    padding: 0 20px;
  }

  .floating-pill-header {
    top: 12px;
    padding: 0 12px;
  }

  .glass-pill-nav {
    width: 100%;
    gap: 8px;
    padding: 6px 8px;
  }

  .pill-links {
    display: none;
  }

  .pill-mobile-menu {
    display: inline-flex;
  }

  .floating-burger-wrap {
    display: none;
  }

  .hero-section {
    min-height: auto;
    padding-top: 86px;
  }

  .issue-bar {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    margin-bottom: 24px;
  }

  .desktop-br {
    display: none;
  }

  .scramble-chip {
    min-width: 126px;
    margin: 4px 2px;
  }

  .hero-actions {
    gap: 10px;
  }

  .btn-primary,
  .btn-secondary {
    padding: 10px 18px;
    font-size: 13.5px;
  }

  .marquee-segment span {
    font-size: clamp(46px, 13vw, 72px);
  }

  .editorial-section {
    padding: 64px 0;
  }

  .section-head,
  .manifesto-banner {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    margin-bottom: 32px;
  }

  /* 移动端切换到直出微缩画册卡片网格，关闭桌面编目浮卡 */
  .desktop-works-catalog {
    display: none;
  }

  .mobile-works-grid {
    display: grid;
  }

  .essay-trigger {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 22px 6px;
  }

  .essay-trigger:hover {
    padding-left: 10px;
  }

  .essay-action-col {
    text-align: left;
  }

  .antfu-bio-box {
    padding: 24px 20px;
  }

  .footer-arc-wrap {
    height: 48px;
  }

  .footer-hero-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
  }

  .footer-meta-bar {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .reader-scroll {
    padding: 24px 20px 44px;
  }

  .reader-nav-row {
    grid-template-columns: 1fr;
  }

  .side-drawer-panel {
    padding: 24px 22px;
  }

  .side-drawer-top {
    padding: 0 0 18px;
  }

  .side-drawer-close {
    display: inline-flex;
  }
}

/* 无障碍：偏好减少动效时禁用循环动画 */
@media (prefers-reduced-motion: reduce) {
  .globe-svg {
    animation: none;
  }
  .sig-stroke,
  .sig-accent {
    stroke-dashoffset: 0;
    transition: none;
  }
}
</style>
