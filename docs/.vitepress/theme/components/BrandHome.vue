<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import {
  brandMeta,
  nowFocus,
  editorialPillars,
  selectedWorks,
  featuredEssays,
  collaborationTopics,
  type EssayItem,
  type WorkItem,
} from '../../data/brandHome'

const mobileMenuOpen = ref(false)
const activeEssayId = ref<string | null>(null)
const activeWork = ref<WorkItem | null>(null)
const copiedEmail = ref(false)
const activeSection = ref('pillars')
const readerPanelRef = ref<HTMLElement | null>(null)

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

const isDrawerOpen = computed(() => Boolean(activeEssay.value || activeWork.value))

const navLinks = [
  { id: 'pillars', label: '主张' },
  { id: 'works', label: '作品' },
  { id: 'essays', label: '思考' },
  { id: 'connect', label: '连接' },
]

function scrollToSection(id: string) {
  mobileMenuOpen.value = false
  if (typeof window === 'undefined') return
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function scrollToTop() {
  mobileMenuOpen.value = false
  if (typeof window === 'undefined') return
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function openEssay(id: string) {
  activeWork.value = null
  activeEssayId.value = id
}

function openWorkDetail(work: WorkItem) {
  activeEssayId.value = null
  activeWork.value = work
}

function closeDrawer() {
  activeEssayId.value = null
  activeWork.value = null
}

async function copyEmail() {
  if (typeof navigator === 'undefined') return
  try {
    await navigator.clipboard.writeText(brandMeta.email)
    copiedEmail.value = true
    window.setTimeout(() => {
      copiedEmail.value = false
    }, 2200)
  } catch {
    window.location.href = `mailto:${brandMeta.email}`
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    if (isDrawerOpen.value) {
      closeDrawer()
    } else if (mobileMenuOpen.value) {
      mobileMenuOpen.value = false
    }
  }
}

function handleScroll() {
  if (typeof window === 'undefined') return
  const offsets = navLinks
    .map((item) => {
      const el = document.getElementById(item.id)
      return el ? { id: item.id, top: el.getBoundingClientRect().top } : null
    })
    .filter((item): item is { id: string; top: number } => item !== null)

  const current = offsets.filter((item) => item.top <= 180).pop()
  if (current) {
    activeSection.value = current.id
  }
}

watch(isDrawerOpen, (open) => {
  if (typeof document === 'undefined') return
  document.documentElement.style.overflow = open ? 'hidden' : ''
  if (open) {
    window.setTimeout(() => {
      readerPanelRef.value?.focus()
    }, 30)
  }
})

onMounted(() => {
  // 异步按需注入杂志衬线字体（不阻塞首屏；若网络受限自动平滑回退本地衬线体）
  const fontId = 'junday-editorial-fonts'
  if (typeof document !== 'undefined' && !document.getElementById(fontId)) {
    const link = document.createElement('link')
    link.id = fontId
    link.rel = 'stylesheet'
    link.href =
      'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..600&family=Noto+Serif+SC:wght@500;600;700&display=swap'
    document.head.appendChild(link)
  }

  document.addEventListener('keydown', handleKeydown, true)
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.documentElement.style.overflow = ''
    document.removeEventListener('keydown', handleKeydown, true)
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', handleScroll)
  }
})
</script>

<template>
  <div class="editorial-root">
    <!-- 1. 极简杂志顶栏（Masthead） -->
    <header class="masthead">
      <div class="masthead-inner">
        <a href="#top" class="brand-wordmark" @click.prevent="scrollToTop">
          <span class="wordmark-serif">{{ brandMeta.brandName }}</span>
          <span class="wordmark-divider" aria-hidden="true">/</span>
          <span class="wordmark-sub">JOURNAL</span>
        </a>

        <nav class="masthead-nav" aria-label="主导航">
          <a
            v-for="item in navLinks"
            :key="item.id"
            :href="`#${item.id}`"
            class="nav-link"
            :class="{ 'is-active': activeSection === item.id }"
            @click.prevent="scrollToSection(item.id)"
          >
            {{ item.label }}
          </a>
          <a href="/guide/" class="nav-guide-link">
            <span>AI 商业指南</span>
            <span class="arrow-ne" aria-hidden="true">↗</span>
          </a>
        </nav>

        <div class="masthead-mobile-actions">
          <a href="/guide/" class="mobile-guide-chip">
            AI 商业指南 <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            class="menu-toggle"
            :aria-expanded="mobileMenuOpen"
            aria-label="切换导航菜单"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <span class="menu-line" :class="{ open: mobileMenuOpen }"></span>
            <span class="menu-line" :class="{ open: mobileMenuOpen }"></span>
          </button>
        </div>
      </div>

      <!-- 移动端下拉导航 -->
      <div v-if="mobileMenuOpen" class="mobile-drawer">
        <nav class="mobile-nav" aria-label="移动端导航">
          <a
            v-for="(item, idx) in navLinks"
            :key="item.id"
            :href="`#${item.id}`"
            class="mobile-nav-link"
            @click.prevent="scrollToSection(item.id)"
          >
            <span class="mono-idx">0{{ idx + 1 }}</span>
            <span>{{ item.label }}</span>
          </a>
          <a href="/guide/" class="mobile-nav-link is-accent">
            <span class="mono-idx">↗</span>
            <span>进入《AI 商业指南》文档站</span>
          </a>
        </nav>
      </div>
    </header>

    <main id="top" class="editorial-main">
      <!-- 2. 首屏 Hero（杂志封面） -->
      <section class="hero-section">
        <div class="container">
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

              <p class="hero-lead">
                我是 <strong>Junday</strong>。长期实践于
                <strong>AI 工程落地、内容营销体系与品牌增长模型</strong>
                的交叉地带——不追逐转瞬即逝的流量噪音，专注把前沿技术与底层商业逻辑，打磨成可复制的增长系统。
              </p>

              <div class="hero-actions">
                <a
                  href="#pillars"
                  class="btn-primary"
                  @click.prevent="scrollToSection('pillars')"
                >
                  <span>阅读我的主张</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a href="/guide/" class="btn-secondary">
                  <span>进入 AI 商业指南</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>

              <div class="hero-footnote">
                <span class="footnote-item">
                  <span class="footnote-k">FOCUS</span>
                  <span class="footnote-v">内容营销 · Applied AI · 品牌复利</span>
                </span>
                <span class="footnote-sep" aria-hidden="true">/</span>
                <span class="footnote-item">
                  <span class="footnote-k">PUBLICATIONS</span>
                  <span class="footnote-v">AI 商业指南 & 商业方法论专题</span>
                </span>
              </div>
            </div>

            <!-- 右侧：当期焦点 / 当前专注（NOW）信息卡 -->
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
      </section>

      <!-- 3. 核心主张（01 / 02 / 03 杂志三栏社论） -->
      <section id="pillars" class="editorial-section">
        <div class="container">
          <div class="section-head">
            <div>
              <p class="mono-label accent-label">SECTION 01 · EDITORIAL MANIFESTO</p>
              <h2 class="section-title">核心主张</h2>
            </div>
            <p class="section-note">
              技术周期每十八个月刷新一次，但信任积累、效率杠杆与盈利模型的底层规律始终不变。
            </p>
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

      <!-- 4. 代表作品与公开资产（Selected Works — 编目式杂志索引） -->
      <section id="works" class="editorial-section section-tinted">
        <div class="container">
          <div class="section-head">
            <div>
              <p class="mono-label accent-label">SECTION 02 · SELECTED WORKS & PUBLIC ASSETS</p>
              <h2 class="section-title">代表作品与公开资产</h2>
            </div>
            <p class="section-note">
              所有公开方法论、知识库与交互工具持续沉淀在 junday.net，欢迎直接查阅与复用。
            </p>
          </div>

          <div class="catalog-list">
            <div v-for="work in selectedWorks" :key="work.index" class="catalog-row">
              <!-- 有直达链接的作品：整行可点或右侧直达 -->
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
                    <span class="mono-cat">{{ work.category }}</span>
                    <h3 class="catalog-title">{{ work.title }}</h3>
                  </div>

                  <div class="catalog-body-col">
                    <p class="catalog-summary">{{ work.summary }}</p>
                    <div class="tag-row">
                      <span v-for="tag in work.tags" :key="tag" class="subtle-tag">
                        {{ tag }}
                      </span>
                    </div>
                  </div>

                  <div class="catalog-cta-col">
                    <span class="catalog-cta">
                      {{ work.ctaText }}
                      <span class="cta-arrow" aria-hidden="true">→</span>
                    </span>
                  </div>
                </a>
              </template>

              <!-- 站内方法论/实验项：点击打开优雅详情抽屉 -->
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
                    <span class="mono-cat">{{ work.category }}</span>
                    <h3 class="catalog-title">{{ work.title }}</h3>
                  </div>

                  <div class="catalog-body-col">
                    <p class="catalog-summary">{{ work.summary }}</p>
                    <div class="tag-row">
                      <span v-for="tag in work.tags" :key="tag" class="subtle-tag">
                        {{ tag }}
                      </span>
                    </div>
                  </div>

                  <div class="catalog-cta-col">
                    <span class="catalog-cta">
                      {{ work.ctaText }}
                      <span class="cta-arrow" aria-hidden="true">→</span>
                    </span>
                  </div>
                </button>
              </template>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. 精选思考（Essays & Notes — 杂志目录 + 页内阅读视图） -->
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

      <!-- 6. 关于 Junday 与连接（About & Connect） -->
      <section id="connect" class="editorial-section section-connect">
        <div class="container">
          <div class="section-head">
            <div>
              <p class="mono-label accent-label">SECTION 04 · ABOUT & CONNECT</p>
              <h2 class="section-title">关于 Junday 与连接</h2>
            </div>
            <p class="section-note">
              保持克制，专注长期有价值的事。欢迎与同频的创业者、内容操盘手和 AI 实践者建立深度连接。
            </p>
          </div>

          <div class="connect-grid">
            <div class="connect-left">
              <p class="about-statement">
                我不相信一蹴而就的流量捷径，也不把 AI 视为炫技的玩具。我相信真正穿越周期的竞争力，来自于<strong>对商业本质的诚实计算</strong>、<strong>把前沿技术揉进工作流的耐心</strong>，以及<strong>持续输出高浓度内容的长期主义</strong>。
              </p>

              <div class="topics-grid">
                <div
                  v-for="topic in collaborationTopics"
                  :key="topic.code"
                  class="topic-card"
                >
                  <span class="mono-label accent-label">{{ topic.code }}</span>
                  <h3 class="topic-title">{{ topic.title }}</h3>
                  <p class="topic-desc">{{ topic.description }}</p>
                </div>
              </div>
            </div>

            <aside class="connect-card">
              <div class="connect-card-head">
                <span class="mono-label">DIRECT CHANNELS</span>
                <span class="mono-label muted">{{ brandMeta.domain }}</span>
              </div>

              <div class="channel-list">
                <div class="channel-row">
                  <span class="mono-label muted">EMAIL</span>
                  <div class="channel-value-row">
                    <a :href="`mailto:${brandMeta.email}`" class="channel-link">
                      {{ brandMeta.email }}
                    </a>
                    <button type="button" class="copy-btn" @click="copyEmail">
                      {{ copiedEmail ? '已复制' : '复制' }}
                    </button>
                  </div>
                </div>

                <div class="channel-row">
                  <span class="mono-label muted">GITHUB</span>
                  <a
                    :href="brandMeta.githubUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="channel-link"
                  >
                    {{ brandMeta.githubHandle }}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>

                <div class="channel-row">
                  <span class="mono-label muted">KNOWLEDGE BASE</span>
                  <a href="/guide/" class="channel-link">
                    《AI 商业指南》文档站
                    <span aria-hidden="true">→</span>
                  </a>
                </div>

                <div v-if="brandMeta.showWechatQr" class="channel-row qr-row">
                  <span class="mono-label muted">WECHAT</span>
                  <div class="qr-box">
                    <img :src="brandMeta.wechatQrSrc" alt="Junday 微信二维码" />
                    <span v-if="brandMeta.wechatId" class="mono-label">
                      {{ brandMeta.wechatId }}
                    </span>
                  </div>
                </div>
              </div>

              <p class="connect-note">
                来信请简述你的业务背景与想探讨的具体问题，每一封认真的交流我都会亲自回复。
              </p>
            </aside>
          </div>
        </div>
      </section>
    </main>

    <!-- 杂志底栏（Colophon） -->
    <footer class="colophon">
      <div class="container colophon-inner">
        <span class="colophon-copy">{{ brandMeta.copyright }}</span>
        <span class="mono-label muted colophon-mid">
          CONTENT MARKETING · APPLIED AI · BRAND
        </span>
        <button type="button" class="back-top-btn" @click="scrollToTop">
          返回顶部 <span aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>

    <!-- 页内阅读抽屉（文章全文 & 作品方法论说明） -->
    <Transition name="drawer-fade">
      <div
        v-if="isDrawerOpen"
        class="reader-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="activeEssay ? activeEssay.title : activeWork?.title"
        @click.self="closeDrawer"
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
              @click="closeDrawer"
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
                    @click="closeDrawer(); scrollToSection('connect')"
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
  </div>
</template>

<style scoped>
/* ============================================================
   色彩与字体设计令牌（独立商业杂志 / 品牌编辑风）
   ============================================================ */
.editorial-root {
  --paper: #f9f7f2;
  --paper-soft: #f2efe9;
  --paper-elevated: #fdfbf7;
  --ink: #171614;
  --ink-secondary: #5c5852;
  --ink-muted: #7d776e;
  --accent: #b84a39;
  --accent-deep: #96392b;
  --accent-soft: rgba(184, 74, 57, 0.08);
  --rule: rgba(23, 22, 20, 0.12);
  --rule-strong: rgba(23, 22, 20, 0.24);

  --font-display: 'Instrument Serif', 'Newsreader', 'Noto Serif SC', Georgia, serif;
  --font-serif: 'Newsreader', 'Noto Serif SC', 'Songti SC', 'STSong',
    'Noto Serif CJK SC', Georgia, serif;
  --font-sans: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB',
    'Noto Sans SC', 'Helvetica Neue', sans-serif;
  --font-mono: 'SF Mono', 'JetBrains Mono', ui-monospace, Menlo, Monaco, Consolas, monospace;

  min-height: 100vh;
  background-color: var(--paper);
  color: var(--ink);
  font-family: var(--font-sans);
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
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
   1. 极简杂志顶栏（Masthead）
   ============================================================ */
.masthead {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(249, 247, 242, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--rule);
}

.masthead-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 32px;
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand-wordmark {
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  text-decoration: none;
  color: var(--ink);
}

.wordmark-serif {
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 400;
  letter-spacing: -0.01em;
  line-height: 1;
}

.wordmark-divider {
  color: var(--rule-strong);
  font-weight: 300;
}

.wordmark-sub {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.18em;
  color: var(--ink-muted);
}

.masthead-nav {
  display: flex;
  align-items: center;
  gap: 30px;
}

.nav-link {
  position: relative;
  text-decoration: none;
  color: var(--ink-secondary);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.04em;
  padding: 4px 0;
  transition: color 0.2s ease;
}

.nav-link:hover,
.nav-link.is-active {
  color: var(--ink);
}

.nav-link.is-active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 1.5px;
  background: var(--accent);
}

.nav-guide-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border: 1px solid var(--rule-strong);
  border-radius: 2px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.nav-guide-link:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft);
}

