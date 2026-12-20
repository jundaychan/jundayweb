<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useData, useRouter } from 'vitepress'
import {
  brandMeta,
  nowFocus,
  longTermCapabilities,
  pillarFilterTabs,
  selectedWorks,
  featuredEssays,
  collaborationTopics,
  scrambleRoles,
  marqueeText,
  statMetrics,
  toolStackGroups,
  shockManifestoSegments,
  type CorePillarId,
  type LongTermCapabilityItem,
  type EssayItem,
  type WorkItem,
} from '../../data/brandHome'
import {
  applyThemeToDom,
  JUNDAY_THEME_KEY,
  persistTheme,
  readStoredTheme,
  VP_APPEARANCE_KEY,
} from '../themeSync'
import PreloaderCurtain from './PreloaderCurtain.vue'
import DotWaveCanvas from './DotWaveCanvas.vue'
import AmbientBranchCanvas from './AmbientBranchCanvas.vue'
import MagneticCircle from './MagneticCircle.vue'
import WorkVisualPreview from './WorkVisualPreview.vue'
import MinimapScrubber, { type ScrubberChapter } from './MinimapScrubber.vue'
import SpotlightCursor from './SpotlightCursor.vue'
import PhysicsPillsPlayground from './PhysicsPillsPlayground.vue'
import WechatVoxelContact from './WechatVoxelContact.vue'
import JundaySealLogo from './JundaySealLogo.vue'

/* ============================================================
   基础状态：双主题（日刊暖米纸 / 夜刊深曜石黑，全站统一 junday-theme 同步）
   ============================================================ */
const { isDark } = useData()
const router = useRouter()

function navigateSecondary(href: string) {
  sideDrawerOpen.value = false
  void router.go(href)
}

