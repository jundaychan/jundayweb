/**
 * Cloudflare Pages Functions 全局边缘安全中间件
 * 1. 全站防爬虫：下发 X-Robots-Tag 响应头，并主动拦截已知搜索/AI 爬虫 UA（放行 /robots.txt）
 * 2. 边缘真鉴权：对战略研究（/strategy*、/min-profit-model*）、选品与爆品（/product-selection*、/selection*）、消费者研究（/consumer*）、内容科学（/content-science*、/content*）、品牌研究（/brand*）与 AI 组织私享深度报告（/ai-native-org*、/ai-company-evolution*、/ai-consumer-brand*、/ai-product-launch*）私享板块及对应 VitePress chunk
 *    实施 HttpOnly Cookie 边缘门控，未解锁直接返回 401 与 Junday Journal 小海豹解锁页，绝不泄露正文。
 * 3. 独立加密域（zhongcao）：对「种草实训（/zhongcao* 与所有 /assets/*zhongcao* chunk）」实施独立环境变量（ZHONGCAO_ACCESS_PASSWORD）、独立 Cookie（jd_zc_auth）与独立端点（/_gate/zhongcao-*），与主站私享区严格单向权限隔离。
 */

interface GateEnv {
  JUNDAY_GATE_PASSWORD?: string
  ZHONGCAO_ACCESS_PASSWORD?: string
}

type GateZone = 'main' | 'zhongcao'

interface PagesContext {
  request: Request
  env: GateEnv
  next: (input?: Request | string, init?: RequestInit) => Promise<Response>
}

const COOKIE_NAME = 'junday_access'
const ZHONGCAO_COOKIE_NAME = 'jd_zc_auth'
const COOKIE_MAX_AGE = 2592000 // 30 days
const ROBOTS_HEADER = 'noindex, nofollow, noarchive, nosnippet, noimageindex'
const NO_STORE_HEADER = 'private, no-store, no-cache, must-revalidate'

// 默认访问密码的 SHA-256 十六进制摘要（绝不存储明文密码）
const DEFAULT_PASSWORD_HASH =
  'c57a6d4b7e81be4d7882f75ce1cc623bf75abfdb31237bef4da43a6253d957dc'

// 明确已知的搜索引擎与 AI 爬虫特征（不拦截正常浏览器、Playwright 与 curl）
const BLOCKED_BOT_PATTERNS = [
  'gptbot',
  'chatgpt-user',
  'oai-searchbot',
  'claudebot',
  'claude-web',
  'anthropic-ai',
  'google-extended',
  'ccbot',
  'perplexitybot',
  'applebot-extended',
  'amazonbot',
  'meta-externalagent',
  'facebookexternalhit',
  'facebookbot',
  'diffbot',
  'cohere-ai',
  'bytespider',
  'baiduspider',
  'sogou web spider',
  'yisouspider',
  '360spider',
  'googlebot',
  'bingbot',
  'yandexbot',
  'duckduckbot',
  'slurp',
  'ahrefsbot',
  'semrushbot',
  'mj12bot',
  'dotbot',
  'petalbot',
  'blexbot',
  'dataforseobot',
  'scrapy',
  'python-requests',
  'httrack',
]

const encoder = new TextEncoder()

async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(input))
  const bytes = new Uint8Array(digest)
  let hex = ''
  for (let i = 0; i < bytes.length; i++) {
    hex += bytes[i].toString(16).padStart(2, '0')
  }
  return hex
}

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(message))
  const bytes = new Uint8Array(signature)
  let hex = ''
  for (let i = 0; i < bytes.length; i++) {
    hex += bytes[i].toString(16).padStart(2, '0')
  }
  return hex
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return diff === 0
}

async function resolveExpectedSecrets(env: GateEnv): Promise<{
  passwordHash: string
  cookieToken: string
}> {
  const customPassword = env?.JUNDAY_GATE_PASSWORD
  const passwordHash =
    typeof customPassword === 'string' && customPassword.length > 0
      ? await sha256Hex(customPassword)
      : DEFAULT_PASSWORD_HASH
  const cookieToken = await sha256Hex(`junday-gate-v1:${passwordHash}`)
  return { passwordHash, cookieToken }
}

async function resolveZhongcaoSecrets(env: GateEnv): Promise<{
  configured: boolean
  secret: string
  expectedPasswordMac: string
  cookieToken: string
}> {
  const secret = env?.ZHONGCAO_ACCESS_PASSWORD
  if (typeof secret !== 'string' || secret.length === 0) {
    return {
      configured: false,
      secret: '',
      expectedPasswordMac: '',
      cookieToken: '',
    }
  }
  const expectedPasswordMac = await hmacSha256Hex(secret, `junday-zhongcao-pwd-v1:${secret}`)
  const cookieToken = await hmacSha256Hex(secret, 'junday-zhongcao-auth-v1')
  return {
    configured: true,
    secret,
    expectedPasswordMac,
    cookieToken,
  }
}

function parseCookie(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null
  const pairs = cookieHeader.split(';')
  for (const rawPair of pairs) {
    const idx = rawPair.indexOf('=')
    if (idx === -1) continue
    const key = rawPair.slice(0, idx).trim()
    if (key === name) {
      return rawPair.slice(idx + 1).trim()
    }
  }
  return null
}

function normalizePath(rawPathname: string): string {
  let decoded = rawPathname
  try {
    decoded = decodeURIComponent(rawPathname)
  } catch {
    decoded = rawPathname
  }
  return decoded.replace(/\/{2,}/g, '/').toLowerCase()
}

function isZhongcaoAssetPath(normalizedPath: string): boolean {
  return normalizedPath.startsWith('/assets/') && normalizedPath.includes('zhongcao')
}

function isZhongcaoPagePath(normalizedPath: string): boolean {
  return (
    normalizedPath === '/zhongcao' ||
    normalizedPath === '/zhongcao.html' ||
    normalizedPath.startsWith('/zhongcao/')
  )
}