.arrow-ne {
  font-size: 12px;
  transition: transform 0.2s ease;
}

.nav-guide-link:hover .arrow-ne {
  transform: translate(2px, -2px);
}

.masthead-mobile-actions {
  display: none;
  align-items: center;
  gap: 12px;
}

.mobile-guide-chip {
  text-decoration: none;
  font-size: 12px;
  font-weight: 500;
  color: var(--accent);
  border: 1px solid rgba(184, 74, 57, 0.35);
  padding: 5px 10px;
  border-radius: 2px;
}

.menu-toggle {
  width: 36px;
  height: 36px;
  background: transparent;
  border: 1px solid var(--rule);
  border-radius: 2px;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
  padding: 0;
}

.menu-line {
  width: 16px;
  height: 1.5px;
  background: var(--ink);
  transition: transform 0.2s ease;
}

.menu-line.open:first-child {
  transform: translateY(3.25px) rotate(45deg);
}

.menu-line.open:last-child {
  transform: translateY(-3.25px) rotate(-45deg);
}

.mobile-drawer {
  border-top: 1px solid var(--rule);
  background: var(--paper-elevated);
  padding: 12px 20px 20px;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 4px;
  border-bottom: 1px solid var(--rule);
  text-decoration: none;
  color: var(--ink);
  font-size: 15px;
  font-weight: 500;
}