const STANDALONE_STATIC_HREF_RE =
  /^\/(methodology|product-selection|min-profit-model|content-science|ai-native-org|ai-company-evolution|ai-consumer-brand|ai-product-launch)(\.html)?\/?(?:[?#].*)?$/i

function isStandaloneHref(href?: string): boolean {
  return Boolean(href && STANDALONE_STATIC_HREF_RE.test(href.trim()))
}

function getLinkTarget(href?: string, openInNewTab?: boolean): string | undefined {
  if (openInNewTab) return '_blank'
  if (isStandaloneHref(href)) return '_self'
  return undefined
}

function getLinkRel(href?: string, openInNewTab?: boolean): string | undefined {
  if (openInNewTab) return 'noopener noreferrer'
  if (isStandaloneHref(href)) return 'external'
  return undefined
}

const activePillarFilter = ref<CorePillarId>('all')

const filteredWorks = computed<WorkItem[]>(() => {
  if (activePillarFilter.value === 'all') return selectedWorks
  return selectedWorks.filter((w) => w.pillarId === activePillarFilter.value)
})

function selectPillarFilter(pillarId: CorePillarId) {
  activePillarFilter.value = pillarId
  hoverCardVisible.value = false
}

function jumpToCapabilityPillar(cap: LongTermCapabilityItem) {
  activePillarFilter.value = cap.targetPillar
  hoverCardVisible.value = false
  scrollToSection('works')
}
const isNight = ref(false)
const preloaderRef = ref<InstanceType<typeof PreloaderCurtain> | null>(null)
const readerPanelRef = ref<HTMLElement | null>(null)

const heroRevealed = ref(true)
const heroImpactKey = ref(0)

const activeEssayId = ref<string | null>(null)
const activeWork = ref<WorkItem | null>(null)
const sideDrawerOpen = ref(false)
const showFloatingBurger = ref(false)
const activeSection = ref('top')
const activeMood = ref<'paper' | 'terracotta' | 'obsidian'>('paper')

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
  const nextNight = !isNight.value
  isNight.value = nextNight
  isDark.value = nextNight
  persistTheme(nextNight ? 'night' : 'day')
}

function handleThemeStorageSync(e: StorageEvent) {
  if (e.key !== JUNDAY_THEME_KEY && e.key !== VP_APPEARANCE_KEY) return
  const mode = readStoredTheme()
  const nextNight = mode === 'night'
  isNight.value = nextNight
  isDark.value = nextNight
  applyThemeToDom(mode)
}

function handlePreloaderReveal() {
  heroRevealed.value = false
  heroImpactKey.value++
  if (typeof window !== 'undefined') {
    requestAnimationFrame(() => {
      heroRevealed.value = true
    })
  } else {
    heroRevealed.value = true
  }
}

const drawerSectionLinks = [
  { id: 'manifesto', label: '愿景与五大能力' },
  { id: 'works', label: '六大核心支柱' },
  { id: 'essays', label: '精选深度思考' },
  { id: 'about', label: '关于与武器库' },
  { id: 'connect', label: '微信联系' },
]

const scrubberChapters: ScrubberChapter[] = [
  { id: 'top', label: '00 封面' },
  { id: 'manifesto', label: '01 愿景' },
  { id: 'capabilities', label: '02 能力' },
  { id: 'works', label: '03 板块' },
  { id: 'essays', label: '04 思考' },
  { id: 'about', label: '05 武器库' },
  { id: 'connect', label: '06 连接' },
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

const isNavDark = computed(() => {
  return isNight.value || activeMood.value === 'obsidian' || activeMood.value === 'terracotta'
})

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

/** 从页脚滚回 3D 联系区的「小海豹 + 右侧微信二维码同框」拼合完成位置 */
function scrollToConnectMorph(e?: Event) {
  e?.preventDefault()
  sideDrawerOpen.value = false
  if (typeof window === 'undefined') return
  const el = document.getElementById('connect')
  if (!el) return
  const rect = el.getBoundingClientRect()
  const sectionTop = rect.top + window.scrollY
  const extraScroll = Math.max(0, el.offsetHeight - window.innerHeight)
  const targetY = extraScroll > 40 ? sectionTop + extraScroll : sectionTop
  window.scrollTo({ top: targetY, behavior: 'smooth' })
}

function openEssay(id: string) {
  activeWork.value = null
  activeEssayId.value = id
}

function openWorkDetail(work: WorkItem) {
  activeEssayId.value = null
  activeWork.value = work
}

function openWorkByVisual(visualId: WorkItem['visualId']) {
  const found = selectedWorks.find((w) => w.visualId === visualId)
  if (found) openWorkDetail(found)
}

function closeReader() {
  activeEssayId.value = null
  activeWork.value = null
}

function replayPreloader() {
  sideDrawerOpen.value = false
  heroRevealed.value = false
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
   身份标签「字符矩阵解密切换动画」（Scramble Text Morph）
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
  const duration = 640
  const chars = Array.from(targetText)

  const frame = (now: number) => {
    const progress = Math.min(1, (now - start) / duration)
    const revealed = Math.floor(progress * chars.length)
    let out = ''
    for (let i = 0; i < chars.length; i++) {
      if (i < revealed || chars[i] === ' ') {
        out += chars[i]
      } else {
        const glyphIdx = Math.floor((now * 0.038 + i * 7.3) % SCRAMBLE_GLYPHS.length)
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
   首屏底部巨型速度感应跑马灯（Giant Velocity Marquee）
   ============================================================ */
const marqueeTrackRef = ref<HTMLElement | null>(null)
const marqueeOffset = ref(0)
const marqueeHovered = ref(false)
let marqueeRaf: number | null = null
let marqueeDirection = -1
let scrollVelocity = 0
let lastScrollY = 0
let lastMarqueeTime = 0

function stepMarquee(now: number) {
  if (!lastMarqueeTime) lastMarqueeTime = now
  const dt = Math.min(40, now - lastMarqueeTime)
  lastMarqueeTime = now

  const hoverFactor = marqueeHovered.value ? 0.3 : 1
  const baseSpeed = 0.068 * marqueeDirection * hoverFactor
  const boost = scrollVelocity * 0.16
  scrollVelocity *= 0.91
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
   第二幕：赤陶宣言屏「苹果级逐词滚动点亮」+ 双向撕裂视差大字带
   ============================================================ */
const manifestoRef = ref<HTMLElement | null>(null)
const manifestoProgress = ref(0.45)
const reducedMotion = ref(false)

function updateManifestoScroll() {
  if (!manifestoRef.value || typeof window === 'undefined') return
  if (reducedMotion.value) {
    manifestoProgress.value = 1
    return
  }
  const rect = manifestoRef.value.getBoundingClientRect()
  const vh = window.innerHeight
  // 当宣言区顶部进入视口 86% 处开始点亮，滚至区块中心偏上时完成全部点亮
  const start = vh * 0.86
  const end = -rect.height * 0.18
  const raw = (start - rect.top) / Math.max(1, start - end)
  manifestoProgress.value = Math.min(1, Math.max(0, raw))
}

function getManifestoSegmentStyle(index: number) {
  if (reducedMotion.value) {
    return { opacity: '1', transform: 'translate3d(0, 0, 0)' }
  }
  const total = shockManifestoSegments.length
  // 每个词组按序平滑点亮，彼此有轻微重叠让点亮如光波流过
  const segStart = (index / total) * 0.72
  const segSpan = 0.24
  const lit = Math.min(1, Math.max(0, (manifestoProgress.value - segStart) / segSpan))
  const opacity = 0.22 + lit * 0.78
  const lift = (1 - lit) * 6
  return {
    opacity: opacity.toFixed(3),
    transform: `translate3d(0, ${lift.toFixed(1)}px, 0)`,
  }
}

const kineticTopTransform = computed(() => {
  if (reducedMotion.value) return 'translate3d(0, 0, 0)'
  const shift = -manifestoProgress.value * 210
  return `translate3d(${shift.toFixed(1)}px, 0, 0)`
})

const kineticBottomTransform = computed(() => {
  if (reducedMotion.value) return 'translate3d(0, 0, 0)'
  const shift = manifestoProgress.value * 210 - 190
  return `translate3d(${shift.toFixed(1)}px, 0, 0)`
})

/* ============================================================
   第三幕：暗黑画廊「3D 速度倾角浮卡」+ 光泽扫过 + EXPLORE ↗ 光标
   ============================================================ */
const hoverCardEnabled = ref(false)
const hoverCardVisible = ref(false)
const hoveredWorkIndex = ref(0)
const cardPos = ref({ x: 0, y: 0 })
const cursorPos = ref({ x: 0, y: 0 })
const cardTilt = ref({ rx: 0, ry: 0, rz: 0, sheenX: 50 })

const hoverState = {
  tx: 0,
  ty: 0,
  cx: 0,
  cy: 0,
  bx: 0,
  by: 0,
  lastMx: 0,
  lastMy: 0,
  vx: 0,
  vy: 0,
  rx: 0,
  ry: 0,
  rz: 0,
}
let hoverRaf: number | null = null

function startHoverLoop() {
  if (hoverRaf !== null) return
  const tick = () => {
    hoverState.cx += (hoverState.tx - hoverState.cx) * 0.14
    hoverState.cy += (hoverState.ty - hoverState.cy) * 0.14
    hoverState.bx += (hoverState.tx - hoverState.bx) * 0.1
    hoverState.by += (hoverState.ty - hoverState.by) * 0.1

    // 速度阻尼衰减并映射到 3D 透视倾角（甩动时明显倾斜，停下弹性回正）
    const targetRy = Math.max(-20, Math.min(20, hoverState.vx * 0.85))
    const targetRx = Math.max(-13, Math.min(13, -hoverState.vy * 0.55))
    const targetRz = Math.max(-9, Math.min(9, hoverState.vx * 0.28))

    hoverState.rx += (targetRx - hoverState.rx) * 0.16
    hoverState.ry += (targetRy - hoverState.ry) * 0.16
    hoverState.rz += (targetRz - hoverState.rz) * 0.16

    hoverState.vx *= 0.84
    hoverState.vy *= 0.84

    cardPos.value = { x: hoverState.cx, y: hoverState.cy }
    cursorPos.value = { x: hoverState.bx, y: hoverState.by }
    cardTilt.value = {
      rx: hoverState.rx,
      ry: hoverState.ry,
      rz: hoverState.rz,
      sheenX: 50 + hoverState.ry * 2.6,
    }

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
  const halfW = 212
  const halfH = 156
  return {
    x: Math.min(window.innerWidth - halfW - 14, Math.max(halfW + 14, clientX)),
    y: Math.min(window.innerHeight - halfH - 14, Math.max(halfH + 14, clientY)),
  }
}

function handleWorkEnter(work: WorkItem, e: MouseEvent) {
  if (!hoverCardEnabled.value) return
  const realIdx = selectedWorks.findIndex((w) => w.index === work.index)
  hoveredWorkIndex.value = realIdx >= 0 ? realIdx : 0
  const pos = clampCardPosition(e.clientX, e.clientY)
  if (!hoverCardVisible.value) {
    hoverState.cx = pos.x
    hoverState.cy = pos.y
    hoverState.bx = pos.x
    hoverState.by = pos.y
    hoverState.lastMx = e.clientX
    hoverState.lastMy = e.clientY
    hoverState.vx = 0
    hoverState.vy = 0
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
  const dx = e.clientX - hoverState.lastMx
  const dy = e.clientY - hoverState.lastMy
  hoverState.lastMx = e.clientX
  hoverState.lastMy = e.clientY
  hoverState.vx = Math.max(-42, Math.min(42, hoverState.vx * 0.35 + dx * 0.65))
  hoverState.vy = Math.max(-36, Math.min(36, hoverState.vy * 0.35 + dy * 0.65))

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
  hoverState.vx = 0
  hoverState.vy = 0
}

/* ============================================================
   右侧 SVG 弧形深炭黑全屏侧拉抽屉路径动画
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
   第五幕：弧形过渡深炭黑电影感页脚 + 实时 GMT+8 时钟 + 手写签名
   ============================================================ */
const footerRef = ref<HTMLElement | null>(null)
const footerArcCurve = ref('M0 0 Q720 115 1440 0 L1440 120 L0 120 Z')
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
  if (reducedMotion.value) {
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
   全局滚动监听、情绪幕布感知、键盘快捷键与锁定滚动
   ============================================================ */
function updateMoodAndSection() {
  if (typeof window === 'undefined') return
  const sectionIds = ['top', 'manifesto', 'capabilities', 'works', 'essays', 'about', 'connect', 'footer']
  const offsets = sectionIds
    .map((id) => {
      const el = document.getElementById(id)
      return el ? { id, top: el.getBoundingClientRect().top } : null
    })
    .filter((x): x is { id: string; top: number } => x !== null)

  const current = offsets.filter((x) => x.top <= 160).pop()
  if (current) {
    activeSection.value = current.id === 'footer' ? 'connect' : current.id
    if (current.id === 'manifesto') {
      activeMood.value = 'terracotta'
    } else if (current.id === 'works' || current.id === 'footer') {
      activeMood.value = 'obsidian'
    } else {
      activeMood.value = 'paper'
    }
  }
}

function handleScroll() {
  if (typeof window === 'undefined') return
  const y = window.scrollY
  const delta = y - lastScrollY
  lastScrollY = y

  if (Math.abs(delta) > 0.5) {
    marqueeDirection = delta > 0 ? -1 : 1
    scrollVelocity = Math.max(-28, Math.min(28, -delta * 0.5))
  }

  showFloatingBurger.value = y > 320
  updateManifestoScroll()
  updateMoodAndSection()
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
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const storedMode = readStoredTheme()
  isNight.value = storedMode === 'night'
  isDark.value = isNight.value
  persistTheme(storedMode)
  window.addEventListener('storage', handleThemeStorageSync)

  // 异步注入杂志衬线字体（若 head 中尚未加载则补齐）
  const fontId = 'junday-editorial-fonts'
  if (typeof document !== 'undefined' && !document.getElementById(fontId)) {
    const link = document.createElement('link')
    link.id = fontId
    link.rel = 'stylesheet'
    link.href =
      'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..600&family=Noto+Serif+SC:wght@500;600;700;900&display=swap'
    document.head.appendChild(link)
  }

  updateDeviceCapabilities()
  updateGmt8Clock()
  clockTimer = window.setInterval(updateGmt8Clock, 1000)

  scrambleInterval = window.setInterval(() => {
    triggerNextRole()
  }, 3000)

  if (!reducedMotion.value) {
    marqueeRaf = requestAnimationFrame(stepMarquee)
  }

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
    window.removeEventListener('storage', handleThemeStorageSync)
  }
})
</script>

<template>
  <div
    class="editorial-root"
    :class="[{ 'is-night': isNight }, `mood-${activeMood}`]"
  >
    <!-- V3 #1：电影级 0→100% 狂飙开场 + 双开门弹性掀开幕布 -->
    <PreloaderCurtain ref="preloaderRef" @reveal="handlePreloaderReveal" />

    <!-- V3 #1：桌面端全局反色聚光灯光标（mix-blend-mode: difference） -->
    <SpotlightCursor />

    <!-- 全局胶片微噪点纹理层 -->
    <div class="film-grain-overlay" aria-hidden="true"></div>

    <!-- 顶部悬浮玻璃药丸导航栏（自动适配四幕情绪色） -->
    <header class="floating-pill-header">
      <nav
        class="glass-pill-nav"
        :class="{ 'is-dark-surface': isNavDark }"
        aria-label="主导航"
      >
        <a
          href="#top"
          class="pill-logo"
          aria-label="Junday 首页顶部"
          @click.prevent="scrollToSection('top')"
        >
          <JundaySealLogo
            :size="30"
            :surface="isNavDark ? 'dark' : 'day'"
            class="pill-seal-logo"
          />
          <span class="logo-text">Junday</span>
        </a>

        <div class="pill-links">
          <a
            href="/"
            class="pill-link is-active"
            aria-current="page"
            @click.prevent="scrollToSection('top')"
          >
            首页
          </a>
          <a href="/guide/" class="pill-link">AI 研究</a>
          <a
            href="/strategy/"
            class="pill-link"
            @click.prevent="navigateSecondary('/strategy/')"
          >
            战略研究
          </a>
          <a href="/product-selection" class="pill-link" rel="external" target="_self">选品与爆品</a>
          <a
            href="/consumer/"
            class="pill-link"
            @click.prevent="navigateSecondary('/consumer/')"
          >
            消费者研究
          </a>
          <a href="/content-science" class="pill-link" rel="external" target="_self">内容科学</a>
          <a
            href="/brand/"
            class="pill-link"
            @click.prevent="navigateSecondary('/brand/')"
          >
            品牌研究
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

    <!-- 滚动触发的右上角磁性圆球汉堡按钮 -->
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

    <!-- 右侧徕卡式刻度阅读进度尺 -->
    <MinimapScrubber :chapters="scrubberChapters" @jump="scrollToSection" />

    <main id="top" class="editorial-main">
      <!-- ========================================================
           第一幕：100vh 电影宽银幕视觉核爆首屏 + 3D 拓扑神经网络雕塑
           ======================================================== -->
      <section class="hero-section">
        <!-- 3D 交互拓扑曲面 / 引力粒子流场雕塑 -->
        <DotWaveCanvas :is-night="isNight" />

        <!-- 贴边经纬地球坐标胶囊 -->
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
          <!-- 顶部杂志眉标 -->
          <div class="issue-bar">
            <span class="mono-label">{{ brandMeta.eyebrow }}</span>
            <span class="mono-label issue-edition">{{ brandMeta.issueLabel }}</span>
          </div>

          <!-- 巨型横跨全屏撞击排版 -->
          <div
            :key="heroImpactKey"
            class="hero-impact-stage"
            :class="{ 'is-revealed': heroRevealed }"
          >
            <div class="hero-kicker-row">
              <span class="hero-live-pill">
                <span class="live-dot"></span>
                <span>INTERACTIVE 3D FIELD · 移动或点击触发赤陶脉冲</span>
              </span>
              <a href="/methodology" class="hero-methodology-pill" rel="external" target="_self">
                <span class="hero-meth-badge">公开免密</span>
                <span>一页看透：7 步全景方法论</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <h1 class="hero-giant-headline" data-cursor="giant">
              <span class="headline-line line-top">
                <span class="hl-solid">打造 AI 驱动的</span>
                <span class="hl-en-tag">AI-DRIVEN</span>
              </span>
              <span class="headline-line line-mid">
                <span class="hl-solid">消费品</span>
                <span class="hl-outline">INNOVATION</span>
              </span>
              <span class="headline-line line-bottom">
                <span class="hl-solid">创新</span>
                <em class="hl-terracotta">公司</em>
                <span class="hl-solid">。</span>
              </span>
            </h1>

            <!-- 底部电影字幕信息带：左身份解密 + CTA，右紧凑四大核心专栏卡片 -->
            <div class="hero-lower-band">
              <div class="hero-sub-col">
                <p class="hero-scramble-sentence">
                  我是 <strong>Junday</strong>，围绕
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
                  构建消费品长期复利。
                </p>

                <p class="hero-lead">
                  用 <strong>AI 实战研究</strong>、<strong>商业战略模型</strong>、<strong>选品量化引擎</strong>、<strong>循证消费者科学</strong>、<strong>内容营销科学</strong> 与 <strong>品牌资产体系</strong>，把爆品创新变成穿越周期的长期复利。
                </p>

                <div class="hero-actions">
                  <a
                    href="/methodology"
                    class="btn-methodology-gold"
                    rel="external"
                    target="_self"
                  >
                    <span class="methodology-dot" aria-hidden="true"></span>
                    <span>一页看透：7 步全景方法论</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href="#works"
                    class="btn-primary"
                    @click.prevent="scrollToSection('works')"
                  >
                    <span>六大核心支柱</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href="#capabilities"
                    class="btn-secondary"
                    @click.prevent="scrollToSection('capabilities')"
                  >
                    <span>五种长期能力</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href="#connect"
                    class="btn-ghost"
                    @click.prevent="scrollToConnectMorph"
                  >
                    <span>微信联系小海豹</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              <!-- 紧凑悬浮六大核心支柱直达卡（绝不遮挡 3D 拓扑雕塑主舞台） -->
              <aside class="now-compact-card" aria-label="六大核心支柱">
                <div class="now-compact-head">
                  <span class="now-status">
                    <span class="status-dot" aria-hidden="true"></span>
                    <span class="mono-label">{{ nowFocus.label }}</span>
                  </span>
                  <span class="mono-label muted">{{ nowFocus.edition }}</span>
                </div>
                <ol class="now-compact-list">
                  <li v-for="item in nowFocus.items" :key="item.code" class="now-compact-item">
                    <button
                      v-if="item.useRouter"
                      type="button"
                      class="now-compact-link is-router-btn"
                      @click="navigateSecondary(item.href)"
                    >
                      <span class="mono-code">{{ item.code }}</span>
                      <div class="now-compact-body">
                        <div class="now-compact-title-row">
                          <strong>{{ item.title }}</strong>
                          <span v-if="item.badge" class="now-compact-badge">{{ item.badge }}</span>
                        </div>
                        <span class="now-compact-detail">{{ item.detail }}</span>
                      </div>
                      <span class="now-compact-arrow" aria-hidden="true">↗</span>
                    </button>
                    <a
                      v-else
                      :href="item.href"
                      :target="getLinkTarget(item.href)"
                      :rel="getLinkRel(item.href)"
                      class="now-compact-link"
                    >
                      <span class="mono-code">{{ item.code }}</span>
                      <div class="now-compact-body">
                        <div class="now-compact-title-row">
                          <strong>{{ item.title }}</strong>
                          <span v-if="item.badge" class="now-compact-badge">{{ item.badge }}</span>
                        </div>
                        <span class="now-compact-detail">{{ item.detail }}</span>
                      </div>
                      <span class="now-compact-arrow" aria-hidden="true">↗</span>
                    </a>
                  </li>
                </ol>
              </aside>
            </div>
          </div>
        </div>

        <!-- 巨型双质感速度感应跑马灯 -->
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
              <span class="mq-solid">{{ marqueeText }}</span>
              <span class="mq-stroke">{{ marqueeText }}</span>
            </div>
            <div class="marquee-segment">
              <span class="mq-solid">{{ marqueeText }}</span>
              <span class="mq-stroke">{{ marqueeText }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ========================================================
           第二幕：炽烈赤陶红全屏宣言屏（逐词滚动点亮 + 双向撕裂视差）
           ======================================================== -->
      <section
        id="manifesto"
        ref="manifestoRef"
        class="shock-manifesto-section"
        aria-label="核心宣言"
      >
        <div class="shock-bg-grid" aria-hidden="true"></div>
        <div class="container shock-container">
          <div class="shock-eyebrow-row">
            <span class="shock-badge">ACT 02 · COMPANY VISION &amp; MANIFESTO</span>
            <span class="shock-scroll-hint">
              SCROLL PROGRESS · {{ String(Math.round(manifestoProgress * 100)).padStart(2, '0') }}%
            </span>
          </div>

          <p class="shock-statement" data-cursor="giant">
            <span
              v-for="(seg, idx) in shockManifestoSegments"
              :key="idx"
              class="shock-segment"
              :class="{ 'is-emph': seg.emphasize }"
              :style="getManifestoSegmentStyle(idx)"
            >
              {{ seg.text }}
            </span>
          </p>

          <div class="shock-footnote">
            <span>// AI-DRIVEN CONSUMER INNOVATION COMPANY</span>
            <span>// BUILT ON FIVE LONG-TERM CAPABILITIES</span>
          </div>
        </div>

        <!-- 左右反向撕裂错位视差大字带 -->
        <div class="kinetic-ribbons" aria-hidden="true">
          <div class="kinetic-row is-outline" :style="{ transform: kineticTopTransform }">
            <span>FIVE CAPABILITIES · DISCOVER DEMAND · UNDERSTAND CONSUMERS · TECH OPTIONS ·</span>
          </div>
          <div class="kinetic-row is-solid" :style="{ transform: kineticBottomTransform }">
            <span>SCIENTIFIC TRUST · FASTER LEARNING · JUNDAY.NET · AI-DRIVEN INNOVATION ·</span>
          </div>
        </div>
      </section>

      <!-- 方案 A：长期护城河 · 五种长期能力编辑矩阵 + 150px 磁性大圆球 -->
      <section id="capabilities" class="editorial-section capabilities-act-section">
        <div class="container">
          <div class="manifesto-banner">
            <div class="manifesto-copy">
              <p class="mono-label accent-label">LONG-TERM MOAT · FIVE CAPABILITIES</p>
              <h2 class="section-title" data-cursor="giant">五种长期底层能力</h2>
              <p class="manifesto-lead">
                红利会消退、流量会变贵，唯独沉淀在组织里的<strong>需求发现</strong>、<strong>消费者洞察</strong>、<strong>AI 技术选项</strong>、<strong>科学价值表达</strong>与<strong>高速学习复盘</strong>，能构成消费品创新公司不可复制的长期护城河。
              </p>
            </div>

            <div class="manifesto-cta-wrap">
              <MagneticCircle
                :size="150"
                variant="dark"
                aria-label="进入六大核心支柱实战系统"
                @click="scrollToSection('works')"
              >
                <span class="mc-en">SIX PILLARS</span>
                <span class="mc-cn">六大核心支柱 ↓</span>
              </MagneticCircle>
            </div>
          </div>

          <div class="capabilities-grid">
            <article
              v-for="cap in longTermCapabilities"
              :key="cap.number"
              class="capability-card"
            >
              <div class="capability-top">
                <span class="capability-num">{{ cap.number }}</span>
                <span class="mono-label muted">{{ cap.enLabel }}</span>
              </div>

              <h3 class="capability-title">{{ cap.title }}</h3>
              <p class="capability-desc">{{ cap.description }}</p>

              <div class="capability-foot">
                <span class="mono-label muted capability-link-label">关联板块</span>
                <button
                  type="button"
                  class="capability-pillar-btn"
                  @click="jumpToCapabilityPillar(cap)"
                >
                  <span>{{ cap.pillarTag }}</span>
                  <span class="cap-arrow" aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          </div>

          <div class="capabilities-concept-wrap">
            <figure class="jd-concept-figure jd-home-concept">
              <a
                class="jd-concept-media"
                href="https://cdn.junday.net/concepts/ai-five-capabilities.webp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="查看高清原图：AI 驱动消费品创新公司的五种长期底层能力闭环"
              >
                <img
                  src="https://cdn.junday.net/concepts/ai-five-capabilities.webp"
                  alt="AI 驱动的消费品创新公司：五种长期底层能力闭环图解"
                  width="1536"
                  height="1024"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <figcaption>
                <span class="jd-fig-copy">
                  <span class="jd-fig-dot" aria-hidden="true"></span>
                  <strong>一图看懂 · AI 驱动消费品创新公司的五种长期底层能力闭环</strong> — 以 AI 驱动消费品创新为核心，串联选品、洞察、技术选择、内容科学与复盘五大正向飞轮。
                </span>
                <a
                  class="jd-fig-zoom"
                  href="https://cdn.junday.net/concepts/ai-five-capabilities.webp"
                  target="_blank"
                  rel="noopener noreferrer"
                >看大图 ↗</a>
              </figcaption>
            </figure>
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
           第三幕：深邃暗黑画廊级「六大核心支柱」实战系统与 3D 倾角浮卡 (#111214)
           ======================================================== -->
      <section id="works" class="dark-gallery-section">
        <div class="container">
          <div class="gallery-head">
            <div>
              <p class="mono-label gallery-kicker">ACT 03 · SIX CORE PILLARS &amp; SYSTEMS</p>
              <h2 class="gallery-title" data-cursor="giant">六大核心支柱 · 实战系统</h2>
            </div>
            <p class="gallery-note">
              全站资产清晰归类为 AI 研究、战略研究、选品与爆品、消费者研究、内容科学、品牌研究六大核心支柱。悬停任意系统行预览 3D 倾角画册浮卡，或按支柱快速筛选。
            </p>
          </div>

          <!-- 压轴总图入口条：一页看透 7 步全景方法论 -->
          <div class="gallery-master-banner">
            <div class="gallery-master-copy">
              <span class="gallery-master-kicker">MASTER PLAYBOOK · 公开免密</span>
              <span class="gallery-master-text">不知道从哪一个支柱开始读？先用 5 分钟把 6 大支柱、187 篇手册与 149 张概念图串成一条不能颠倒的 7 步实战线。</span>
            </div>
            <a href="/methodology" class="gallery-master-cta" rel="external" target="_self">
              <span>一页看透：7 步全景方法论</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <!-- 六大核心支柱交互筛选胶囊条 -->
          <div class="gallery-filter-bar" role="tablist" aria-label="按六大核心支柱筛选">
            <button
              v-for="tab in pillarFilterTabs"
              :key="tab.id"
              type="button"
              role="tab"
              :aria-selected="activePillarFilter === tab.id"
              class="gallery-filter-pill"
              :class="{ 'is-active': activePillarFilter === tab.id }"
              @click="selectPillarFilter(tab.id)"
            >
              <span v-if="tab.code" class="filter-code">{{ tab.code }}</span>
              <span>{{ tab.label }}</span>
              <span class="filter-count">{{ tab.count }}</span>
            </button>
          </div>

          <!-- 桌面端：大压迫感暗黑画廊列表 -->
          <div
            class="gallery-catalog desktop-works-catalog"
            data-cursor="hide"
            @mouseleave="handleWorkListLeave"
            @mousemove="handleWorkMove"
          >
            <div
              v-for="work in filteredWorks"
              :key="work.index"
              class="gallery-row"
              :class="{ 'is-hovered': hoverCardVisible && selectedWorks[hoveredWorkIndex]?.index === work.index }"
              @mouseenter="handleWorkEnter(work, $event)"
            >
              <span class="gallery-shimmer" aria-hidden="true"></span>

              <template v-if="work.href">
                <button
                  v-if="work.useRouter"
                  type="button"
                  class="gallery-link-wrap is-button"
                  :class="{ 'has-secondary': Boolean(work.secondaryHref || work.tertiaryHref) }"
                  @click="navigateSecondary(work.href)"
                >
                  <div class="gallery-index-col">
                    <span class="gallery-idx-num">{{ work.index }}</span>
                    <span class="gallery-pillar-badge">{{ work.pillarBadge }}</span>
                    <span v-if="work.privateAccess" class="gallery-private-pill" aria-label="私享密码保护">
                      <svg viewBox="0 0 16 16" width="10" height="10" fill="none" aria-hidden="true">
                        <rect x="3" y="7" width="10" height="7" rx="1.6" stroke="currentColor" stroke-width="1.5" />
                        <path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                      </svg>
                      <span>私享密码保护</span>
                    </span>
                    <span v-else class="gallery-status-pill">{{ work.status }}</span>
                  </div>

                  <div class="gallery-title-col">
                    <h3 class="gallery-work-title">{{ work.title }}</h3>
                    <p class="gallery-work-summary">{{ work.summary }}</p>
                  </div>

                  <div class="gallery-meta-col">
                    <span class="gallery-cat">{{ work.category }}</span>
                    <div class="gallery-tags">
                      <span v-for="tag in work.tags" :key="tag" class="gallery-tag">
                        {{ tag }}
                      </span>
                    </div>
                  </div>

                  <div class="gallery-action-col">
                    <span class="gallery-year">{{ work.year }}</span>
                    <span class="gallery-cta">
                      {{ work.ctaText }}
                      <span class="cta-arrow" aria-hidden="true">↗</span>
                    </span>
                  </div>
                </button>
                <a
                  v-else
                  :href="work.href"
                  :target="getLinkTarget(work.href, work.openInNewTab)"
                  :rel="getLinkRel(work.href, work.openInNewTab)"
                  class="gallery-link-wrap"
                  :class="{ 'has-secondary': Boolean(work.secondaryHref || work.tertiaryHref) }"
                >
                  <div class="gallery-index-col">
                    <span class="gallery-idx-num">{{ work.index }}</span>
                    <span class="gallery-pillar-badge">{{ work.pillarBadge }}</span>
                    <span v-if="work.privateAccess" class="gallery-private-pill" aria-label="私享密码保护">
                      <svg viewBox="0 0 16 16" width="10" height="10" fill="none" aria-hidden="true">
                        <rect x="3" y="7" width="10" height="7" rx="1.6" stroke="currentColor" stroke-width="1.5" />
                        <path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                      </svg>
                      <span>私享密码保护</span>
                    </span>
                    <span v-else class="gallery-status-pill">{{ work.status }}</span>
                  </div>

                  <div class="gallery-title-col">
                    <h3 class="gallery-work-title">{{ work.title }}</h3>
                    <p class="gallery-work-summary">{{ work.summary }}</p>
                  </div>

                  <div class="gallery-meta-col">
                    <span class="gallery-cat">{{ work.category }}</span>
                    <div class="gallery-tags">
                      <span v-for="tag in work.tags" :key="tag" class="gallery-tag">
                        {{ tag }}
                      </span>
                    </div>
                  </div>

                  <div class="gallery-action-col">
                    <span class="gallery-year">{{ work.year }}</span>
                    <span class="gallery-cta">
                      {{ work.ctaText }}
                      <span class="cta-arrow" aria-hidden="true">↗</span>
                    </span>
                  </div>
                </a>
                <div v-if="work.secondaryHref || work.tertiaryHref" class="gallery-secondary-group">
                  <template v-if="work.secondaryHref">
                    <button
                      v-if="work.secondaryUseRouter"
                      type="button"
                      class="gallery-secondary-link"
                      @click="navigateSecondary(work.secondaryHref)"
                    >
                      <span>{{ work.secondaryCtaText || '完整知识库' }}</span>
                      <span aria-hidden="true">↗</span>
                    </button>
                    <a
                      v-else
                      :href="work.secondaryHref"
                      :target="getLinkTarget(work.secondaryHref, work.secondaryOpenInNewTab)"
                      :rel="getLinkRel(work.secondaryHref, work.secondaryOpenInNewTab)"
                      class="gallery-secondary-link"
                    >
                      <span>{{ work.secondaryCtaText || '在线工作台' }}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </template>
                  <template v-if="work.tertiaryHref">
                    <button
                      v-if="work.tertiaryUseRouter"
                      type="button"
                      class="gallery-secondary-link"
                      @click="navigateSecondary(work.tertiaryHref)"
                    >
                      <span>{{ work.tertiaryCtaText }}</span>
                      <span aria-hidden="true">↗</span>
                    </button>
                    <a
                      v-else
                      :href="work.tertiaryHref"
                      :target="getLinkTarget(work.tertiaryHref, work.tertiaryOpenInNewTab)"
                      :rel="getLinkRel(work.tertiaryHref, work.tertiaryOpenInNewTab)"
                      class="gallery-secondary-link"
                    >
                      <span>{{ work.tertiaryCtaText }}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </template>
                </div>
              </template>

              <template v-else>
                <button
                  type="button"
                  class="gallery-link-wrap is-button"
                  @click="openWorkDetail(work)"
                >
                  <div class="gallery-index-col">
                    <span class="gallery-idx-num">{{ work.index }}</span>
                    <span class="gallery-pillar-badge">{{ work.pillarBadge }}</span>
                    <span class="gallery-status-pill">{{ work.status }}</span>
                  </div>

                  <div class="gallery-title-col">
                    <h3 class="gallery-work-title">{{ work.title }}</h3>
                    <p class="gallery-work-summary">{{ work.summary }}</p>
                  </div>

                  <div class="gallery-meta-col">
                    <span class="gallery-cat">{{ work.category }}</span>
                    <div class="gallery-tags">
                      <span v-for="tag in work.tags" :key="tag" class="gallery-tag">
                        {{ tag }}
                      </span>
                    </div>
                  </div>

                  <div class="gallery-action-col">
                    <span class="gallery-year">{{ work.year }}</span>
                    <span class="gallery-cta">
                      {{ work.ctaText }}
                      <span class="cta-arrow" aria-hidden="true">→</span>
                    </span>
                  </div>
                </button>
              </template>
            </div>
          </div>

          <!-- 移动端 / 触屏：直出 4:3 暗黑画廊质感作品卡片 -->
          <div class="mobile-works-grid">
            <article v-for="work in filteredWorks" :key="work.index" class="mobile-gallery-card">
              <div class="mobile-work-preview">
                <WorkVisualPreview :visual-id="work.visualId" compact />
              </div>
              <div class="mobile-work-body">
                <div class="mobile-work-meta">
                  <span class="gallery-pillar-badge">{{ work.pillarBadge }}</span>
                  <div class="mobile-work-meta-right">
                    <span v-if="work.privateAccess" class="gallery-private-pill">
                      <svg viewBox="0 0 16 16" width="9" height="9" fill="none" aria-hidden="true">
                        <rect x="3" y="7" width="10" height="7" rx="1.6" stroke="currentColor" stroke-width="1.5" />
                        <path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                      </svg>
                      <span>私享保护</span>
                    </span>
                    <span class="mono-label gallery-muted">{{ work.year }}</span>
                  </div>
                </div>
                <h3 class="mobile-gallery-title">{{ work.title }}</h3>
                <p class="mobile-gallery-summary">{{ work.summary }}</p>
                <div class="gallery-tags">
                  <span v-for="tag in work.tags" :key="tag" class="gallery-tag">{{ tag }}</span>
                </div>
                <div class="mobile-work-foot">
                  <button
                    v-if="work.href && work.useRouter"
                    type="button"
                    class="mobile-gallery-cta is-btn"
                    @click="navigateSecondary(work.href)"
                  >
                    {{ work.ctaText }} <span aria-hidden="true">↗</span>
                  </button>
                  <a
                    v-else-if="work.href"
                    :href="work.href"
                    :target="getLinkTarget(work.href, work.openInNewTab)"
                    :rel="getLinkRel(work.href, work.openInNewTab)"
                    class="mobile-gallery-cta"
                  >
                    {{ work.ctaText }} <span aria-hidden="true">↗</span>
                  </a>
                  <button
                    v-else
                    type="button"
                    class="mobile-gallery-cta is-btn"
                    @click="openWorkDetail(work)"
                  >
                    {{ work.ctaText }} <span aria-hidden="true">→</span>
                  </button>
                  <template v-if="work.secondaryHref">
                    <button
                      v-if="work.secondaryUseRouter"
                      type="button"
                      class="mobile-gallery-secondary"
                      @click="navigateSecondary(work.secondaryHref)"
                    >
                      {{ work.secondaryCtaText || '完整知识库' }} <span aria-hidden="true">↗</span>
                    </button>
                    <a
                      v-else
                      :href="work.secondaryHref"
                      :target="getLinkTarget(work.secondaryHref, work.secondaryOpenInNewTab)"
                      :rel="getLinkRel(work.secondaryHref, work.secondaryOpenInNewTab)"
                      class="mobile-gallery-secondary"
                    >
                      {{ work.secondaryCtaText || '在线工作台' }} <span aria-hidden="true">↗</span>
                    </a>
                  </template>
                  <template v-if="work.tertiaryHref">
                    <button
                      v-if="work.tertiaryUseRouter"
                      type="button"
                      class="mobile-gallery-secondary"
                      @click="navigateSecondary(work.tertiaryHref)"
                    >
                      {{ work.tertiaryCtaText }} <span aria-hidden="true">↗</span>
                    </button>
                    <a
                      v-else
                      :href="work.tertiaryHref"
                      :target="getLinkTarget(work.tertiaryHref, work.tertiaryOpenInNewTab)"
                      :rel="getLinkRel(work.tertiaryHref, work.tertiaryOpenInNewTab)"
                      class="mobile-gallery-secondary"
                    >
                      {{ work.tertiaryCtaText }} <span aria-hidden="true">↗</span>
                    </a>
                  </template>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- ========================================================
           第四幕：暖米白杂志深度专栏 + 物理重力品牌标签游乐场 + 关于与工具栈
           ======================================================== -->
      <div class="ambient-mid-wrapper">
        <AmbientBranchCanvas :is-night="isNight" />

        <!-- 精选思考：杂志目录 + 毛玻璃抽屉全文阅读 -->
        <section id="essays" class="editorial-section">
          <div class="container">
            <div class="section-head">
              <div>
                <p class="mono-label accent-label">ACT 04 · ESSAYS & DEEP NOTES</p>
                <h2 class="section-title" data-cursor="giant">精选深度思考</h2>
              </div>
              <p class="section-note">
                写给一线创始人与独立创作者的商业观察笔记。点击任意篇目展开右侧毛玻璃全文抽屉。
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
                    <span class="essay-read-meter" aria-hidden="true"><i></i></span>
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

        <!-- 关于 Junday + 可拖拽物理重力标签游乐场 + 工具栈 -->
        <section id="about" class="editorial-section section-tinted">
          <div class="container">
            <div class="section-head">
              <div>
                <p class="mono-label accent-label">SECTION 04 · ABOUT, PLAYGROUND & STACK</p>
                <h2 class="section-title" data-cursor="giant">关于 Junday 与武器库</h2>
              </div>
              <p class="section-note">
                把我的核心关注坐标做成了一个真实重力物理舞台——滚到这里时，试着抓住标签甩出去！
              </p>
            </div>

            <!-- V3 #4：可拖拽物理重力品牌标签游乐场 -->
            <PhysicsPillsPlayground />

            <!-- Anthony Fu 风格正文内嵌带图标微型品牌徽章自述 -->
            <div class="antfu-bio-box">
              <p class="bio-paragraph">
                你好，我是 <strong>Junday</strong>。我正在围绕一个清晰的长期愿景持续实践：<em>打造一家以 AI 驱动的消费品创新公司，把爆品打造从偶然灵感升级为可复现的科学工程。</em>
              </p>
              <p class="bio-paragraph">
                在 <strong>01 AI 研究</strong> 专栏，我持续维护面向创始人与业务团队的公开实战库
                <a href="/guide/" class="inline-badge">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <path d="M2.5 3.2h4.2c1 0 1.3.5 1.3 1.3v8.3c0-.7-.6-1.1-1.4-1.1H2.5V3.2Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
                    <path d="M13.5 3.2H9.3c-1 0-1.3.5-1.3 1.3v8.3c0-.7.6-1.1 1.4-1.1h4.1V3.2Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
                  </svg>
                  <span>AI 商业指南</span>
                </a>
                、拆解 Orca / T3 / Linear / Factory 的
                <a href="/ai-org/" class="inline-badge">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <circle cx="8" cy="4" r="2" stroke="currentColor" stroke-width="1.3" />
                    <circle cx="3.5" cy="12" r="1.8" stroke="currentColor" stroke-width="1.3" />
                    <circle cx="12.5" cy="12" r="1.8" stroke="currentColor" stroke-width="1.3" />
                    <path d="M6.8 5.6 4.5 10.4M9.2 5.6l2.3 4.8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
                  </svg>
                  <span>AI 组织与工具哲学</span>
                </a>
                与
                <a href="/roadmap" class="inline-badge">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <path d="M3 12.5 12.5 3M6.5 3H12.5V9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  <span>4 阶段学习路线</span>
                </a>
                ；在 <strong>02 战略研究</strong> 专栏，我以
                <a href="/min-profit-model" class="inline-badge" rel="external" target="_self">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <path d="M2.5 12.5h11M4 10V7.2M7.3 10V4.5M10.6 10V6M13 10V8.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
                  </svg>
                  <span>企业最小盈利模型</span>
                </a>
                为首篇沉淀商业底层方法论；在 <strong>03 选品与爆品</strong> 专栏，我打造了 V3.0 正交实证版
                <a href="/product-selection" class="inline-badge" rel="external" target="_self">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <rect x="2.2" y="2.2" width="4.8" height="4.8" rx="1.1" stroke="currentColor" stroke-width="1.3" />
                    <rect x="9" y="2.2" width="4.8" height="4.8" rx="1.1" stroke="currentColor" stroke-width="1.3" />
                    <rect x="2.2" y="9" width="4.8" height="4.8" rx="1.1" stroke="currentColor" stroke-width="1.3" />
                    <path d="M9.4 11.4 10.9 12.9 13.8 9.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  <span>V3.0 正交选品引擎</span>
                </a>
                （生产工作台运行于
                <a
                  href="https://xuanpin.junday.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-badge"
                >
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <circle cx="8" cy="8" r="5.6" stroke="currentColor" stroke-width="1.3" />
                    <path d="M2.6 8h10.8M8 2.4c1.6 1.5 2.4 3.4 2.4 5.6S9.6 12.1 8 13.6C6.4 12.1 5.6 10.2 5.6 8S6.4 3.9 8 2.4Z" stroke="currentColor" stroke-width="1.15" />
                  </svg>
                  <span>xuanpin.junday.net</span>
                </a>
                ）。
              </p>
              <p class="bio-paragraph">
                在 <strong>04 消费者研究</strong> 专栏，我搭建了
                <button
                  type="button"
                  class="inline-badge"
                  @click="navigateSecondary('/consumer/')"
                >
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <circle cx="8" cy="6" r="2.6" stroke="currentColor" stroke-width="1.3" />
                    <path d="M3.2 13.4c.7-2.4 2.5-3.6 4.8-3.6s4.1 1.2 4.8 3.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
                  </svg>
                  <span>心理×定性×定量研究体系</span>
                </button>
                12 篇全链路手册与全球循证信源库；在 <strong>05 内容科学</strong> 专栏，我通过
                <a href="/content-science" class="inline-badge" rel="external" target="_self">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <path d="M8 2.2 13 5v6l-5 2.8L3 11V5l5-2.8Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
                  </svg>
                  <span>14 要素内容科学</span>
                </a>
                与 53 篇图文手册建立可拆解、可归因的科学表达产能；在 <strong>06 品牌研究</strong> 专栏，我沉淀了
                <button
                  type="button"
                  class="inline-badge"
                  @click="navigateSecondary('/brand/')"
                >
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                    <path d="M8 2.2 10 6l4.2.6-3 3 .7 4.2L8 11.8 4.1 13.8l.7-4.2-3-3L6 6l2-3.8Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" />
                  </svg>
                  <span>品牌资产与心智溢价</span>
                </button>
                10 篇深度手册，并把相关开源工程沉淀在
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

            <!-- AI × 内容工具栈 -->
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

      <!-- ========================================================
           压轴互动幕：微信二维码散开拼成 3D 像素小海豹联系区（独立 sticky 舞台）
           ======================================================== -->
      <WechatVoxelContact
        id="connect"
        :is-night="isNight"
        :qr-src="brandMeta.wechatQrUrl"
      />
    </main>

    <!-- ========================================================
         第五幕：弧形过渡深炭黑电影感页脚 + 160px 磁吸赤陶大圆按钮
         ======================================================== -->
    <footer id="footer" ref="footerRef" class="curved-dark-footer">
      <div class="footer-arc-wrap" aria-hidden="true">
        <svg class="footer-arc-svg" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path :d="footerArcCurve" fill="#121316" />
        </svg>
      </div>

      <div class="footer-body">
        <div class="container">
          <p class="mono-label footer-kicker">ACT 06 · LET'S BUILD COMPOUNDING THINGS</p>

          <div class="footer-hero-row">
            <h2 class="footer-giant-title" data-cursor="giant">
              一起做<br />有<em>复利</em>的事。
            </h2>

            <!-- 160px 物理磁吸赤陶大圆按钮：点击滚回 3D 小海豹与微信二维码同框位置 -->
            <div class="footer-cta-orb">
              <MagneticCircle
                tag="button"
                :size="160"
                variant="footer"
                aria-label="滚动至微信二维码 3D 联系区"
                @click="scrollToConnectMorph"
              >
                <span class="mc-en">GET IN TOUCH</span>
                <span class="mc-cn">一起聊聊 ↗</span>
              </MagneticCircle>
            </div>
          </div>

          <div class="footer-divider"></div>

          <div class="footer-capsules-row">
            <button
              type="button"
              class="footer-pill-btn is-primary"
              @click="scrollToConnectMorph"
            >
              <span class="pill-dot"></span>
              <span>微信扫码联系</span>
              <span class="pill-hint">3D 联系区 ↑</span>
            </button>

            <button type="button" class="footer-pill-btn" @click="copyEmail">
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
              <span>01 AI 研究</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="/min-profit-model"
              class="footer-pill-btn"
              rel="external"
              target="_self"
            >
              <span>02 战略研究</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="/product-selection"
              class="footer-pill-btn"
              rel="external"
              target="_self"
            >
              <span>03 选品与爆品</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              class="footer-pill-btn"
              @click="navigateSecondary('/consumer/')"
            >
              <span>04 消费者研究</span>
              <span aria-hidden="true">↗</span>
            </button>

            <a
              href="/content-science"
              class="footer-pill-btn"
              rel="external"
              target="_self"
            >
              <span>05 内容科学</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              class="footer-pill-btn"
              @click="navigateSecondary('/brand/')"
            >
              <span>06 品牌研究</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          <div class="footer-meta-bar">
            <div class="footer-meta-col footer-brand-col">
              <span class="footer-meta-k">EDITION</span>
              <span class="footer-brand-row">
                <JundaySealLogo :size="24" surface="dark" />
                <span class="footer-meta-v">{{ brandMeta.copyright }}</span>
              </span>
            </div>

            <div class="footer-meta-col">
              <span class="footer-meta-k">LOCAL TIME · GMT+8</span>
              <span class="footer-meta-v is-clock">{{ localTimeStr }}</span>
            </div>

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
                  stroke="#e05d42"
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
         第三幕（浮层）：桌面端 400×290 速度驱动 3D 倾角画册浮卡 + EXPLORE ↗ 光标
         （始终参与 SSR，避免 VitePress .lean.js 裁剪静态块）
         ======================================================== -->
    <div
      class="hover-preview-card"
      :class="{ 'is-enabled': hoverCardEnabled, 'is-visible': hoverCardEnabled && hoverCardVisible }"
      :style="{
        transform: `translate3d(${cardPos.x.toFixed(1)}px, ${cardPos.y.toFixed(1)}px, 0) translate(-50%, -50%) perspective(920px) rotateX(${cardTilt.rx.toFixed(2)}deg) rotateY(${cardTilt.ry.toFixed(2)}deg) rotateZ(${cardTilt.rz.toFixed(2)}deg) scale(${hoverCardVisible ? 1 : 0.72})`,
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
      <!-- 动态光泽扫过层 -->
      <div
        class="hover-card-sheen"
        :style="{
          background: `linear-gradient(115deg, transparent ${Math.max(0, cardTilt.sheenX - 28).toFixed(0)}%, rgba(255,255,255,0.22) ${cardTilt.sheenX.toFixed(0)}%, transparent ${Math.min(100, cardTilt.sheenX + 28).toFixed(0)}%)`,
        }"
      ></div>
    </div>

    <div
      class="hover-preview-cursor"
      :class="{ 'is-enabled': hoverCardEnabled, 'is-visible': hoverCardEnabled && hoverCardVisible }"
      :style="{
        transform: `translate3d(${cursorPos.x.toFixed(1)}px, ${cursorPos.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${hoverCardVisible ? 1 : 0.28})`,
      }"
      aria-hidden="true"
    >
      <span>EXPLORE ↗</span>
    </div>

    <!-- ========================================================
         SVG 弧形深炭黑全屏侧拉导航抽屉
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
            <path :d="drawerCurvePath" fill="#121316" />
          </svg>

          <div class="side-drawer-panel">
            <div class="side-drawer-top">
              <span class="side-drawer-brand">
                <JundaySealLogo :size="24" surface="dark" />
                <span class="mono-label">NAVIGATION · JUNDAY.NET</span>
              </span>
              <button
                type="button"
                class="side-drawer-close"
                aria-label="关闭侧拉菜单"
                @click="sideDrawerOpen = false"
              >
                关闭 ESC
              </button>
            </div>

            <nav class="side-drawer-nav" aria-label="侧栏章节导航">
              <a
                v-for="(item, idx) in drawerSectionLinks"
                :key="item.id"
                :href="`#${item.id}`"
                class="side-nav-item"
                :class="{ 'is-active': activeSection === item.id }"
                @click.prevent="item.id === 'connect' ? scrollToConnectMorph() : scrollToSection(item.id)"
              >
                <span class="side-nav-idx">0{{ idx + 1 }}</span>
                <span class="side-nav-label">{{ item.label }}</span>
              </a>
            </nav>

            <div class="side-drawer-pillars">
              <div class="side-pillar-group">
                <span class="mono-label side-pillar-kicker">01 · AI 研究</span>
                <div class="side-asset-links">
                  <a href="/guide/" class="side-asset-chip">AI 商业指南首页 ↗</a>
                  <a href="/roadmap" class="side-asset-chip">4 阶段学习路线 ↗</a>
                  <a href="/models/comparison" class="side-asset-chip">旗舰模型对比 ↗</a>
                  <a href="/tools/index" class="side-asset-chip">工具栈与 Coding Agents ↗</a>
                </div>
              </div>

              <div class="side-pillar-group">
                <span class="mono-label side-pillar-kicker">02 · 战略研究</span>
                <div class="side-asset-links">
                  <a href="/min-profit-model" class="side-asset-chip" rel="external" target="_self">企业最小盈利模型 ↗</a>
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/strategy/')"
                  >
                    23 篇战略研究知识库 ↗
                  </button>
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/strategy/retail-nine-metrics')"
                  >
                    零售九阴真经 9 大指标 ↗
                  </button>
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/strategy/incentive-system')"
                  >
                    激励与分钱体系 ↗
                  </button>
                </div>
              </div>

              <div class="side-pillar-group">
                <span class="mono-label side-pillar-kicker">03 · 选品与爆品</span>
                <div class="side-asset-links">
                  <a href="/product-selection" class="side-asset-chip" rel="external" target="_self">V3.0 正交选品体检台 ↗</a>
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/selection/')"
                  >
                    16 篇选品守门 × 爆品进攻双段知识库 ↗
                  </button>
                  <a
                    href="https://xuanpin.junday.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="side-asset-chip"
                  >
                    完整选品工作台 ↗
                  </a>
                </div>
              </div>

              <div class="side-pillar-group">
                <span class="mono-label side-pillar-kicker">04 · 消费者研究</span>
                <div class="side-asset-links">
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/consumer/')"
                  >
                    消费者研究总纲（12 篇）↗
                  </button>
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/consumer/qual-quant-validation')"
                  >
                    15 概念定性×定量总表 ↗
                  </button>
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/consumer/involvement-and-risk')"
                  >
                    介入度与感知风险 ↗
                  </button>
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/consumer/decision-path-and-segmentation')"
                  >
                    7 段决策路径与细分 ↗
                  </button>
                </div>
              </div>

              <div class="side-pillar-group">
                <span class="mono-label side-pillar-kicker">05 · 内容科学</span>
                <div class="side-asset-links">
                  <a href="/content-science" class="side-asset-chip" rel="external" target="_self">交互总控台 ↗</a>
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/content/')"
                  >
                    53 篇图文知识库 ↗
                  </button>
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/content/growth/launch-media-kol')"
                  >
                    新品媒体与 KOL 投放 ↗
                  </button>
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/content/prompts/guide')"
                  >
                    AI 拆解提示词库 ↗
                  </button>
                </div>
              </div>

              <div class="side-pillar-group">
                <span class="mono-label side-pillar-kicker">06 · 品牌研究</span>
                <div class="side-asset-links">
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/brand/')"
                  >
                    品牌研究总览（10 篇）↗
                  </button>
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/brand/silver-bullet-and-upgrade')"
                  >
                    银弹产品向上延伸 ↗
                  </button>
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/brand/sensory-and-pricing-power')"
                  >
                    感官营销与高毛利 ↗
                  </button>
                  <button
                    type="button"
                    class="side-asset-chip is-btn"
                    @click="navigateSecondary('/brand/case-popmart-and-blindbox')"
                  >
                    泡泡玛特经典拆解 ↗
                  </button>
                </div>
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
         页内毛玻璃阅读抽屉（3 篇原创深度短文 & 作品方法论说明）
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
                <p v-for="(para, idx) in activeWork.detailParagraphs" :key="idx">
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

    <!-- Toast 提示 -->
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
   Junday Journal Design System（与全站 Single Source of Truth 精确对齐）
   ============================================================ */
.editorial-root {
  --paper: #F9F7F2;
  --paper-soft: #F2EFE8;
  --paper-elevated: #FFFFFF;
  --ink: #171614;
  --ink-secondary: #5E5A53;
  --ink-muted: #8A847A;
  --accent: #B84A39;
  --accent-deep: #9E3C2D;
  --accent-soft: rgba(184, 74, 57, 0.10);
  --rule: rgba(23, 22, 20, 0.10);
  --rule-strong: rgba(23, 22, 20, 0.22);
  --pill-bg: rgba(249, 247, 242, 0.84);
  --pill-border: rgba(23, 22, 20, 0.12);
  --pill-shadow: 0 12px 34px rgba(23, 22, 20, 0.09);
  --badge-bg: rgba(23, 22, 20, 0.055);
  --badge-border: rgba(23, 22, 20, 0.12);
  --marquee-color: rgba(23, 22, 20, 0.12);
  --font-serif: 'Instrument Serif', 'Newsreader', 'Noto Serif SC', 'Songti SC', 'STSong', Georgia, serif;
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

  position: relative;
  min-height: 100vh;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-sans);
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
  transition: background-color 0.4s ease, color 0.4s ease;
}

.editorial-root.is-night {
  --paper: #0E0F11;
  --paper-soft: #17181B;
  --paper-elevated: #1C1D20;
  --ink: #F3EFE6;
  --ink-secondary: #A49E94;
  --ink-muted: #78736A;
  --accent: #D9624F;
  --accent-deep: #C9523F;
  --accent-soft: rgba(217, 98, 79, 0.16);
  --rule: rgba(249, 247, 242, 0.10);
  --rule-strong: rgba(249, 247, 242, 0.22);
  --pill-bg: rgba(23, 24, 27, 0.82);
  --pill-border: rgba(249, 247, 242, 0.13);
  --pill-shadow: 0 14px 36px rgba(0, 0, 0, 0.46);
  --badge-bg: rgba(249, 247, 242, 0.08);
  --badge-border: rgba(249, 247, 242, 0.14);
  --marquee-color: rgba(249, 247, 242, 0.11);
}

.editorial-root * {
  box-sizing: border-box;
}

.film-grain-overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
  pointer-events: none;
  opacity: 0.032;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.editorial-root.is-night .film-grain-overlay {
  opacity: 0.05;
}

.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(18px, 3.6vw, 48px);
}

.mono-label {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  line-height: 1.4;
}

.mono-label.muted {
  color: var(--ink-muted);
}

.mono-label.accent-label {
  color: var(--accent);
  font-weight: 600;
}

/* ============================================================
   顶部悬浮玻璃药丸导航栏（自动适配情绪幕布明暗）
   ============================================================ */
.floating-pill-header {
  position: fixed;
  top: 16px;
  left: 0;
  right: 0;
  z-index: 120;
  display: flex;
  justify-content: center;
  padding: 0 16px;
  pointer-events: none;
}

.glass-pill-nav {
  pointer-events: all;
  width: min(1080px, calc(100vw - 24px));
  max-width: 1080px;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 10px 0 12px;
  border-radius: 999px;
  background: var(--pill-bg);
  border: 1px solid var(--pill-border);
  box-shadow: var(--pill-shadow);
  backdrop-filter: blur(18px) saturate(150%);
  -webkit-backdrop-filter: blur(18px) saturate(150%);
  transition: background-color 0.35s ease, border-color 0.35s ease, color 0.35s ease;
}

.glass-pill-nav.is-dark-surface {
  background: rgba(16, 17, 20, 0.8);
  border-color: rgba(247, 244, 236, 0.14);
  color: #f5f2ea;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.36);
}

.pill-logo {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  text-decoration: none;
  color: inherit;
  padding: 4px 8px 4px 4px;
  border-radius: 999px;
  flex-shrink: 0;
}

.pill-seal-logo {
  box-shadow: 0 2px 8px rgba(23, 22, 20, 0.14);
}

.glass-pill-nav.is-dark-surface .pill-seal-logo {
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.42);
}

.footer-brand-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.side-drawer-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.logo-text {
  font-family: var(--font-serif);
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 0.01em;
  line-height: 1;
}

.pill-links {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-wrap: nowrap;
}

.pill-link {
  display: inline-flex;
  align-items: center;
  height: 34px;
  text-decoration: none;
  color: var(--ink-secondary);
  font-size: 13.5px;
  font-weight: 500;
  padding: 0 10px;
  border-radius: 999px;
  white-space: nowrap;
  flex-shrink: 0;
  transition: color 0.2s ease, background-color 0.2s ease;
}

@media (max-width: 1120px) and (min-width: 861px) {
  .glass-pill-nav {
    gap: 6px;
    padding: 0 8px 0 10px;
  }
  .pill-links {
    gap: 1px;
  }
  .pill-link {
    font-size: 13px;
    padding: 0 8px;
  }
}

.glass-pill-nav.is-dark-surface .pill-link {
  color: rgba(245, 242, 234, 0.76);
}

.pill-link:hover {
  color: var(--ink);
  background: var(--badge-bg);
}

.pill-link.is-active {
  color: var(--accent);
  background: var(--accent-soft);
  font-weight: 600;
}

.glass-pill-nav.is-dark-surface .pill-link:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.12);
}

.glass-pill-nav.is-dark-surface .pill-link.is-active {
  color: #ff9c8a;
  background: rgba(217, 98, 79, 0.22);
}

.pill-guide-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: 6px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  color: var(--accent);
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid rgba(196, 69, 48, 0.28);
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.glass-pill-nav.is-dark-surface .pill-guide-link {
  background: rgba(224, 93, 66, 0.22);
  border-color: rgba(224, 93, 66, 0.45);
  color: #ffd0c4;
}

.pill-guide-link:hover {
  background: var(--accent);
  color: #ffffff;
  transform: translateY(-1px);
}

.pill-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.theme-switch-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--rule);
  background: transparent;
  color: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.glass-pill-nav.is-dark-surface .theme-switch-btn {
  border-color: rgba(245, 242, 234, 0.2);
}

.theme-switch-btn:hover {
  border-color: var(--accent);
  background: var(--badge-bg);
}

.pill-mobile-menu {
  display: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--rule);
  background: transparent;
  color: inherit;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  padding: 0;
}

.pill-mobile-menu span {
  display: block;
  width: 14px;
  height: 1.5px;
  background: currentColor;
  border-radius: 2px;
}

/* 浮动磁性圆球汉堡菜单 */
.floating-burger-wrap {
  position: fixed;
  top: 18px;
  right: 22px;
  z-index: 80;
  opacity: 0;
  transform: scale(0.45);
  pointer-events: none;
  transition: opacity 0.34s cubic-bezier(0.22, 1, 0.36, 1), transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.floating-burger-wrap.is-shown {
  opacity: 1;
  transform: scale(1);
  pointer-events: all;
}

.burger-bars {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 22px;
}

.burger-bars i {
  display: block;
  width: 100%;
  height: 1.6px;
  background: currentColor;
  border-radius: 2px;
  transition: transform 0.3s ease;
}

.burger-bars.is-open i:first-child {
  transform: translateY(3.8px) rotate(45deg);
}

.burger-bars.is-open i:last-child {
  transform: translateY(-3.8px) rotate(-45deg);
}

/* ============================================================
   第一幕：100vh 电影宽银幕视觉核爆首屏
   ============================================================ */
.hero-section {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-top: 86px;
  overflow: hidden;
  border-bottom: 1px solid var(--rule);
}

.located-badge {
  position: absolute;
  left: 0;
  top: 43%;
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 10px 7px 14px;
  border-radius: 0 999px 999px 0;
  background: #141518;
  color: #f4f1ea;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-left: none;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.24);
}

.located-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.located-k {
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.08em;
  color: rgba(244, 241, 234, 0.62);
}

.located-v {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.globe-orb {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #e8775e;
}

.globe-svg {
  animation: globeSpin 18s linear infinite;
}

@keyframes globeSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.hero-container {
  position: relative;
  z-index: 3;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: 12px;
  padding-bottom: 16px;
}

.issue-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--rule);
  margin-bottom: clamp(18px, 2.8vh, 30px);
  color: var(--ink-muted);
}

.hero-impact-stage {
  opacity: 0;
  transform: scale(1.14) translate3d(0, 26px, 0);
  transform-origin: left center;
  transition:
    transform 0.88s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.52s ease;
}

.hero-impact-stage.is-revealed {
  opacity: 1;
  transform: scale(1) translate3d(0, 0, 0);
}

.hero-kicker-row {
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.hero-methodology-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 14px 0 10px;
  border-radius: 999px;
  background: linear-gradient(135deg, #B84A39 0%, #C96839 58%, #D9A03E 100%);
  color: #FAF7F0;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  border: 1px solid rgba(217, 160, 62, 0.55);
  box-shadow: 0 8px 22px rgba(184, 74, 57, 0.24);
  transition: transform 0.22s ease, box-shadow 0.22s ease, filter 0.22s ease;
}

.hero-methodology-pill:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
  box-shadow: 0 12px 28px rgba(184, 74, 57, 0.34);
}

.hero-meth-badge {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 8px;
  border-radius: 999px;
  background: rgba(23, 22, 20, 0.22);
  color: #FFF6E0;
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.hero-live-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--pill-bg);
  border: 1px solid var(--rule-strong);
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--ink-secondary);
  backdrop-filter: blur(8px);
}