function isProtectedAssetPath(normalizedPath: string): boolean {
  return (
    normalizedPath.startsWith('/assets/content_') ||
    normalizedPath.startsWith('/assets/content-') ||
    normalizedPath.startsWith('/assets/chunks/content_') ||
    normalizedPath.startsWith('/assets/chunks/content-') ||
    normalizedPath.startsWith('/assets/strategy_') ||
    normalizedPath.startsWith('/assets/strategy-') ||
    normalizedPath.startsWith('/assets/chunks/strategy_') ||
    normalizedPath.startsWith('/assets/chunks/strategy-') ||
    normalizedPath.startsWith('/assets/brand_') ||
    normalizedPath.startsWith('/assets/brand-') ||
    normalizedPath.startsWith('/assets/chunks/brand_') ||
    normalizedPath.startsWith('/assets/chunks/brand-') ||
    normalizedPath.startsWith('/assets/selection_') ||
    normalizedPath.startsWith('/assets/selection-') ||
    normalizedPath.startsWith('/assets/chunks/selection_') ||
    normalizedPath.startsWith('/assets/chunks/selection-') ||
    normalizedPath.startsWith('/assets/consumer_') ||
    normalizedPath.startsWith('/assets/consumer-') ||
    normalizedPath.startsWith('/assets/chunks/consumer_') ||
    normalizedPath.startsWith('/assets/chunks/consumer-')
  )
}

function isProtectedPagePath(normalizedPath: string): boolean {
  if (
    normalizedPath === '/strategy' ||
    normalizedPath === '/strategy.html' ||
    normalizedPath.startsWith('/strategy/')
  ) {
    return true
  }
  if (
    normalizedPath === '/min-profit-model' ||
    normalizedPath === '/min-profit-model.html' ||
    normalizedPath.startsWith('/min-profit-model/')
  ) {
    return true
  }
  if (
    normalizedPath === '/product-selection' ||
    normalizedPath === '/product-selection.html' ||
    normalizedPath.startsWith('/product-selection/')
  ) {
    return true
  }
  if (
    normalizedPath === '/selection' ||
    normalizedPath === '/selection.html' ||
    normalizedPath.startsWith('/selection/')
  ) {
    return true
  }
  if (
    normalizedPath === '/consumer' ||
    normalizedPath === '/consumer.html' ||
    normalizedPath.startsWith('/consumer/')
  ) {
    return true
  }
  if (
    normalizedPath === '/content-science' ||
    normalizedPath === '/content-science.html' ||
    normalizedPath.startsWith('/content-science/')
  ) {
    return true
  }
  if (
    normalizedPath === '/content' ||
    normalizedPath === '/content.html' ||
    normalizedPath.startsWith('/content/')
  ) {
    return true
  }
  if (
    normalizedPath === '/brand' ||
    normalizedPath === '/brand.html' ||
    normalizedPath.startsWith('/brand/')
  ) {
    return true
  }
  if (
    normalizedPath === '/ai-native-org' ||
    normalizedPath === '/ai-native-org.html' ||
    normalizedPath.startsWith('/ai-native-org/')
  ) {
    return true
  }
  if (
    normalizedPath === '/ai-company-evolution' ||
    normalizedPath === '/ai-company-evolution.html' ||
    normalizedPath.startsWith('/ai-company-evolution/')
  ) {
    return true
  }
  if (
    normalizedPath === '/ai-consumer-brand' ||
    normalizedPath === '/ai-consumer-brand.html' ||
    normalizedPath.startsWith('/ai-consumer-brand/')
  ) {
    return true
  }
  if (
    normalizedPath === '/ai-product-launch' ||
    normalizedPath === '/ai-product-launch.html' ||
    normalizedPath.startsWith('/ai-product-launch/')
  ) {
    return true
  }
  return false
}

function isBlockedBot(userAgent: string | null): boolean {
  if (!userAgent) return false
  const ua = userAgent.toLowerCase()
  for (const pattern of BLOCKED_BOT_PATTERNS) {
    if (ua.includes(pattern)) return true
  }
  return false
}