.mobile-nav-link:last-child {
  border-bottom: none;
}

.mobile-nav-link.is-accent {
  color: var(--accent);
}

.mono-idx {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-muted);
  width: 22px;
}

/* ============================================================
   2. 首屏 Hero（杂志封面）
   ============================================================ */
.hero-section {
  padding: 36px 0 92px;
  border-bottom: 1px solid var(--rule);
}

.issue-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 14px;
  margin-bottom: 52px;
  border-bottom: 1px solid var(--rule);
  color: var(--ink-muted);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.58fr) minmax(300px, 0.92fr);
  gap: 56px;
  align-items: start;
}

.hero-headline {
  margin: 0 0 28px;
  font-family: var(--font-serif);
  font-size: clamp(2.15rem, 3.45vw, 3.3rem);
  font-weight: 600;
  line-height: 1.24;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.headline-accent {
  font-style: normal;
  color: var(--accent);
  position: relative;
}

.hero-lead {
  margin: 0 0 38px;
  max-width: 620px;
  font-size: 17px;
  line-height: 1.9;
  color: var(--ink-secondary);
}

.hero-lead strong {
  color: var(--ink);
  font-weight: 600;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-bottom: 44px;
}

.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 24px;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.03em;
  text-decoration: none;
  border-radius: 2px;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.btn-primary {
  background: var(--ink);
  color: var(--paper-elevated);
  border: 1px solid var(--ink);
}

.btn-primary:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--paper-elevated);
}