.live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px rgba(196, 69, 48, 0.8);
  animation: pulseDot 2s ease-in-out infinite;
}

@keyframes pulseDot {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.38); opacity: 0.65; }
}

/* 破格巨型撞击标题 */
.hero-giant-headline {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(48px, 7.6vw, 118px);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -0.03em;
  color: var(--ink);
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 0.8vh, 10px);
}

.headline-line {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: clamp(10px, 1.8vw, 24px);
}

.line-mid {
  padding-left: clamp(0px, 4.5vw, 72px);
}

.line-bottom {
  padding-left: clamp(0px, 1.5vw, 22px);
}

.hl-en-tag {
  font-family: var(--font-mono);
  font-size: clamp(11px, 1.15vw, 15px);
  font-weight: 600;
  letter-spacing: 0.18em;
  color: var(--accent);
  padding: 5px 12px;
  border: 1px solid rgba(196, 69, 48, 0.42);
  border-radius: 999px;
  align-self: center;
  background: var(--pill-bg);
}

.hl-outline {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(46px, 7.2vw, 112px);
  letter-spacing: 0.02em;
  color: transparent;
  -webkit-text-stroke: 1.6px var(--ink);
  opacity: 0.72;
}

.hl-terracotta {
  font-style: italic;
  color: var(--accent);
  padding: 0 0.06em;
  text-shadow: 0 12px 34px rgba(196, 69, 48, 0.22);
}