function sanitizeNext(raw: unknown, fallback = '/product-selection'): string {
  if (typeof raw !== 'string') return fallback
  const trimmed = raw.trim()
  if (!trimmed.startsWith('/')) return fallback
  if (trimmed.startsWith('//') || trimmed.startsWith('/\\')) return fallback
  if (/[\r\n\0]/.test(trimmed)) return fallback
  if (trimmed.toLowerCase().startsWith('/_gate')) return fallback
  return trimmed
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildCookieHeader(
  value: string,
  maxAge: number,
  isHttps: boolean,
  cookieName = COOKIE_NAME,
): string {
  const parts = [
    `${cookieName}=${value}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    `Max-Age=${maxAge}`,
  ]
  if (isHttps) {
    parts.splice(2, 0, 'Secure')
  }
  return parts.join('; ')
}

function wantsJsonResponse(request: Request): boolean {
  const contentType = (request.headers.get('content-type') || '').toLowerCase()
  const accept = (request.headers.get('accept') || '').toLowerCase()
  const requestedWith = (request.headers.get('x-requested-with') || '').toLowerCase()
  return (
    contentType.includes('application/json') ||
    requestedWith === 'fetch' ||
    (accept.includes('application/json') && !accept.includes('text/html'))
  )
}

function jsonResponse(
  payload: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>,
): Response {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': NO_STORE_HEADER,
    'X-Robots-Tag': ROBOTS_HEADER,
    Vary: 'Cookie',
    ...(extraHeaders || {}),
  })
  return new Response(JSON.stringify(payload), { status, headers })
}

function getSectionCopy(targetPath: string, zone: GateZone = 'main'): {
  eyebrow: string
  title: string
  subtitle: string
  hint: string
  colophon: string
  unlockAction: string
  fallbackNext: string
} {
  if (zone === 'zhongcao') {
    return {
      eyebrow: 'PRIVATE TRAINING · INDEPENDENT ACCESS',
      title: '种草实训 · 私享门控',
      subtitle:
        '小马宋 × 万牛会《2026 小红书卖货与种草实训营》进营总控导读 + 两天 4 场全实录（第 0 讲高维种草科学 + 7 篇深度重做手册 + 866 页原版高清 PPT 图库 + 16 张原创体系图解）。本专栏采用独立边缘密码门控，请输入专属访问密码解锁进入。',
      hint: '独立权限凭证，30 天内畅通《种草实训》全部 10 篇手册与 866 页图库（与主站其他私享区严格隔离）',
      colophon: 'JUNDAY JOURNAL · ZHONGCAO INDEPENDENT GATE',
      unlockAction: '/_gate/zhongcao-unlock',
      fallbackNext: '/zhongcao/',
    }
  }
  const mainMeta = {
    hint: '解锁一次，30 天内畅通战略研究、选品与爆品、消费者研究、内容科学与品牌研究全部五大私享板块',
    colophon: 'JUNDAY JOURNAL · EDGE ACCESS PROTECTION',
    unlockAction: '/_gate/unlock',
    fallbackNext: '/product-selection',
  }
  const normalized = normalizePath(targetPath.split('?')[0].split('#')[0])
  if (normalized.startsWith('/ai-product-launch')) {
    return {
      ...mainMeta,
      eyebrow: 'PRIVATE ACCESS · AI PRODUCT LAUNCH',
      title: '消费品研发与极速上新全路径 · 私享访问',
      subtitle:
        '《消费品项目级研发与极速上新全路径：从想法到首批爆单的四道生死门控》融合珠三角/长三角工厂一手交期账本、L1/L2/L3 轻 IPD 分级、2025–2026 合规借道与双份金样 AQL 品控，并附交互式周期与资金估算器，仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/ai-consumer-brand')) {
    return {
      ...mainMeta,
      eyebrow: 'PRIVATE ACCESS · AI CONSUMER BRAND',
      title: '用 AI 重做一遍消费品公司 · 私享访问',
      subtitle:
        '《用 AI 重做一遍消费品公司：5–8 人打穿小池塘的全链路总纲》深度拆解盈亏平衡点坍缩、类目红黑生死线、六大环节 80/20 真人红线与私有软件数据飞轮，并附实时滑块小池塘盈亏测算器，仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/ai-company-evolution')) {
    return {
      ...mainMeta,
      eyebrow: 'PRIVATE ACCESS · AI COMPANY EVOLUTION',
      title: '小公司 AI 时代进化五律 · 私享访问',
      subtitle:
        '《小公司 AI 时代进化五律：从管理重构到商业破局的总纲》系统阐述先立秩序、重写小队、必改分钱、选准战场与 80/20 稳步跃迁五大铁律，并附互动五关自测诊断器，仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/ai-native-org')) {
    return {
      ...mainMeta,
      eyebrow: 'PRIVATE ACCESS · AI NATIVE ORG REPORT',
      title: 'AI Native 组织全景深度报告 · 私享访问',
      subtitle:
        '《AI Native 组织、电商与软件公司全景深度报告（2025–2026）》深度拆解 Frontier Firm、Agentic Commerce 与 Spec-Driven 软件工程范式，仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/consumer')) {
    return {
      ...mainMeta,
      eyebrow: 'PRIVATE ACCESS · CONSUMER RESEARCH OS',
      title: '消费者研究与科学验证体系 · 私享访问',
      subtitle:
        '12 篇消费者行为心理 × 定性洞察 × 定量交叉验证手册、15 大营销概念对照总表与全球循证信源库仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/brand')) {
    return {
      ...mainMeta,
      eyebrow: 'PRIVATE ACCESS · BRAND RESEARCH & ASSET OS',
      title: '品牌研究与资产操作系统 · 私享访问',
      subtitle:
        '10 篇消费品品牌资产与用户心智手册、银弹产品延伸方法论及四大经典消费品案例深度拆解仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/selection')) {
    return {
      ...mainMeta,
      eyebrow: 'PRIVATE ACCESS · PRODUCT SELECTION PLAYBOOK',
      title: '选品与爆品产品学知识库 · 私享访问',
      subtitle:
        '18 篇选品守门 × 爆品进攻双段知识库（V3.0 正交实证引擎、23 要素排雷词典、科学定价四件套与战略大单品 14 案例）仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/strategy') || normalized.startsWith('/min-profit-model')) {
    return {
      ...mainMeta,
      eyebrow: 'PRIVATE ACCESS · STRATEGY & OPERATING OS',
      title: '战略研究与经营操作系统 · 私享访问',
      subtitle:
        '23 篇战略与零售组织治理手册、29 大经营框架图谱及企业最小盈利模型互动页仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/product-selection')) {
    return {
      ...mainMeta,
      eyebrow: 'PRIVATE ACCESS · PRODUCT SELECTION OS V3.0',
      title: '选品 V3.0 正交实证体检台 · 私享访问',
      subtitle:
        '3 道硬物理生死门（含投产安全倍数 M_roi）× 6 大正交主因子 × 11 组离散客观查表 × 双路线真金测算引擎仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  return {
    ...mainMeta,
    eyebrow: 'PRIVATE ACCESS · CONTENT SCIENCE',
    title: '内容营销科学体系 · 私享访问',
    subtitle:
      '内容营销科学方法论总控台与 53 篇全图文实战知识库仅向受邀读者开放，请输入访问密码解锁进入。',
  }
}

function renderGateHtml(nextPath: string, errorMessage = '', zone: GateZone = 'main'): string {
  const defaultNext = zone === 'zhongcao' ? '/zhongcao/' : '/product-selection'
  const safeNext = sanitizeNext(nextPath, defaultNext)
  const copy = getSectionCopy(safeNext, zone)
  const escapedNext = escapeHtml(safeNext)
  const escapedError = escapeHtml(errorMessage)
  const escapedAction = escapeHtml(copy.unlockAction)
  const hasError = Boolean(errorMessage)

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="${ROBOTS_HEADER}" />
  <meta name="googlebot" content="${ROBOTS_HEADER}" />
  <meta name="baiduspider" content="noindex, nofollow" />
  <title>${escapeHtml(copy.title)} | Junday</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Serif+SC:wght@600;700&display=swap" />
  <script>
    (function () {
      try {
        var k = 'junday-theme', v = localStorage.getItem(k);
        if (v !== 'night' && v !== 'day') {
          var vp = localStorage.getItem('vitepress-theme-appearance');
          if (vp === 'dark') v = 'night';
          else if (vp === 'light') v = 'day';
          else {
            var legacy = localStorage.getItem('junday_editorial_theme_v3') || localStorage.getItem('junday_ps_theme_v1') || localStorage.getItem('mpm_theme');
            v = (legacy === 'night' || legacy === 'dark') ? 'night' : 'day';
          }
        }
        var isNight = v === 'night';
        localStorage.setItem(k, v);
        localStorage.setItem('vitepress-theme-appearance', isNight ? 'dark' : 'light');
        var d = document.documentElement;
        d.classList.toggle('dark', isNight);
        d.setAttribute('data-theme', isNight ? 'dark' : 'light');
      } catch (e) {}
    })();
  </script>
  <style>
    :root {
      --font-serif: 'Instrument Serif', 'Noto Serif SC', 'Songti SC', Georgia, serif;
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
      --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

      --bg-page: #F9F7F2;
      --bg-surface: #FFFFFF;
      --bg-subtle: #F2EFE8;
      --ink: #1C1D20;
      --ink-secondary: #5E5A53;
      --ink-muted: #8A847A;
      --border-soft: rgba(28, 29, 32, 0.11);
      --border-strong: rgba(28, 29, 32, 0.22);
      --accent: #B84A39;
      --accent-hover: #9E3C2D;
      --accent-soft: rgba(184, 74, 57, 0.10);
      --danger: #B83A2D;
      --danger-bg: rgba(184, 58, 45, 0.08);
      --danger-border: rgba(184, 58, 45, 0.28);
      --shadow-card: 0 24px 60px -24px rgba(23, 22, 20, 0.16), 0 1px 2px rgba(23, 22, 20, 0.05);

      --seal-bg: #171614;
      --seal-ring: transparent;
      --seal-ring-width: 0px;
      --seal-body: #F9F7F2;
      --seal-scarf: #B84A39;
      --seal-scarf-tail: #983526;
      --seal-face: #171614;
      --seal-glint: #F9F7F2;
    }

    html.dark,
    html[data-theme='dark'] {
      --bg-page: #0E0F11;
      --bg-surface: #16171A;
      --bg-subtle: #1E2025;
      --ink: #F3EFE6;
      --ink-secondary: #B1ABA0;
      --ink-muted: #827D74;
      --border-soft: rgba(243, 239, 230, 0.12);
      --border-strong: rgba(243, 239, 230, 0.24);
      --accent: #D9624F;
      --accent-hover: #E87461;
      --accent-soft: rgba(217, 98, 79, 0.15);
      --danger: #F07A68;
      --danger-bg: rgba(240, 122, 104, 0.12);
      --danger-border: rgba(240, 122, 104, 0.34);
      --shadow-card: 0 28px 70px -24px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(243, 239, 230, 0.05);

      --seal-bg: #1C1D20;
      --seal-ring: rgba(243, 239, 230, 0.34);
      --seal-ring-width: 1.6px;
      --seal-body: #F3EFE6;
      --seal-scarf: #E26650;
      --seal-scarf-tail: #BD4B38;
      --seal-face: #141517;
      --seal-glint: #FFFFFF;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      min-height: 100%;
      width: 100%;
      overflow-x: hidden;
      background-color: var(--bg-page);
      color: var(--ink);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      transition: background-color 0.25s ease, color 0.25s ease;
    }

    body {
      position: relative;
      min-height: 100vh;
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 72px 20px 40px;
    }

    .bg-grid {
      position: fixed;
      inset: 0;
      pointer-events: none;
      background-image:
        radial-gradient(circle at 18% 15%, var(--accent-soft), transparent 42%),
        radial-gradient(circle at 82% 85%, var(--accent-soft), transparent 45%);
      opacity: 0.7;
      z-index: 0;
    }

    .top-bar {
      position: fixed;
      top: 18px;
      left: 0;
      right: 0;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 960px;
      margin: 0 auto;
      padding: 0 20px;
      pointer-events: none;
    }

    .top-brand,
    .theme-pill {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      height: 36px;
      padding: 0 14px;
      border-radius: 999px;
      border: 1px solid var(--border-soft);
      background: var(--bg-surface);
      color: var(--ink);
      text-decoration: none;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: border-color 0.2s ease, transform 0.2s ease, background-color 0.2s ease;
    }

    .top-brand:hover,
    .theme-pill:hover {
      border-color: var(--border-strong);
      transform: translateY(-1px);
    }

    .top-brand-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--accent);
    }

    .icon-sun,
    .icon-moon {
      width: 14px;
      height: 14px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    html.dark .icon-sun,
    html.dark .label-day {
      display: none;
    }

    html:not(.dark) .icon-moon,
    html:not(.dark) .label-night {
      display: none;
    }

    .gate-card {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 448px;
      background: var(--bg-surface);
      border: 1px solid var(--border-soft);
      border-radius: 22px;
      padding: 36px 32px 28px;
      box-shadow: var(--shadow-card);
    }

    .gate-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      margin-bottom: 26px;
    }

    .seal-badge-wrap {
      width: 64px;
      height: 64px;
      margin-bottom: 16px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.36s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .seal-badge-wrap:hover {
      transform: scale(1.06);
    }

    .seal-badge-wrap:hover .seal-character {
      transform: rotate(-6deg) translateY(-0.5px);
    }

    .seal-badge {
      fill: var(--seal-bg);
      stroke: var(--seal-ring);
      stroke-width: var(--seal-ring-width);
    }

    .seal-character {
      transform-box: fill-box;
      transform-origin: 54% 58%;
      transition: transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .seal-body { fill: var(--seal-body); }
    .seal-scarf { fill: var(--seal-scarf); }
    .seal-scarf-tail { fill: var(--seal-scarf-tail); }
    .seal-face { fill: var(--seal-face); }
    .seal-glint { fill: var(--seal-glint); }

    .gate-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      background: var(--accent-soft);
      color: var(--accent);
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.06em;
      margin-bottom: 14px;
    }

    .gate-title {
      margin: 0 0 10px;
      font-family: var(--font-serif);
      font-size: 25px;
      font-weight: 700;
      line-height: 1.3;
      letter-spacing: -0.01em;
      color: var(--ink);
    }

    .gate-subtitle {
      margin: 0;
      font-size: 14px;
      line-height: 1.65;
      color: var(--ink-secondary);
      max-width: 340px;
    }

    .gate-form {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .field-label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: var(--ink-secondary);
      margin-bottom: 6px;
      letter-spacing: 0.02em;
    }

    .input-shell {
      position: relative;
      display: flex;
      align-items: center;
    }

    .password-input {
      width: 100%;
      height: 48px;
      padding: 0 46px 0 15px;
      border-radius: 12px;
      border: 1px solid var(--border-strong);
      background: var(--bg-subtle);
      color: var(--ink);
      font-family: var(--font-mono);
      font-size: 15px;
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
    }

    .password-input::placeholder {
      font-family: var(--font-sans);
      font-size: 14px;
      color: var(--ink-muted);
    }

    .password-input:focus {
      border-color: var(--accent);
      background: var(--bg-surface);
      box-shadow: 0 0 0 3px var(--accent-soft);
    }

    .toggle-vis-btn {
      position: absolute;
      right: 6px;
      width: 36px;
      height: 36px;
      border: none;
      border-radius: 9px;
      background: transparent;
      color: var(--ink-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: color 0.18s ease, background-color 0.18s ease;
    }

    .toggle-vis-btn:hover {
      color: var(--ink);
      background: var(--border-soft);
    }

    .error-banner {
      display: none;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--danger-border);
      background: var(--danger-bg);
      color: var(--danger);
      font-size: 13px;
      line-height: 1.45;
      font-weight: 500;
    }

    .error-banner.is-visible {
      display: flex;
    }

    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-5px); }
      40% { transform: translateX(5px); }
      60% { transform: translateX(-3px); }
      80% { transform: translateX(3px); }
    }

    .gate-card.is-shaking {
      animation: shake 0.34s ease;
    }

    .submit-btn {
      height: 48px;
      width: 100%;
      border: none;
      border-radius: 12px;
      background: var(--accent);
      color: #FFFFFF;
      font-family: var(--font-sans);
      font-size: 15px;
      font-weight: 600;
      letter-spacing: 0.02em;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: background-color 0.2s ease, transform 0.15s ease, opacity 0.2s ease;
    }

    .submit-btn:hover:not(:disabled) {
      background: var(--accent-hover);
      transform: translateY(-1px);
    }

    .submit-btn:active:not(:disabled) {
      transform: translateY(0);
    }

    .submit-btn:disabled {
      opacity: 0.7;
      cursor: wait;
    }

    .gate-hint {
      margin: 2px 0 0;
      text-align: center;
      font-size: 12px;
      color: var(--ink-muted);
      line-height: 1.5;
    }

    .gate-footer {
      margin-top: 24px;
      padding-top: 18px;
      border-top: 1px solid var(--border-soft);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px 14px;
      font-size: 13px;
    }

    .footer-link {
      color: var(--ink-secondary);
      text-decoration: none;
      font-weight: 500;
      transition: color 0.18s ease;
    }

    .footer-link:hover {
      color: var(--accent);
    }

    .footer-link-accent {
      color: var(--accent);
    }

    .footer-link-accent:hover {
      text-decoration: underline;
    }

    .site-colophon {
      position: relative;
      z-index: 2;
      margin-top: 20px;
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--ink-muted);
      letter-spacing: 0.04em;
      text-align: center;
    }

    @media (max-width: 480px) {
      body {
        padding: 68px 16px 28px;
      }

      .top-bar {
        top: 14px;
        padding: 0 14px;
      }

      .gate-card {
        padding: 28px 22px 24px;
        border-radius: 18px;
      }

      .gate-title {
        font-size: 21px;
      }

      .gate-footer {
        flex-direction: column;
        align-items: center;
        text-align: center;
      }
    }
  </style>
</head>
<body>
  <div class="bg-grid" aria-hidden="true"></div>

  <header class="top-bar">
    <a href="/" class="top-brand" aria-label="返回 Junday 首页">
      <span class="top-brand-dot" aria-hidden="true"></span>
      <span>Junday.net</span>
    </a>
    <button type="button" id="gateThemeBtn" class="theme-pill" aria-label="切换日刊暖纸或夜刊深黑模式">
      <span class="icon-sun" aria-hidden="true">
        <svg viewBox="0 0 20 20" width="14" height="14" fill="none">
          <circle cx="10" cy="10" r="3.8" stroke="currentColor" stroke-width="1.5" />
          <path d="M10 2.2v1.6M10 16.2v1.6M2.2 10h1.6M16.2 10h1.6M4.5 4.5l1.1 1.1M14.4 14.4l1.1 1.1M15.5 4.5l-1.1 1.1M5.6 14.4l-1.1 1.1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
        </svg>
      </span>
      <span class="icon-moon" aria-hidden="true">
        <svg viewBox="0 0 20 20" width="14" height="14" fill="none">
          <path d="M15.6 12.2A6.2 6.2 0 0 1 7.8 4.4a6.4 6.4 0 1 0 7.8 7.8Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
        </svg>
      </span>
      <span class="label-day">日刊</span>
      <span class="label-night">夜刊</span>
    </button>
  </header>

  <main class="gate-card" id="gateCard">
    <div class="gate-header">
      <div class="seal-badge-wrap" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="64" height="64" fill="none" focusable="false">
          <circle class="seal-badge" cx="32" cy="32" r="30" />
          <g class="seal-character">
            <g transform="translate(32 32) scale(1.04) translate(-32 -32)">
              <path class="seal-body" d="M13.8 34.0C16.6 33.1 19.8 35.0 21.8 37.8C24.8 37.5 27.3 36.4 29.2 34.7C25.5 33.3 23.1 30.0 23.1 25.8C23.1 19.6 27.4 15.1 34.1 15.1C42.3 15.1 48.3 22.0 48.3 31.6C48.3 42.7 40.9 49.5 30.1 49.5C21.5 49.5 16.4 46.2 15.8 41.3C13.6 39.4 12.4 36.1 13.8 34.0Z" />
              <path class="seal-scarf-tail" d="M40.6 32.6C43.3 33.2 45.6 35.4 46.7 39.0C45.0 40.2 42.9 40.5 41.2 39.7C40.7 37.6 40.3 35.1 40.6 32.6Z" />
              <path class="seal-scarf" d="M27.4 31.4C32.3 33.5 38.8 33.4 44.2 30.5C45.1 32.5 45.3 34.6 44.7 36.4C38.8 39.2 31.8 38.9 26.3 36.3C26.4 34.5 26.8 32.8 27.4 31.4Z" />
              <circle class="seal-face" cx="33.1" cy="22.9" r="2.4" />
              <circle class="seal-glint" cx="33.85" cy="22.1" r="0.78" />
              <ellipse class="seal-face" cx="27.3" cy="25.7" rx="1.95" ry="1.42" />
            </g>
          </g>
        </svg>
      </div>
      <div class="gate-eyebrow">${escapeHtml(copy.eyebrow)}</div>
      <h1 class="gate-title">${escapeHtml(copy.title)}</h1>
      <p class="gate-subtitle">${escapeHtml(copy.subtitle)}</p>
    </div>

    <form id="gateForm" class="gate-form" method="POST" action="${escapedAction}" novalidate>
      <input type="hidden" name="next" id="gateNext" value="${escapedNext}" />

      <div>
        <label class="field-label" for="gatePassword">访问密码</label>
        <div class="input-shell">
          <input
            id="gatePassword"
            name="password"
            type="password"
            class="password-input"
            placeholder="请输入私享访问密码"
            autocomplete="current-password"
            autofocus
            required
          />
          <button
            type="button"
            id="toggleVisBtn"
            class="toggle-vis-btn"
            aria-label="显示或隐藏密码"
            aria-pressed="false"
          >
            <svg id="eyeOpenIcon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <svg id="eyeOffIcon" style="display:none" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
              <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.4 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
              <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.6 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
              <line x1="2" y1="2" x2="22" y2="22" />
            </svg>
          </button>
        </div>
      </div>

      <div id="gateError" class="error-banner${hasError ? ' is-visible' : ''}" role="alert" aria-live="polite">
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" style="flex-shrink:0">
          <circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.6" />
          <path d="M10 6.2v4.6M10 13.6h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
        <span id="gateErrorText">${escapedError}</span>
      </div>

      <button type="submit" id="gateSubmit" class="submit-btn">
        <span id="gateSubmitLabel">解锁进入</span>
      </button>

      <p class="gate-hint">${escapeHtml(copy.hint)}</p>
    </form>

    <div class="gate-footer">
      <a href="/" class="footer-link">← 返回 Junday 首页</a>
      <a href="/#connect" class="footer-link footer-link-accent">联系 Junday 获取访问密码 →</a>
    </div>
  </main>

  <p class="site-colophon">${escapeHtml(copy.colophon)}</p>

  <script>
    (function () {
      var themeBtn = document.getElementById('gateThemeBtn');
      if (themeBtn) {
        themeBtn.addEventListener('click', function () {
          var root = document.documentElement;
          var nextNight = !root.classList.contains('dark');
          root.classList.toggle('dark', nextNight);
          root.setAttribute('data-theme', nextNight ? 'dark' : 'light');
          try {
            localStorage.setItem('junday-theme', nextNight ? 'night' : 'day');
            localStorage.setItem('vitepress-theme-appearance', nextNight ? 'dark' : 'light');
          } catch (e) {}
        });
      }

      var input = document.getElementById('gatePassword');
      var visBtn = document.getElementById('toggleVisBtn');
      var eyeOpen = document.getElementById('eyeOpenIcon');
      var eyeOff = document.getElementById('eyeOffIcon');
      if (visBtn && input) {
        visBtn.addEventListener('click', function () {
          var isHidden = input.type === 'password';
          input.type = isHidden ? 'text' : 'password';
          visBtn.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
          if (eyeOpen) eyeOpen.style.display = isHidden ? 'none' : 'block';
          if (eyeOff) eyeOff.style.display = isHidden ? 'block' : 'none';
          input.focus();
        });
      }

      var form = document.getElementById('gateForm');
      var card = document.getElementById('gateCard');
      var errBox = document.getElementById('gateError');
      var errText = document.getElementById('gateErrorText');
      var submitBtn = document.getElementById('gateSubmit');
      var submitLabel = document.getElementById('gateSubmitLabel');
      var nextInput = document.getElementById('gateNext');

      function showError(msg) {
        if (errText) errText.textContent = msg;
        if (errBox) errBox.classList.add('is-visible');
        if (card) {
          card.classList.remove('is-shaking');
          void card.offsetWidth;
          card.classList.add('is-shaking');
        }
        if (input) {
          input.focus();
          input.select();
        }
      }

      if (form && input && submitBtn) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var pwd = input.value || '';
          if (!pwd) {
            showError('请输入访问密码');
            return;
          }
          if (errBox) errBox.classList.remove('is-visible');
          submitBtn.disabled = true;
          if (submitLabel) submitLabel.textContent = '验证中...';

          var nextVal = (nextInput && nextInput.value) || '${escapeHtml(copy.fallbackNext)}';
          fetch('${escapedAction}', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-Requested-With': 'fetch'
            },
            body: JSON.stringify({ password: pwd, next: nextVal })
          })
            .then(function (res) {
              return res.json().then(function (data) {
                return { ok: res.ok, data: data };
              });
            })
            .then(function (result) {
              if (result.ok && result.data && result.data.ok) {
                var target = result.data.redirect || nextVal;
                window.location.replace(target);
              } else {
                submitBtn.disabled = false;
                if (submitLabel) submitLabel.textContent = '解锁进入';
                showError((result.data && result.data.error) || '访问密码不正确，请重试');
              }
            })
            .catch(function () {
              submitBtn.disabled = false;
              if (submitLabel) submitLabel.textContent = '解锁进入';
              showError('网络请求异常，请稍后重试');
            });
        });
      }
    })();
  </script>
</body>
</html>`
}

async function parseUnlockPayload(
  request: Request,
  fallbackNext = '/product-selection',
): Promise<{ password: string; next: string }> {
  const contentType = (request.headers.get('content-type') || '').toLowerCase()
  if (contentType.includes('application/json')) {
    try {
      const body = (await request.json()) as Record<string, unknown>
      return {
        password: typeof body?.password === 'string' ? body.password : '',
        next: sanitizeNext(body?.next, fallbackNext),
      }
    } catch {
      return { password: '', next: fallbackNext }
    }
  }

  if (
    contentType.includes('application/x-www-form-urlencoded') ||
    contentType.includes('multipart/form-data')
  ) {
    try {
      const form = await request.formData()
      const password = form.get('password')
      const next = form.get('next')
      return {
        password: typeof password === 'string' ? password : '',
        next: sanitizeNext(next, fallbackNext),
      }
    } catch {
      return { password: '', next: fallbackNext }
    }
  }

  try {
    const raw = await request.text()
    const params = new URLSearchParams(raw)
    return {
      password: params.get('password') || '',
      next: sanitizeNext(params.get('next'), fallbackNext),
    }
  } catch {
    return { password: '', next: fallbackNext }
  }
}

function attachSecurityHeaders(
  response: Response,
  isProtected: boolean,
): Response {
  if (response.status === 101) return response
  const headers = new Headers(response.headers)
  headers.set('X-Robots-Tag', ROBOTS_HEADER)
  if (isProtected) {
    headers.set('Cache-Control', NO_STORE_HEADER)
    const existingVary = headers.get('Vary')
    if (!existingVary) {
      headers.set('Vary', 'Cookie')
    } else if (!existingVary.toLowerCase().includes('cookie')) {
      headers.set('Vary', `${existingVary}, Cookie`)
    }
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const { request, env } = context
  const url = new URL(request.url)
  const normalizedPath = normalizePath(url.pathname)
  const isHttps = url.protocol === 'https:'

  // 1. 放行 /robots.txt（确保所有爬虫可读到全站 Disallow 声明）
  if (normalizedPath === '/robots.txt') {
    const resp = await context.next()
    return attachSecurityHeaders(resp, false)
  }

  // 2. 主动拦截明确已知的搜索与 AI 爬虫 UA
  if (isBlockedBot(request.headers.get('user-agent'))) {
    return new Response('Forbidden: Automated crawling is disabled on junday.net.\n', {
      status: 403,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': NO_STORE_HEADER,
        'X-Robots-Tag': ROBOTS_HEADER,
      },
    })
  }

  const { passwordHash, cookieToken } = await resolveExpectedSecrets(env)
  const existingToken = parseCookie(request.headers.get('cookie'), COOKIE_NAME)
  const isUnlocked = existingToken !== null && timingSafeEqual(existingToken, cookieToken)

  const zcSecrets = await resolveZhongcaoSecrets(env)
  const existingZcToken = parseCookie(request.headers.get('cookie'), ZHONGCAO_COOKIE_NAME)
  const isZhongcaoUnlocked =
    zcSecrets.configured &&
    existingZcToken !== null &&
    timingSafeEqual(existingZcToken, zcSecrets.cookieToken)

  // 3A. 种草实训独立加密域边缘鉴权端点（与主站权限完全隔离）
  if (normalizedPath === '/_gate/zhongcao-status') {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return jsonResponse({ error: 'Method Not Allowed' }, 405)
    }
    return jsonResponse({ unlocked: isZhongcaoUnlocked, edge: true, zone: 'zhongcao' }, 200)
  }

  if (normalizedPath === '/_gate/zhongcao-unlock') {
    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method Not Allowed' }, 405)
    }

    const isJson = wantsJsonResponse(request)
    const { password, next } = await parseUnlockPayload(request, '/zhongcao/')
    const safeZcNext = isZhongcaoPagePath(normalizePath(next.split('?')[0].split('#')[0]))
      ? next
      : '/zhongcao/'

    let valid = false
    if (zcSecrets.configured && password.length > 0) {
      const providedMac = await hmacSha256Hex(
        zcSecrets.secret,
        `junday-zhongcao-pwd-v1:${password}`,
      )
      valid = timingSafeEqual(providedMac, zcSecrets.expectedPasswordMac)
    }

    if (!valid) {
      const errorMsg = zcSecrets.configured
        ? '种草实训访问密码不正确，请重试'
        : '独立门控尚未配置访问口令，请联系管理员'
      if (isJson) {
        return jsonResponse({ ok: false, error: errorMsg }, 401)
      }
      return new Response(renderGateHtml(safeZcNext, errorMsg, 'zhongcao'), {
        status: 401,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': NO_STORE_HEADER,
          'X-Robots-Tag': ROBOTS_HEADER,
          Vary: 'Cookie',
        },
      })
    }

    const zcCookieHeader = buildCookieHeader(
      zcSecrets.cookieToken,
      COOKIE_MAX_AGE,
      isHttps,
      ZHONGCAO_COOKIE_NAME,
    )
    if (isJson) {
      return jsonResponse({ ok: true, redirect: safeZcNext, zone: 'zhongcao' }, 200, {
        'Set-Cookie': zcCookieHeader,
      })
    }

    return new Response(null, {
      status: 303,
      headers: {
        Location: safeZcNext,
        'Set-Cookie': zcCookieHeader,
        'Cache-Control': NO_STORE_HEADER,
        'X-Robots-Tag': ROBOTS_HEADER,
        Vary: 'Cookie',
      },
    })
  }

  if (normalizedPath === '/_gate/zhongcao-logout') {
    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method Not Allowed' }, 405)
    }
    const clearZcCookie = buildCookieHeader('', 0, isHttps, ZHONGCAO_COOKIE_NAME)
    if (wantsJsonResponse(request)) {
      return jsonResponse({ ok: true, zone: 'zhongcao' }, 200, { 'Set-Cookie': clearZcCookie })
    }
    return new Response(null, {
      status: 303,
      headers: {
        Location: '/zhongcao/',
        'Set-Cookie': clearZcCookie,
        'Cache-Control': NO_STORE_HEADER,
        'X-Robots-Tag': ROBOTS_HEADER,
      },
    })
  }

  // 3B. 主站边缘鉴权 API 端点
  if (normalizedPath === '/_gate/status') {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return jsonResponse({ error: 'Method Not Allowed' }, 405)
    }
    return jsonResponse({ unlocked: isUnlocked, edge: true }, 200)
  }

  if (normalizedPath === '/_gate/unlock') {
    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method Not Allowed' }, 405)
    }

    const isJson = wantsJsonResponse(request)
    const { password, next } = await parseUnlockPayload(request)
    const providedHash = await sha256Hex(password)
    const valid = password.length > 0 && timingSafeEqual(providedHash, passwordHash)

    if (!valid) {
      const errorMsg = '访问密码不正确，请重试'
      if (isJson) {
        return jsonResponse({ ok: false, error: errorMsg }, 401)
      }
      return new Response(renderGateHtml(next, errorMsg), {
        status: 401,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': NO_STORE_HEADER,
          'X-Robots-Tag': ROBOTS_HEADER,
          Vary: 'Cookie',
        },
      })
    }

    const cookieHeader = buildCookieHeader(cookieToken, COOKIE_MAX_AGE, isHttps)
    if (isJson) {
      return jsonResponse({ ok: true, redirect: next }, 200, {
        'Set-Cookie': cookieHeader,
      })
    }

    return new Response(null, {
      status: 303,
      headers: {
        Location: next,
        'Set-Cookie': cookieHeader,
        'Cache-Control': NO_STORE_HEADER,
        'X-Robots-Tag': ROBOTS_HEADER,
        Vary: 'Cookie',
      },
    })
  }

  if (normalizedPath === '/_gate/logout') {
    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method Not Allowed' }, 405)
    }
    const clearCookie = buildCookieHeader('', 0, isHttps)
    if (wantsJsonResponse(request)) {
      return jsonResponse({ ok: true }, 200, { 'Set-Cookie': clearCookie })
    }
    return new Response(null, {
      status: 303,
      headers: {
        Location: '/',
        'Set-Cookie': clearCookie,
        'Cache-Control': NO_STORE_HEADER,
        'X-Robots-Tag': ROBOTS_HEADER,
      },
    })
  }

  // 4A. 种草实训独立加密域资产与页面拦截（绝不接受主站 Cookie，严格单向隔离）
  if (isZhongcaoAssetPath(normalizedPath)) {
    if (!isZhongcaoUnlocked) {
      return jsonResponse({ error: 'locked', zone: 'zhongcao' }, 401)
    }
    const resp = await context.next()
    return attachSecurityHeaders(resp, true)
  }

  if (isZhongcaoPagePath(normalizedPath)) {
    if (!isZhongcaoUnlocked) {
      if (wantsJsonResponse(request)) {
        return jsonResponse({ error: 'locked', zone: 'zhongcao' }, 401)
      }
      const nextTarget = sanitizeNext(url.pathname + url.search, '/zhongcao/')
      return new Response(renderGateHtml(nextTarget, '', 'zhongcao'), {
        status: 401,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': NO_STORE_HEADER,
          'X-Robots-Tag': ROBOTS_HEADER,
          Vary: 'Cookie',
        },
      })
    }
    const resp = await context.next()
    return attachSecurityHeaders(resp, true)
  }

  // 4B. 主站受保护资产（VitePress 私享板块 chunk 防绕过）
  if (isProtectedAssetPath(normalizedPath)) {
    if (!isUnlocked) {
      return jsonResponse({ error: 'locked' }, 401)
    }
    const resp = await context.next()
    return attachSecurityHeaders(resp, true)
  }

  // 5. 受保护页面（选品与内容营销板块）
  if (isProtectedPagePath(normalizedPath)) {
    if (!isUnlocked) {
      if (wantsJsonResponse(request)) {
        return jsonResponse({ error: 'locked' }, 401)
      }
      const nextTarget = sanitizeNext(url.pathname + url.search, '/product-selection')
      return new Response(renderGateHtml(nextTarget), {
        status: 401,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': NO_STORE_HEADER,
          'X-Robots-Tag': ROBOTS_HEADER,
          Vary: 'Cookie',
        },
      })
    }
    const resp = await context.next()
    return attachSecurityHeaders(resp, true)
  }

  // 6. 公开页面与公共静态资源正常放行，同时强制附带全站防索引头
  const resp = await context.next()
  return attachSecurityHeaders(resp, false)
}