.btn-secondary {
  background: transparent;
  color: var(--ink);
  border: 1px solid var(--rule-strong);
}

.btn-secondary:hover {
  border-color: var(--ink);
  background: var(--paper-soft);
}

.hero-footnote {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 18px;
  padding-top: 22px;
  border-top: 1px solid var(--rule);
  font-size: 13px;
}

.footnote-item {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
}

.footnote-k {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--ink-muted);
}

.footnote-v {
  color: var(--ink-secondary);
}

.footnote-sep {
  color: var(--rule-strong);
}

/* 当期焦点（NOW）杂志卡片 */
.now-card {
  background: var(--paper-soft);
  border: 1px solid var(--rule);
  border-top: 2px solid var(--ink);
  padding: 26px 26px 24px;
}

.now-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 14px;
  margin-bottom: 16px;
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

.now-summary {
  margin: 0 0 20px;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--ink-secondary);
}

.now-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.now-item {
  padding: 14px 0;
  border-top: 1px solid var(--rule);
}

.now-item:last-child {
  padding-bottom: 0;
}

.now-item-top {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 4px;
}

.mono-code {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent);
  font-weight: 600;
}

.now-item-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 18px;
  font-weight: 600;
  color: var(--ink);
}

.now-item-detail {
  margin: 0;
  padding-left: 24px;
  font-size: 13px;
  line-height: 1.65;
  color: var(--ink-secondary);
}