/* 首屏下半部：左侧身份解密 + CTA，右侧紧凑 NOW 卡 */
.hero-lower-band {
  margin-top: clamp(24px, 3.6vh, 42px);
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(290px, 390px);
  gap: clamp(22px, 3.4vw, 48px);
  align-items: end;
}

.hero-scramble-sentence {
  margin: 0 0 12px;
  font-size: clamp(16px, 1.45vw, 20px);
  line-height: 1.6;
  color: var(--ink);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.scramble-chip {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 13px;
  border-radius: 999px;
  border: 1px solid rgba(196, 69, 48, 0.42);
  background: var(--accent-soft);
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.88em;
  font-weight: 600;
  cursor: pointer;
  min-width: 138px;
  justify-content: center;
  transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.scramble-chip:hover {
  background: var(--accent);
  color: #ffffff;
  transform: translateY(-1px);
}

.scramble-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.hero-lead {
  margin: 0;
  max-width: 580px;
  font-size: 15.5px;
  line-height: 1.78;
  color: var(--ink-secondary);
}

.hero-actions {
  margin-top: 22px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.btn-primary,
.btn-secondary,
.btn-ghost,
.btn-methodology-gold {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.24s ease, border-color 0.24s ease, color 0.24s ease, box-shadow 0.24s ease;
}

.btn-methodology-gold {
  background: linear-gradient(135deg, #B84A39 0%, #C96839 58%, #D9A03E 100%);
  color: #FAF7F0;
  border: 1px solid rgba(217, 160, 62, 0.55);
  box-shadow: 0 12px 28px rgba(184, 74, 57, 0.28);
}

.btn-methodology-gold:hover {
  background: linear-gradient(135deg, #9E3C2D 0%, #B84A39 55%, #C98B2B 100%);
  color: #FFFFFF;
  transform: translateY(-2px);
  box-shadow: 0 16px 34px rgba(184, 74, 57, 0.36);
}

.methodology-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #F9E3B4;
  box-shadow: 0 0 0 3px rgba(249, 227, 180, 0.25);
}

.btn-primary {
  background: var(--ink);
  color: var(--paper);
  border: 1px solid var(--ink);
  box-shadow: 0 12px 26px rgba(18, 18, 16, 0.18);
}

.btn-primary:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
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
  border: 1px solid var(--rule);
}

.btn-ghost:hover {
  color: var(--ink);
  border-color: var(--ink);
  transform: translateY(-2px);
}

/* 紧凑悬浮六大核心支柱直达卡 */
.now-compact-card {
  border-radius: 16px;
  padding: 11px 15px;
  background: var(--pill-bg);
  border: 1px solid var(--rule-strong);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 18px 42px rgba(18, 18, 16, 0.08);
}

.now-compact-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 7px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--rule);
}

.now-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ink);
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
}

.now-compact-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.now-compact-item {
  display: block;
}

.now-compact-link {
  display: grid;
  grid-template-columns: 24px 1fr 16px;
  gap: 8px;
  align-items: start;
  padding: 4px 8px;
  margin: 0 -8px;
  border-radius: 10px;
  text-decoration: none;
  color: inherit;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.now-compact-link.is-router-btn {
  width: calc(100% + 16px);
  border: none;
  background: transparent;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
}

.now-compact-link:hover {
  background: var(--badge-bg);
  transform: translateX(2px);
}

.mono-code {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  color: var(--accent);
  padding-top: 2px;
}

.now-compact-body {
  min-width: 0;
}

.now-compact-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.now-compact-item strong {
  display: inline-block;
  font-size: 13px;
  font-weight: 700;
  color: var(--ink);
}

.now-compact-badge {
  font-family: var(--font-mono);
  font-size: 9.5px;
  font-weight: 600;
  padding: 1.5px 6px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  letter-spacing: 0.04em;
}

.now-compact-detail {
  display: block;
  font-size: 11.5px;
  line-height: 1.4;
  color: var(--ink-secondary);
  margin-top: 1px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.now-compact-arrow {
  font-size: 12px;
  color: var(--ink-muted);
  padding-top: 2px;
  transition: color 0.2s ease, transform 0.2s ease;
}

.now-compact-link:hover .now-compact-arrow {
  color: var(--accent);
  transform: translate(2px, -2px);
}

/* 首屏底部巨型速度感应跑马灯 */
.velocity-marquee {
  position: relative;
  z-index: 3;
  width: 100%;
  overflow: hidden;
  border-top: 1px solid var(--rule);
  padding: 8px 0 12px;
  user-select: none;
}

.marquee-track {
  display: flex;
  width: max-content;
  will-change: transform;
}

.marquee-segment {
  display: flex;
  align-items: center;
  gap: 42px;
  padding-right: 42px;
  font-family: var(--font-serif);
  font-size: clamp(66px, 10.5vw, 154px);
  line-height: 0.94;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.mq-solid {
  color: var(--marquee-color);
}

.mq-stroke {
  color: transparent;
  -webkit-text-stroke: 1.3px var(--marquee-color);
}

/* ============================================================
   第二幕：炽烈赤陶红全屏宣言屏（Shock Manifesto）
   ============================================================ */
.shock-manifesto-section {
  position: relative;
  background: linear-gradient(155deg, #c64731 0%, #b33c29 52%, #972e1e 100%);
  color: #fff9f5;
  padding: clamp(78px, 10vh, 118px) 0 clamp(44px, 6vh, 72px);
  overflow: hidden;
}

.shock-bg-grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.14;
  background-image:
    linear-gradient(rgba(255, 249, 245, 0.25) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 249, 245, 0.25) 1px, transparent 1px);
  background-size: 64px 64px;
}

.shock-container {
  position: relative;
  z-index: 2;
}

.shock-eyebrow-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: clamp(32px, 5vh, 56px);
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 249, 245, 0.24);
}