/* ============================================================
   通用杂志区块头部
   ============================================================ */
.editorial-section {
  padding: 96px 0;
  border-bottom: 1px solid var(--rule);
  scroll-margin-top: 68px;
}

.section-tinted {
  background: var(--paper-soft);
}

.section-connect {
  background: var(--paper-elevated);
}

.section-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 420px);
  gap: 24px 48px;
  align-items: end;
  padding-bottom: 32px;
  margin-bottom: 48px;
  border-bottom: 1px solid var(--rule);
}

.section-title {
  margin: 10px 0 0;
  font-family: var(--font-serif);
  font-size: clamp(1.9rem, 3vw, 2.65rem);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.section-note {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--ink-secondary);
}

/* ============================================================
   3. 核心主张（01 / 02 / 03 三栏社论）
   ============================================================ */
.pillars-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.pillar-column {
  padding: 8px 34px 12px;
  border-right: 1px solid var(--rule);
  display: flex;
  flex-direction: column;
}

.pillar-column:first-child {
  padding-left: 0;
}

.pillar-column:last-child {
  padding-right: 0;
  border-right: none;
}

.pillar-top {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 22px;
}

.pillar-num {
  font-family: var(--font-serif);
  font-size: 46px;
  line-height: 1;
  color: var(--accent);
  font-weight: 400;
}