.shock-badge {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(18, 18, 16, 0.26);
  border: 1px solid rgba(255, 249, 245, 0.3);
}

.shock-scroll-hint {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  color: rgba(255, 249, 245, 0.72);
}

.shock-statement {
  margin: 0;
  max-width: 1120px;
  font-family: var(--font-serif);
  font-size: clamp(30px, 4.7vw, 66px);
  font-weight: 700;
  line-height: 1.24;
  letter-spacing: -0.02em;
}

.shock-segment {
  display: inline;
  will-change: opacity, transform;
  transition: opacity 0.14s linear, transform 0.18s ease-out;
}

.shock-segment.is-emph {
  white-space: nowrap;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 8px;
  text-decoration-color: rgba(255, 249, 245, 0.52);
}

.shock-footnote {
  margin-top: clamp(26px, 3.6vh, 42px);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 11.5px;
  letter-spacing: 0.14em;
  color: rgba(255, 249, 245, 0.72);
}

/* 双向撕裂视差大字带 */
.kinetic-ribbons {
  position: relative;
  z-index: 2;
  margin-top: clamp(28px, 4vh, 46px);
  padding-top: 18px;
  border-top: 1px solid rgba(255, 249, 245, 0.22);
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow: hidden;
  user-select: none;
}

.kinetic-row {
  white-space: nowrap;
  font-family: var(--font-serif);
  font-size: clamp(44px, 7.2vw, 108px);
  line-height: 0.96;
  letter-spacing: -0.01em;
  will-change: transform;
}

.kinetic-row.is-outline {
  color: transparent;
  -webkit-text-stroke: 1.5px rgba(255, 249, 245, 0.62);
}

.kinetic-row.is-solid {
  color: rgba(255, 249, 245, 0.92);
  font-style: italic;
}

/* ============================================================
   核心主张三支柱 + 数字统计条
   ============================================================ */
.editorial-section {
  position: relative;
  z-index: 2;
  padding: clamp(72px, 9.5vh, 122px) 0;
}

.section-tinted {
  background: var(--paper-soft);
  border-top: 1px solid var(--rule);
}

.manifesto-banner {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 32px;
  padding-bottom: 42px;
  border-bottom: 1px solid var(--rule);
}

.section-title {
  margin: 10px 0 0;
  font-family: var(--font-serif);
  font-size: clamp(32px, 4.4vw, 58px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: var(--ink);
}

.manifesto-lead {
  margin: 16px 0 0;
  max-width: 640px;
  font-size: 16.5px;
  line-height: 1.8;
  color: var(--ink-secondary);
}

.manifesto-lead strong {
  color: var(--ink);
  font-weight: 700;
}

.mc-en {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  opacity: 0.74;
}

.mc-cn {
  font-size: 14.5px;
  font-weight: 600;
}

/* 方案 A：五种长期能力编辑矩阵（6 列非对称高级杂志排布：3 + 2） */
.capabilities-grid {
  margin-top: 44px;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 22px;
}

.capability-card {
  grid-column: span 2;
  position: relative;
  padding: 28px 26px 24px;
  border-radius: 16px;
  background: var(--paper-elevated);
  border: 1px solid var(--rule);
  border-top: 2px solid var(--accent);
  display: flex;
  flex-direction: column;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.28s ease, box-shadow 0.28s ease;
}

.capability-card:nth-child(4),
.capability-card:nth-child(5) {
  grid-column: span 3;
}

.capability-card:hover {
  transform: translateY(-5px);
  border-color: var(--accent);
  box-shadow: 0 22px 46px rgba(18, 18, 16, 0.09);
}

.editorial-root.is-night .capability-card:hover {
  box-shadow: 0 22px 46px rgba(0, 0, 0, 0.42);
}

.capability-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--rule);
}

.capability-num {
  font-family: var(--font-serif);
  font-size: 36px;
  font-style: italic;
  font-weight: 600;
  color: var(--accent);
  line-height: 1;
}

.capability-title {
  margin: 18px 0 12px;
  font-family: var(--font-serif);
  font-size: clamp(20px, 1.8vw, 25px);
  font-weight: 700;
  line-height: 1.32;
  color: var(--ink);
}

.capability-desc {
  margin: 0 0 22px;
  font-size: 14.5px;
  line-height: 1.78;
  color: var(--ink-secondary);
  flex: 1;
}

.capability-foot {
  padding-top: 14px;
  border-top: 1px dashed var(--rule-strong);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.capabilities-concept-wrap {
  margin-top: 36px;
}

.jd-home-concept {
  margin: 0 auto;
  max-width: 960px;
  border-color: var(--rule);
  background: var(--paper-elevated);
}

.jd-home-concept figcaption {
  border-top-color: var(--rule);
  background: var(--paper-elevated);
  color: var(--ink-secondary);
}

.jd-home-concept figcaption strong {
  color: var(--ink);
}

.jd-home-concept .jd-fig-dot {
  background: var(--accent);
}

.jd-home-concept .jd-fig-zoom {
  border-color: var(--rule) !important;
  background: var(--paper-subtle);
  color: var(--ink-secondary) !important;
}

.jd-home-concept .jd-fig-zoom:hover {
  border-color: var(--accent) !important;
  color: var(--accent) !important;
}

.editorial-root.is-night .jd-home-concept {
  border-color: rgba(243, 239, 230, 0.14);
  background: #17181B;
}

.editorial-root.is-night .jd-home-concept img {
  filter: brightness(0.92) contrast(1.03);
}

.editorial-root.is-night .jd-home-concept figcaption {
  border-top-color: rgba(243, 239, 230, 0.12);
  background: #17181B;
}

.capability-link-label {
  font-size: 10px;
  letter-spacing: 0.12em;
}

.capability-pillar-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid rgba(184, 74, 57, 0.34);
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.capability-pillar-btn:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
  transform: translateY(-1px);
}

.cap-arrow {
  display: inline-block;
  transition: transform 0.2s ease;
}

.capability-pillar-btn:hover .cap-arrow {
  transform: translateX(3px);
}