.pillar-title {
  margin: 0 0 8px;
  font-family: var(--font-serif);
  font-size: 25px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ink);
}

.pillar-thesis {
  margin: 0 0 14px;
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
}

.pillar-desc {
  margin: 0 0 24px;
  font-size: 15px;
  line-height: 1.85;
  color: var(--ink-secondary);
  flex: 1;
}

.keyword-list {
  list-style: none;
  margin: 0;
  padding: 16px 0 0;
  border-top: 1px solid var(--rule);
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.keyword-chip {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-muted);
  padding: 3px 9px;
  background: var(--paper-soft);
  border: 1px solid var(--rule);
}

/* ============================================================
   4. 代表作品与公开资产（编目式杂志索引）
   ============================================================ */
.catalog-list {
  border-top: 1px solid var(--rule-strong);
}

.catalog-row {
  border-bottom: 1px solid var(--rule);
}

.catalog-link-wrap {
  width: 100%;
  display: grid;
  grid-template-columns: 96px minmax(200px, 1.05fr) minmax(0, 1.55fr) 128px;
  gap: 24px;
  align-items: start;
  padding: 28px 16px;
  text-decoration: none;
  color: inherit;
  background: transparent;
  border: none;
  text-align: left;
  font: inherit;
  cursor: pointer;
  transition: background-color 0.2s ease, padding-left 0.2s ease;
}

.catalog-link-wrap:hover {
  background: var(--paper-elevated);
}

.catalog-index {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.serif-index {
  font-family: var(--font-serif);
  font-size: 32px;
  line-height: 1;
  color: var(--ink);
}

.mono-status {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  color: var(--accent);
}

.catalog-title-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mono-cat {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--ink-muted);
}

.catalog-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.35;
  color: var(--ink);
  transition: color 0.2s ease;
}

.catalog-link-wrap:hover .catalog-title {
  color: var(--accent);
}

.catalog-summary {
  margin: 0 0 12px;
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--ink-secondary);
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.subtle-tag {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-muted);
  border: 1px solid var(--rule);
  padding: 2px 8px;
  background: var(--paper);
}

.catalog-cta-col {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-top: 6px;
}

.catalog-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--ink);
  white-space: nowrap;
}

.cta-arrow {
  display: inline-block;
  transition: transform 0.2s ease, color 0.2s ease;
}

.catalog-link-wrap:hover .catalog-cta,
.essay-trigger:hover .read-link {
  color: var(--accent);
}

.catalog-link-wrap:hover .cta-arrow,
.essay-trigger:hover .cta-arrow {
  transform: translateX(4px);
}

/* ============================================================
   5. 精选思考（Essays & Notes）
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
  grid-template-columns: 200px minmax(0, 1fr) 116px;
  gap: 28px;
  align-items: start;
  padding: 34px 16px;
  background: transparent;
  border: none;
  text-align: left;
  font: inherit;
  color: inherit;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.essay-trigger:hover {
  background: var(--paper-soft);
}

.essay-meta-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 4px;
}

.essay-issue {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--accent);
}

.essay-meta-sub {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-muted);
  margin-top: 2px;
}

.essay-title {
  margin: 0 0 10px;
  font-family: var(--font-serif);
  font-size: 25px;
  font-weight: 600;
  line-height: 1.38;
  color: var(--ink);
  transition: color 0.2s ease;
}

.essay-trigger:hover .essay-title {
  color: var(--accent);
}

.essay-excerpt {
  margin: 0;
  font-size: 15px;
  line-height: 1.8;
  color: var(--ink-secondary);
  max-width: 680px;
}

.essay-action-col {
  display: flex;
  justify-content: flex-end;
  padding-top: 8px;
}

.read-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--ink);
  white-space: nowrap;
}

/* ============================================================
   6. 关于 Junday 与连接（About & Connect）
   ============================================================ */