/* 数字计数条 */
.metrics-strip {
  border-top: 1px solid var(--rule);
  background: var(--paper-soft);
  padding: 44px 0;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.metric-cell {
  padding-left: 18px;
  border-left: 1px solid var(--rule-strong);
}

.metric-number {
  margin: 8px 0 4px;
  font-family: var(--font-serif);
  font-size: clamp(38px, 4.4vw, 60px);
  font-weight: 700;
  line-height: 1;
  color: var(--ink);
}

.metric-suffix {
  color: var(--accent);
}

.metric-label {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--ink);
}

.metric-note {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: var(--ink-muted);
  line-height: 1.5;
}

/* ============================================================
   第三幕：暗黑画廊级「3D 速度倾角浮卡」代表作品区 (#111214)
   ============================================================ */
.dark-gallery-section {
  position: relative;
  background: #111214;
  color: #f4f1ea;
  padding: clamp(86px, 11vh, 140px) 0;
  overflow: hidden;
}

.gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 28px;
  padding-bottom: 36px;
  border-bottom: 1px solid rgba(244, 241, 234, 0.14);
}

.gallery-kicker {
  color: #e86b4f;
  font-weight: 600;
}

.gallery-muted {
  color: rgba(244, 241, 234, 0.5);
}

.gallery-title {
  margin: 10px 0 0;
  font-family: var(--font-serif);
  font-size: clamp(36px, 5.2vw, 68px);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.025em;
  color: #faf7f0;
}

.gallery-note {
  margin: 0;
  max-width: 390px;
  font-size: 14.5px;
  line-height: 1.72;
  color: rgba(244, 241, 234, 0.65);
}

.gallery-master-banner {
  margin-top: 26px;
  padding: 16px 20px;
  border-radius: 16px;
  border: 1px solid rgba(217, 160, 62, 0.34);
  background: linear-gradient(120deg, rgba(184, 74, 57, 0.16) 0%, rgba(217, 160, 62, 0.10) 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.gallery-master-copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1 1 420px;
}

.gallery-master-kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #E5A93C;
}

.gallery-master-text {
  font-size: 14px;
  line-height: 1.6;
  color: rgba(249, 247, 242, 0.86);
}

.gallery-master-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  background: linear-gradient(135deg, #D9624F 0%, #D9A03E 100%);
  color: #171614;
  font-size: 13.5px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: transform 0.2s ease, filter 0.2s ease;
}

.gallery-master-cta:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
}

.gallery-filter-bar {
  margin-top: 26px;
  margin-bottom: 8px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.gallery-filter-pill {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1px solid rgba(244, 241, 234, 0.16);
  background: rgba(244, 241, 234, 0.04);
  color: rgba(244, 241, 234, 0.76);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.22s ease, border-color 0.22s ease, color 0.22s ease, transform 0.22s ease;
}

.gallery-filter-pill:hover {
  border-color: rgba(232, 107, 79, 0.55);
  color: #ffffff;
  transform: translateY(-1px);
}

.gallery-filter-pill.is-active {
  background: #c84b31;
  border-color: #c84b31;
  color: #ffffff;
  box-shadow: 0 10px 24px rgba(200, 75, 49, 0.34);
}

.filter-code {
  font-family: var(--font-mono);
  font-size: 11px;
  opacity: 0.78;
}

.filter-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background: rgba(244, 241, 234, 0.12);
  font-family: var(--font-mono);
  font-size: 10.5px;
  line-height: 1;
}

.gallery-filter-pill.is-active .filter-count {
  background: rgba(255, 255, 255, 0.24);
  color: #ffffff;
}

.gallery-catalog {
  margin-top: 10px;
}

.gallery-row {
  position: relative;
  border-bottom: 1px solid rgba(244, 241, 234, 0.12);
  overflow: hidden;
  transition: border-color 0.3s ease;
}

.gallery-shimmer {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(224, 93, 66, 0.18) 0%,
    rgba(224, 93, 66, 0.06) 45%,
    transparent 100%
  );
  transform: translate3d(-102%, 0, 0);
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.gallery-row:hover .gallery-shimmer,
.gallery-row.is-hovered .gallery-shimmer {
  transform: translate3d(0, 0, 0);
}

.gallery-row:hover,
.gallery-row.is-hovered {
  border-bottom-color: rgba(232, 107, 79, 0.55);
}

.gallery-link-wrap {
  position: relative;
  z-index: 1;
  width: 100%;
  display: grid;
  grid-template-columns: 162px minmax(0, 1.8fr) minmax(0, 1fr) 152px;
  gap: 24px;
  align-items: center;
  padding: clamp(28px, 3.6vh, 42px) 12px;
  text-decoration: none;
  color: inherit;
  background: transparent;
  border: none;
  text-align: left;
  cursor: pointer;
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-row:hover .gallery-link-wrap,
.gallery-row.is-hovered .gallery-link-wrap {
  transform: translate3d(10px, 0, 0);
}

.gallery-index-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.gallery-idx-num {
  font-family: var(--font-serif);
  font-size: 36px;
  font-style: italic;
  line-height: 1;
  color: rgba(244, 241, 234, 0.42);
  transition: color 0.25s ease;
}

.gallery-row:hover .gallery-idx-num,
.gallery-row.is-hovered .gallery-idx-num {
  color: #e86b4f;
}

.gallery-pillar-badge {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
  padding: 3.5px 9px;
  border-radius: 999px;
  background: rgba(244, 241, 234, 0.10);
  border: 1px solid rgba(244, 241, 234, 0.22);
  color: #faf7f0;
  white-space: nowrap;
}

.gallery-row:hover .gallery-pillar-badge,
.gallery-row.is-hovered .gallery-pillar-badge {
  border-color: rgba(232, 107, 79, 0.65);
  background: rgba(232, 107, 79, 0.20);
  color: #ffffff;
}

.gallery-status-pill {
  display: inline-block;
  width: fit-content;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(244, 241, 234, 0.08);
  color: rgba(244, 241, 234, 0.7);
}

.gallery-private-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  width: fit-content;
  font-family: var(--font-mono);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.05em;
  padding: 2.5px 7px;
  border-radius: 999px;
  background: rgba(217, 98, 79, 0.14);
  border: 1px solid rgba(217, 98, 79, 0.36);
  color: #f3a695;
  white-space: nowrap;
}

.mobile-work-meta-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.gallery-work-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(28px, 3.8vw, 56px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: #faf7f0;
  transition: color 0.25s ease;
}

.gallery-row:hover .gallery-work-title,
.gallery-row.is-hovered .gallery-work-title {
  color: #ffffff;
}

.gallery-work-summary {
  margin: 10px 0 0;
  font-size: 14px;
  line-height: 1.65;
  color: rgba(244, 241, 234, 0.62);
  max-width: 560px;
}

.gallery-meta-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.gallery-cat {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  color: #e86b4f;
}

.gallery-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.gallery-tag {
  font-family: var(--font-mono);
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(244, 241, 234, 0.07);
  border: 1px solid rgba(244, 241, 234, 0.14);
  color: rgba(244, 241, 234, 0.76);
}

.gallery-action-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

.gallery-year {
  font-family: var(--font-mono);
  font-size: 12px;
  color: rgba(244, 241, 234, 0.5);
}

.gallery-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: #f4f1ea;
  transition: color 0.25s ease;
}

.gallery-row:hover .gallery-cta {
  color: #ff8c70;
}

.cta-arrow {
  display: inline-block;
  transition: transform 0.24s ease;
}

.gallery-row:hover .cta-arrow {
  transform: translate(3px, -3px);
}

.gallery-link-wrap.has-secondary {
  padding-bottom: clamp(40px, 4.8vh, 52px);
}

.gallery-secondary-group {
  position: absolute;
  right: 12px;
  bottom: 14px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.gallery-secondary-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  border: 1px solid rgba(232, 107, 79, 0.36);
  background: rgba(232, 107, 79, 0.12);
  color: #f3a28e;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.gallery-secondary-link:hover {
  background: rgba(232, 107, 79, 0.26);
  border-color: rgba(255, 140, 112, 0.72);
  color: #ffffff;
  transform: translateY(-1px);
}

/* 移动端暗黑画廊直出卡片 */
.mobile-works-grid {
  display: none;
  margin-top: 28px;
  gap: 20px;
}

.mobile-gallery-card {
  border-radius: 16px;
  overflow: hidden;
  background: #181a1e;
  border: 1px solid rgba(244, 241, 234, 0.12);
}

.mobile-work-preview {
  width: 100%;
  aspect-ratio: 4 / 3;
}

.mobile-work-body {
  padding: 18px;
}

.mobile-work-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.mobile-gallery-title {
  margin: 0 0 8px;
  font-family: var(--font-serif);
  font-size: 22px;
  color: #faf7f0;
}

.mobile-gallery-summary {
  margin: 0 0 14px;
  font-size: 13.5px;
  line-height: 1.65;
  color: rgba(244, 241, 234, 0.68);
}

.mobile-work-foot {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid rgba(244, 241, 234, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.mobile-gallery-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #ff8c70;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
}

.mobile-gallery-secondary {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid rgba(232, 107, 79, 0.36);
  background: rgba(232, 107, 79, 0.12);
  color: #f3a28e;
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 600;
  text-decoration: none;
}

/* 桌面端 400×290 速度驱动 3D 倾角浮卡 + 光泽扫过 + EXPLORE ↗ 光标 */
.hover-preview-card {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  width: 400px;
  height: 290px;
  border-radius: 16px;
  overflow: hidden;
  pointer-events: none;
  z-index: 88;
  opacity: 0;
  box-shadow:
    0 34px 72px rgba(0, 0, 0, 0.56),
    0 0 0 1px rgba(255, 255, 255, 0.16);
  will-change: transform, opacity;
  transition: opacity 0.24s ease;
}

.hover-preview-card.is-enabled {
  display: block;
}

.hover-preview-card.is-visible {
  opacity: 1;
}

.hover-preview-reel {
  width: 100%;
  height: 100%;
  transition: transform 0.46s cubic-bezier(0.76, 0, 0.24, 1);
}

.hover-preview-slide {
  width: 100%;
  height: 100%;
}

.hover-card-sheen {
  position: absolute;
  inset: 0;
  pointer-events: none;
  mix-blend-mode: screen;
}

.hover-preview-cursor {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  width: 92px;
  height: 92px;
  border-radius: 50%;
  background: #d84b32;
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  z-index: 89;
  opacity: 0;
  box-shadow: 0 16px 36px rgba(216, 75, 50, 0.48);
  will-change: transform, opacity;
  transition: opacity 0.2s ease;
}

.hover-preview-cursor.is-enabled {
  display: flex;
}

.hover-preview-cursor.is-visible {
  opacity: 1;
}

/* ============================================================
   第四幕：深度专栏 + 物理游乐场 + 关于与工具栈
   ============================================================ */
.ambient-mid-wrapper {
  position: relative;
  overflow: hidden;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 28px;
  padding-bottom: 30px;
  border-bottom: 1px solid var(--rule);
}

.section-note {
  margin: 0;
  max-width: 390px;
  font-size: 14.5px;
  line-height: 1.72;
  color: var(--ink-secondary);
}

/* 3 篇原创深度短文卡片（强化立体微抬与阅读时长进度条） */
.essays-list {
  margin-top: 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.essay-card {
  border-radius: 16px;
  background: var(--paper-elevated);
  border: 1px solid var(--rule);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.28s ease, box-shadow 0.28s ease;
}

.essay-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
  box-shadow: 0 20px 44px rgba(18, 18, 16, 0.08);
}

.essay-trigger {
  width: 100%;
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr) 118px;
  gap: 24px;
  align-items: center;
  padding: 26px 28px;
  text-align: left;
  background: transparent;
  border: none;
  color: inherit;
  cursor: pointer;
}

.essay-meta-col {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.essay-issue {
  font-family: var(--font-serif);
  font-size: 24px;
  font-style: italic;
  color: var(--accent);
  line-height: 1;
}

.essay-meta-sub {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-muted);
}

.essay-read-meter {
  margin-top: 6px;
  display: block;
  width: 84px;
  height: 3px;
  border-radius: 99px;
  background: var(--rule);
  overflow: hidden;
}

.essay-read-meter i {
  display: block;
  width: 34%;
  height: 100%;
  background: var(--accent);
  border-radius: 99px;
  transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.essay-card:hover .essay-read-meter i {
  width: 100%;
}

.essay-title {
  margin: 0 0 8px;
  font-family: var(--font-serif);
  font-size: clamp(20px, 2.2vw, 28px);
  font-weight: 700;
  line-height: 1.25;
  color: var(--ink);
}

.essay-excerpt {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.72;
  color: var(--ink-secondary);
}

.essay-action-col {
  display: flex;
  justify-content: flex-end;
}

.read-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--accent);
}

/* Anthony Fu 风格自述卡片 */
.antfu-bio-box {
  margin-top: 40px;
  padding: clamp(24px, 3.6vw, 40px);
  border-radius: 18px;
  background: var(--paper-elevated);
  border: 1px solid var(--rule);
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.bio-paragraph {
  margin: 0;
  font-size: clamp(16px, 1.45vw, 19px);
  line-height: 1.9;
  color: var(--ink-secondary);
}

.bio-paragraph strong {
  color: var(--ink);
  font-weight: 700;
}

.bio-paragraph em {
  color: var(--ink);
  font-style: italic;
}

.inline-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 10px 2px 8px;
  margin: 0 3px;
  border-radius: 7px;
  background: var(--badge-bg);
  border: 1px solid var(--badge-border);
  color: var(--ink);
  font-size: 0.88em;
  font-weight: 600;
  line-height: 1.45;
  text-decoration: none;
  vertical-align: baseline;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.inline-badge:hover {
  border-color: var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
  transform: translateY(-1px);
}

.stack-header,
.topics-header {
  margin-top: 50px;
  margin-bottom: 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.stack-grid,
.topics-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.stack-card,
.topic-card {
  padding: 24px;
  border-radius: 16px;
  background: var(--paper-elevated);
  border: 1px solid var(--rule);
}

.stack-title,
.topic-title {
  margin: 10px 0 6px;
  font-family: var(--font-serif);
  font-size: 21px;
  font-weight: 700;
  color: var(--ink);
}

.stack-subtitle,
.topic-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--ink-secondary);
}