.connect-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(300px, 0.85fr);
  gap: 48px;
  align-items: start;
}

.about-statement {
  margin: 0 0 34px;
  font-family: var(--font-serif);
  font-size: 21px;
  line-height: 1.75;
  color: var(--ink);
}

.about-statement strong {
  color: var(--accent);
  font-weight: 600;
}

.topics-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.topic-card {
  padding: 20px;
  background: var(--paper);
  border: 1px solid var(--rule);
}

.topic-title {
  margin: 10px 0 8px;
  font-family: var(--font-serif);
  font-size: 18px;
  font-weight: 600;
  color: var(--ink);
}

.topic-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--ink-secondary);
}

.connect-card {
  background: var(--paper);
  border: 1px solid var(--rule);
  border-top: 2px solid var(--accent);
  padding: 28px;
}

.connect-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 14px;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--rule);
}

.channel-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-bottom: 22px;
}

.channel-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--rule);
}

.channel-value-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.channel-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  font-weight: 500;
  color: var(--ink);
  text-decoration: none;
  transition: color 0.2s ease;
}

.channel-link:hover {
  color: var(--accent);
}

.copy-btn {
  padding: 4px 10px;
  font-size: 12px;
  background: var(--paper-soft);
  color: var(--ink-secondary);
  border: 1px solid var(--rule);
  border-radius: 2px;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.copy-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.qr-box {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.qr-box img {
  width: 140px;
  height: 140px;
  object-fit: cover;
  border: 1px solid var(--rule);
}

.connect-note {
  margin: 0;
  font-size: 13px;
  line-height: 1.7;
  color: var(--ink-muted);
}

/* ============================================================
   底栏（Colophon）
   ============================================================ */
.colophon {
  background: var(--paper);
  padding: 28px 0;
}

.colophon-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.colophon-copy {
  font-size: 13px;
  color: var(--ink-secondary);
}

.back-top-btn {
  background: transparent;
  border: none;
  padding: 4px 0;
  font-size: 13px;
  color: var(--ink);
  cursor: pointer;
  transition: color 0.2s ease;
}

.back-top-btn:hover {
  color: var(--accent);
}

/* ============================================================
   页内阅读抽屉（Slide-over Drawer）
   ============================================================ */
.reader-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(23, 22, 20, 0.46);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  display: flex;
  justify-content: flex-end;
}

.reader-panel {
  width: min(740px, 100%);
  height: 100%;
  background: var(--paper-elevated);
  border-left: 1px solid var(--rule);
  display: flex;
  flex-direction: column;
  box-shadow: -20px 0 56px rgba(23, 22, 20, 0.14);
  outline: none;
}

.reader-topbar {
  flex-shrink: 0;
  height: 62px;
  padding: 0 32px;
  border-bottom: 1px solid var(--rule);
  background: var(--paper);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.reader-close {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: transparent;
  border: 1px solid var(--rule-strong);
  border-radius: 2px;
  font-size: 13px;
  color: var(--ink);
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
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
  padding: 44px 48px 64px;
}

.reader-article {
  max-width: 600px;
  margin: 0 auto;
}

.reader-header {
  padding-bottom: 26px;
  margin-bottom: 28px;
  border-bottom: 1px solid var(--rule);
}

.reader-title {
  margin: 14px 0 14px;
  font-family: var(--font-serif);
  font-size: clamp(1.65rem, 3vw, 2.2rem);
  font-weight: 600;
  line-height: 1.32;
  color: var(--ink);
}

.reader-subtitle {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.75;
  color: var(--ink-secondary);
}

.reader-quote {
  margin: 0 0 32px;
  padding: 16px 22px;
  border-left: 2.5px solid var(--accent);
  background: var(--paper-soft);
  font-family: var(--font-serif);
  font-size: 18px;
  line-height: 1.65;
  color: var(--ink);
}

.reader-body p {
  margin: 0 0 20px;
  font-size: 16px;
  line-height: 1.95;
  color: var(--ink-secondary);
}

.reader-section {
  margin-bottom: 28px;
}

.reader-h3 {
  margin: 28px 0 14px;
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--ink);
}

.reader-footer {
  margin-top: 44px;
  padding-top: 28px;
  border-top: 1px solid var(--rule);
}

.reader-nav-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.reader-switch {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px;
  background: var(--paper);
  border: 1px solid var(--rule);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.reader-switch.is-right {
  text-align: right;
  align-items: flex-end;
}

.reader-switch:hover {
  border-color: var(--accent);
}

.switch-title {
  font-family: var(--font-serif);
  font-size: 14.5px;
  line-height: 1.45;
  color: var(--ink);
}

.work-drawer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* 抽屉动画 */
.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 0.22s ease;
}
.drawer-fade-enter-active .reader-panel,
.drawer-fade-leave-active .reader-panel {
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}
.drawer-fade-enter-from .reader-panel,
.drawer-fade-leave-to .reader-panel {
  transform: translateX(32px);
}

/* ============================================================
   响应式适配（平板 / 390px 移动端）
   ============================================================ */
@media (max-width: 1024px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .section-head {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .pillars-grid {
    grid-template-columns: 1fr;
  }

  .pillar-column {
    padding: 28px 0;
    border-right: none;
    border-bottom: 1px solid var(--rule);
  }

  .pillar-column:first-child {
    padding-top: 0;
  }

  .pillar-column:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  .catalog-link-wrap {
    grid-template-columns: 64px minmax(0, 1fr);
    gap: 12px 20px;
  }

  .catalog-body-col,
  .catalog-cta-col {
    grid-column: 2 / -1;
    justify-content: flex-start;
  }

  .essay-trigger {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .essay-action-col {
    justify-content: flex-start;
    padding-top: 4px;
  }

  .connect-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .topics-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .container,
  .masthead-inner {
    padding-left: 20px;
    padding-right: 20px;
  }

  .masthead-inner {
    height: 60px;
  }

  .wordmark-divider,
  .wordmark-sub,
  .masthead-nav,
  .desktop-br,
  .issue-edition,
  .colophon-mid {
    display: none;
  }

  .masthead-mobile-actions {
    display: flex;
  }

  .hero-section {
    padding: 24px 0 64px;
  }

  .issue-bar {
    margin-bottom: 32px;
  }

  .hero-headline {
    font-size: 1.85rem;
    line-height: 1.32;
    margin-bottom: 20px;
  }

  .hero-lead {
    font-size: 15.5px;
    line-height: 1.8;
    margin-bottom: 28px;
  }

  .hero-actions {
    flex-direction: column;
    align-items: stretch;
    margin-bottom: 32px;
  }

  .btn-primary,
  .btn-secondary {
    justify-content: center;
  }

  .now-card {
    padding: 22px 20px;
  }

  .editorial-section {
    padding: 64px 0;
  }

  .section-head {
    margin-bottom: 32px;
    padding-bottom: 22px;
  }

  .catalog-link-wrap {
    grid-template-columns: 1fr;
    padding: 24px 4px;
    gap: 12px;
  }

  .catalog-index {
    flex-direction: row;
    align-items: baseline;
    gap: 12px;
  }

  .catalog-body-col,
  .catalog-cta-col {
    grid-column: 1 / -1;
  }

  .essay-trigger {
    padding: 24px 4px;
  }

  .essay-title {
    font-size: 21px;
  }

  .about-statement {
    font-size: 18px;
  }

  .connect-card {
    padding: 22px 20px;
  }

  .reader-topbar {
    padding: 0 20px;
  }

  .reader-scroll {
    padding: 28px 20px 48px;
  }

  .reader-nav-row {
    grid-template-columns: 1fr;
  }

  .reader-switch.is-right {
    text-align: left;
    align-items: flex-start;
  }
}
</style>