.stack-items {
  margin: 18px 0 0;
  padding: 16px 0 0;
  border-top: 1px solid var(--rule);
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stack-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stack-item-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
}

.stack-item-role {
  font-size: 12.5px;
  color: var(--ink-muted);
}

/* ============================================================
   第五幕：弧形过渡深炭黑电影感页脚
   ============================================================ */
.curved-dark-footer {
  position: relative;
  background: #121316;
  color: #f4f1ea;
  margin-top: -1px;
}

.footer-arc-wrap {
  width: 100%;
  height: clamp(56px, 8vw, 118px);
  background: var(--paper);
  overflow: hidden;
  line-height: 0;
}

.footer-arc-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.footer-body {
  padding: clamp(44px, 7vh, 84px) 0 clamp(44px, 6vh, 64px);
}

.footer-kicker {
  color: #e86b4f;
  margin: 0 0 18px;
}

.footer-hero-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 32px;
}

.footer-giant-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(44px, 7vw, 102px);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.03em;
  color: #faf7f0;
}

.footer-giant-title em {
  font-style: italic;
  color: #e86b4f;
}

.footer-divider {
  height: 1px;
  background: rgba(244, 241, 234, 0.14);
  margin: 44px 0 30px;
}

.footer-capsules-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.footer-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 46px;
  padding: 0 20px;
  border-radius: 999px;
  border: 1px solid rgba(244, 241, 234, 0.2);
  background: rgba(244, 241, 234, 0.04);
  color: #f4f1ea;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.24s ease, border-color 0.24s ease, transform 0.24s ease;
}

.footer-pill-btn:hover {
  border-color: #e86b4f;
  background: rgba(232, 107, 79, 0.16);
  transform: translateY(-2px);
}

.footer-pill-btn.is-primary {
  background: #f4f1ea;
  color: #121316;
  border-color: #f4f1ea;
  font-weight: 600;
}

.footer-pill-btn.is-primary:hover {
  background: #e86b4f;
  border-color: #e86b4f;
  color: #ffffff;
}

.pill-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #c44530;
}

.footer-pill-btn.is-primary:hover .pill-dot {
  background: #ffffff;
}

.pill-hint {
  font-family: var(--font-mono);
  font-size: 10.5px;
  opacity: 0.68;
}

.footer-meta-bar {
  margin-top: 46px;
  padding-top: 26px;
  border-top: 1px solid rgba(244, 241, 234, 0.1);
  display: grid;
  grid-template-columns: 1.2fr 0.9fr 1.2fr auto;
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
  letter-spacing: 0.14em;
  color: rgba(244, 241, 234, 0.45);
}

.footer-meta-v {
  font-size: 13.5px;
  color: rgba(244, 241, 234, 0.86);
}

.footer-meta-v.is-clock {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.08em;
}

.signature-svg {
  display: block;
}

.sig-stroke {
  stroke-dasharray: 480;
  stroke-dashoffset: 480;
  transition: stroke-dashoffset 1.9s cubic-bezier(0.22, 1, 0.36, 1);
}

.sig-accent {
  stroke-dasharray: 80;
  stroke-dashoffset: 80;
  transition: stroke-dashoffset 0.7s ease 1.1s;
}

.signature-svg.is-drawn .sig-stroke,
.signature-svg.is-drawn .sig-accent {
  stroke-dashoffset: 0;
}

.footer-meta-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.footer-mini-btn {
  appearance: none;
  border: 1px solid rgba(244, 241, 234, 0.2);
  background: transparent;
  color: rgba(244, 241, 234, 0.82);
  font-family: var(--font-mono);
  font-size: 11.5px;
  padding: 8px 14px;
  border-radius: 999px;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.footer-mini-btn:hover {
  border-color: #e86b4f;
  color: #ffffff;
  background: rgba(232, 107, 79, 0.16);
}

/* ============================================================
   右侧 SVG 弧形深炭黑全屏侧拉抽屉 & 毛玻璃全文阅读抽屉
   ============================================================ */
.side-drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 140;
  background: rgba(10, 10, 12, 0.54);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: flex-end;
}

.side-drawer-shell {
  position: relative;
  width: min(520px, 92vw);
  height: 100%;
  display: flex;
}

.side-drawer-curve {
  position: absolute;
  top: 0;
  left: -86px;
  width: 88px;
  height: 100%;
  pointer-events: none;
}

.side-drawer-panel {
  width: 100%;
  height: 100%;
  background: #121316;
  color: #f4f1ea;
  padding: 28px clamp(24px, 4vw, 44px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow-y: auto;
}

.side-drawer-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(244, 241, 234, 0.14);
  color: rgba(244, 241, 234, 0.56);
}

.side-drawer-close {
  border: 1px solid rgba(244, 241, 234, 0.22);
  background: transparent;
  color: #f4f1ea;
  font-family: var(--font-mono);
  font-size: 11px;
  padding: 6px 12px;
  border-radius: 999px;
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
  gap: 16px;
  padding: 10px 0;
  text-decoration: none;
  color: rgba(244, 241, 234, 0.78);
  border-bottom: 1px solid rgba(244, 241, 234, 0.08);
  transition: color 0.2s ease, transform 0.25s ease;
}

.side-nav-item:hover,
.side-nav-item.is-active {
  color: #ffffff;
  transform: translateX(8px);
}

.side-nav-idx {
  font-family: var(--font-mono);
  font-size: 12px;
  color: #e86b4f;
}

.side-nav-label {
  font-family: var(--font-serif);
  font-size: 36px;
  line-height: 1.1;
}

.side-drawer-pillars {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 4px;
}

.side-pillar-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.side-pillar-kicker {
  color: #e86b4f;
  font-weight: 600;
}

.side-asset-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.side-asset-chip {
  text-decoration: none;
  color: #f4f1ea;
  font-size: 12.5px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(244, 241, 234, 0.08);
  border: 1px solid rgba(244, 241, 234, 0.16);
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.side-asset-chip.is-btn {
  appearance: none;
  font-family: inherit;
  cursor: pointer;
}

.side-asset-chip:hover {
  border-color: #e86b4f;
  background: rgba(232, 107, 79, 0.18);
}

.side-drawer-foot {
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid rgba(244, 241, 234, 0.12);
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.side-util-btn {
  border: 1px solid rgba(244, 241, 234, 0.2);
  background: transparent;
  color: rgba(244, 241, 234, 0.85);
  font-size: 12.5px;
  padding: 7px 12px;
  border-radius: 999px;
  cursor: pointer;
}

/* 毛玻璃阅读抽屉 */
.reader-backdrop {
  position: fixed;
  inset: 0;
  z-index: 160;
  background: rgba(12, 12, 14, 0.52);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: flex-end;
}

.reader-panel {
  width: min(760px, 100vw);
  height: 100%;
  background: var(--paper-elevated);
  color: var(--ink);
  border-left: 1px solid var(--rule);
  display: flex;
  flex-direction: column;
  outline: none;
  box-shadow: -24px 0 64px rgba(0, 0, 0, 0.22);
}

.reader-topbar {
  padding: 18px clamp(20px, 4vw, 40px);
  border-bottom: 1px solid var(--rule);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.reader-close {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--rule-strong);
  background: transparent;
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
  padding: 6px 13px;
  border-radius: 999px;
  cursor: pointer;
}

.close-key {
  font-family: var(--font-mono);
  font-size: 10px;
  padding: 2px 5px;
  border-radius: 4px;
  background: var(--badge-bg);
}

.reader-scroll {
  flex: 1;
  overflow-y: auto;
  padding: clamp(24px, 4vw, 46px);
}

.reader-article {
  max-width: 620px;
  margin: 0 auto;
}

.reader-title {
  margin: 10px 0 12px;
  font-family: var(--font-serif);
  font-size: clamp(26px, 3.4vw, 38px);
  font-weight: 700;
  line-height: 1.2;
}

.reader-subtitle {
  margin: 0;
  font-size: 16px;
  line-height: 1.75;
  color: var(--ink-secondary);
}

.reader-quote {
  margin: 26px 0;
  padding: 16px 20px;
  border-left: 3px solid var(--accent);
  background: var(--accent-soft);
  border-radius: 0 10px 10px 0;
  font-family: var(--font-serif);
  font-size: 19px;
  line-height: 1.65;
  color: var(--ink);
}

.reader-work-visual {
  margin: 24px 0;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--rule);
}

.reader-body {
  font-size: 16px;
  line-height: 1.9;
  color: var(--ink-secondary);
}

.reader-h3 {
  margin: 28px 0 12px;
  font-family: var(--font-serif);
  font-size: 21px;
  color: var(--ink);
}

.reader-body p {
  margin: 0 0 16px;
}

.reader-footer {
  margin-top: 38px;
  padding-top: 24px;
  border-top: 1px solid var(--rule);
}

.reader-nav-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.reader-switch {
  text-align: left;
  padding: 14px;
  border-radius: 12px;
  border: 1px solid var(--rule);
  background: var(--paper);
  color: var(--ink);
  display: flex;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
}

.reader-switch.is-right {
  text-align: right;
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

/* Toast */
.copy-toast {
  position: fixed;
  bottom: 26px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 220;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 11px 20px;
  border-radius: 999px;
  background: #141518;
  color: #f7f4ec;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.34);
  font-size: 13.5px;
  font-weight: 500;
}

.toast-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #e86b4f;
}

/* 抽屉与 Toast 过渡 */
.side-drawer-enter-active,
.side-drawer-leave-active,
.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 0.28s ease;
}

.side-drawer-enter-from,
.side-drawer-leave-to,
.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}

.toast-pop-enter-active,
.toast-pop-leave-active {
  transition: opacity 0.24s ease, transform 0.24s ease;
}

.toast-pop-enter-from,
.toast-pop-leave-to {
  opacity: 0;
  transform: translate(-50%, 14px);
}

/* ============================================================
   响应式断点适配（确保 390px 零横向溢出）
   ============================================================ */
@media (max-width: 1180px) {
  .located-badge {
    display: none;
  }

  .gallery-link-wrap {
    grid-template-columns: 146px minmax(0, 1.55fr) minmax(0, 1fr) 128px;
    gap: 16px;
  }
}

@media (max-width: 980px) {
  .hero-lower-band {
    grid-template-columns: 1fr;
  }

  .capabilities-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .capability-card,
  .capability-card:nth-child(4) {
    grid-column: span 1;
  }

  .capability-card:nth-child(5) {
    grid-column: span 2;
  }

  .stack-grid,
  .topics-grid {
    grid-template-columns: 1fr;
  }

  .metrics-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .manifesto-banner,
  .section-head,
  .gallery-head,
  .footer-hero-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .footer-meta-bar {
    grid-template-columns: 1fr 1fr;
  }

  .essay-trigger {
    grid-template-columns: 1fr;
    gap: 14px;
    padding: 22px;
  }

  .essay-action-col {
    justify-content: flex-start;
  }
}

@media (max-width: 860px) {
  .pill-links {
    display: none;
  }

  .pill-mobile-menu {
    display: inline-flex;
  }

  .theme-label {
    display: none;
  }

  .theme-switch-btn {
    padding: 0 9px;
  }
}

@media (max-width: 767px) {
  .floating-burger-wrap {
    display: none;
  }

  .hero-section {
    min-height: auto;
    padding-top: 78px;
  }

  .hero-sub-col {
    padding: 14px 16px;
    border-radius: 16px;
    background: var(--pill-bg);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid var(--rule);
  }

  .shock-segment.is-emph {
    white-space: normal;
  }

  .issue-bar {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  .hero-giant-headline {
    font-size: clamp(38px, 11.4vw, 56px);
  }

  .hl-outline {
    font-size: clamp(34px, 10vw, 50px);
  }

  .line-mid,
  .line-bottom {
    padding-left: 0;
  }

  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .btn-primary,
  .btn-secondary,
  .btn-ghost,
  .btn-methodology-gold {
    justify-content: center;
  }

  .capabilities-grid {
    grid-template-columns: 1fr;
  }

  .capability-card,
  .capability-card:nth-child(4),
  .capability-card:nth-child(5) {
    grid-column: span 1;
  }

  .gallery-master-banner {
    padding: 14px 16px;
  }

  .gallery-master-cta {
    width: 100%;
    justify-content: center;
  }

  .gallery-filter-bar {
    gap: 8px;
  }

  .gallery-filter-pill {
    height: 34px;
    padding: 0 12px;
    font-size: 12px;
  }

  .desktop-works-catalog {
    display: none;
  }

  .mobile-works-grid {
    display: grid;
    grid-template-columns: 1fr;
  }

  .metrics-grid {
    grid-template-columns: 1fr;
  }

  .footer-meta-bar {
    grid-template-columns: 1fr;
  }

  .footer-meta-actions {
    flex-wrap: wrap;
  }

  .reader-nav-row {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .globe-svg,
  .live-dot {
    animation: none;
  }

  .hero-impact-stage {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .sig-stroke,
  .sig-accent {
    stroke-dashoffset: 0;
    transition: none;
  }
}
</style>
