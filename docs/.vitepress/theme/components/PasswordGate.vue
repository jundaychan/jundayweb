<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { useData } from 'vitepress'
import JundaySealLogo from './JundaySealLogo.vue'
import { normalizeRoutePath, unlockGate, unlockZhongcaoGate } from '../gateAuth'
import { persistTheme } from '../themeSync'

const props = withDefaults(
  defineProps<{
    targetPath?: string
    zone?: 'main' | 'zhongcao'
    checking?: boolean
    closable?: boolean
    hardNavigate?: boolean
  }>(),
  {
    targetPath: '/content/',
    zone: 'main',
    checking: false,
    closable: false,
    hardNavigate: false,
  },
)

const emit = defineEmits<{
  (e: 'unlocked', redirect: string): void
  (e: 'close'): void
}>()

const { isDark } = useData()

const password = ref('')
const showPassword = ref(false)
const submitting = ref(false)
const errorMessage = ref('')
const shaking = ref(false)
const inputRef = ref<HTMLInputElement | null>(null)

const sectionCopy = computed(() => {
  const normalized = normalizeRoutePath(props.targetPath || '/content/')
  if (props.zone === 'zhongcao' || normalized.startsWith('/zhongcao')) {
    return {
      eyebrow: 'PRIVATE TRAINING · INDEPENDENT ACCESS',
      title: '种草实训 · 私享门控',
      subtitle:
        '小马宋 × 万牛会《2026 小红书卖货与种草实训营》进营总控导读 + 两天 4 场全实录（第 0 讲高维种草科学 + 7 篇深度重做手册 + 866 页原版高清 PPT 图库 + 16 张原创体系图解）。本专栏采用独立边缘密码门控，请输入专属访问密码解锁进入。',
      hint: '独立权限凭证，30 天内畅通《种草实训》全部 10 篇手册与 866 页图库（与主站其他私享区严格隔离）',
      colophon: 'JUNDAY JOURNAL · ZHONGCAO INDEPENDENT GATE',
    }
  }
  const mainFooter = {
    hint: '解锁一次，30 天内畅通战略研究、选品与爆品、消费者研究、内容科学与品牌研究全部五大私享板块',
    colophon: 'JUNDAY JOURNAL · PRIVATE ACCESS GATE',
  }
  if (normalized.startsWith('/ai-product-launch')) {
    return {
      ...mainFooter,
      eyebrow: 'PRIVATE ACCESS · AI PRODUCT LAUNCH',
      title: '消费品研发与极速上新全路径 · 私享访问',
      subtitle:
        '《消费品项目级研发与极速上新全路径：从想法到首批爆单的四道生死门控》融合珠三角/长三角工厂一手交期账本、L1/L2/L3 轻 IPD 分级、2025–2026 合规借道与双份金样 AQL 品控，并附交互式周期与资金估算器，仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/ai-consumer-brand')) {
    return {
      ...mainFooter,
      eyebrow: 'PRIVATE ACCESS · AI CONSUMER BRAND',
      title: '用 AI 重做一遍消费品公司 · 私享访问',
      subtitle:
        '《用 AI 重做一遍消费品公司：5–8 人打穿小池塘的全链路总纲》深度拆解盈亏平衡点坍缩、类目红黑生死线、六大环节 80/20 真人红线与私有软件数据飞轮，并附实时滑块小池塘盈亏测算器，仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/ai-company-evolution')) {
    return {
      ...mainFooter,
      eyebrow: 'PRIVATE ACCESS · AI COMPANY EVOLUTION',
      title: '小公司 AI 时代进化五律 · 私享访问',
      subtitle:
        '《小公司 AI 时代进化五律：从管理重构到商业破局的总纲》系统阐述先立秩序、重写小队、必改分钱、选准战场与 80/20 稳步跃迁五大铁律，并附互动五关自测诊断器，仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/ai-native-org')) {
    return {
      ...mainFooter,
      eyebrow: 'PRIVATE ACCESS · AI NATIVE ORG REPORT',
      title: 'AI Native 组织全景深度报告 · 私享访问',
      subtitle:
        '《AI Native 组织、电商与软件公司全景深度报告（2025–2026）》深度拆解 Frontier Firm、Agentic Commerce 与 Spec-Driven 软件工程范式，仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/consumer')) {
    return {
      ...mainFooter,
      eyebrow: 'PRIVATE ACCESS · CONSUMER RESEARCH OS',
      title: '消费者研究与科学验证体系 · 私享访问',
      subtitle:
        '12 篇消费者行为心理 × 定性洞察 × 定量交叉验证手册、15 大营销概念对照总表与全球循证信源库仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/brand')) {
    return {
      ...mainFooter,
      eyebrow: 'PRIVATE ACCESS · BRAND RESEARCH & ASSET OS',
      title: '品牌研究与资产操作系统 · 私享访问',
      subtitle:
        '10 篇消费品品牌资产与用户心智手册、银弹产品延伸方法论及四大经典消费品案例深度拆解仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/selection')) {
    return {
      ...mainFooter,
      eyebrow: 'PRIVATE ACCESS · PRODUCT SELECTION PLAYBOOK',
      title: '选品与爆品产品学知识库 · 私享访问',
      subtitle:
        '16 篇选品守门 × 爆品进攻双段知识库（V3.0 正交实证引擎、23 要素排雷词典、科学定价四件套与战略大单品 14 案例）仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/strategy') || normalized.startsWith('/min-profit-model')) {
    return {
      ...mainFooter,
      eyebrow: 'PRIVATE ACCESS · STRATEGY & OPERATING OS',
      title: '战略研究与经营操作系统 · 私享访问',
      subtitle:
        '23 篇战略与零售组织治理手册、29 大经营框架图谱及企业最小盈利模型互动页仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  if (normalized.startsWith('/product-selection')) {
    return {
      ...mainFooter,
      eyebrow: 'PRIVATE ACCESS · PRODUCT SELECTION OS V3.0',
      title: '选品 V3.0 正交实证体检台 · 私享访问',
      subtitle:
        '3 道硬物理生死门（含投产安全倍数 M_roi）× 6 大正交主因子 × 11 组离散客观查表 × 双路线真金测算引擎仅向受邀读者开放，请输入访问密码解锁进入。',
    }
  }
  return {
    ...mainFooter,
    eyebrow: 'PRIVATE ACCESS · CONTENT SCIENCE',
    title: '内容营销科学体系 · 私享访问',
    subtitle:
      '内容营销科学方法论总控台与 53 篇全图文实战知识库仅向受邀读者开放，请输入访问密码解锁进入。',
  }
})

function toggleTheme() {
  isDark.value = !isDark.value
  persistTheme(isDark.value ? 'night' : 'day')
}

function triggerShake() {
  shaking.value = false
  requestAnimationFrame(() => {
    shaking.value = true
  })
}

async function handleSubmit() {
  if (submitting.value) return
  if (!password.value) {
    errorMessage.value = '请输入访问密码'
    triggerShake()
    inputRef.value?.focus()
    return
  }

  errorMessage.value = ''
  submitting.value = true
  try {
    const isZc =
      props.zone === 'zhongcao' ||
      normalizeRoutePath(props.targetPath || '').startsWith('/zhongcao')
    const result = isZc
      ? await unlockZhongcaoGate(password.value, props.targetPath || '/zhongcao/')
      : await unlockGate(password.value, props.targetPath || '/content/')
    if (result.ok) {
      if (props.hardNavigate && typeof window !== 'undefined') {
        window.location.href = result.redirect
        return
      }
      emit('unlocked', result.redirect)
      return
    }
    errorMessage.value = result.error || '访问密码不正确，请重试'
    triggerShake()
    await nextTick()
    inputRef.value?.focus()
    inputRef.value?.select()
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  if (!props.checking) {
    nextTick(() => {
      inputRef.value?.focus()
    })
  }
})
</script>

<template>
  <div class="jd-gate-screen" role="dialog" aria-modal="true" :aria-label="sectionCopy.title">
    <div class="jd-gate-bg" aria-hidden="true"></div>

    <header class="jd-gate-topbar">
      <a href="/" class="jd-gate-pill-btn" aria-label="返回 Junday 首页">
        <span class="jd-gate-dot" aria-hidden="true"></span>
        <span>Junday.net</span>
      </a>
      <div class="jd-gate-topbar-right">
        <button
          type="button"
          class="jd-gate-pill-btn"
          aria-label="切换日刊暖纸或夜刊深黑模式"
          @click="toggleTheme"
        >
          <span>{{ isDark ? '夜刊' : '日刊' }}</span>
        </button>
        <button
          v-if="closable"
          type="button"
          class="jd-gate-pill-btn"
          aria-label="关闭解锁窗口"
          @click="emit('close')"
        >
          返回原页
        </button>
      </div>
    </header>

    <main class="jd-gate-card" :class="{ 'is-shaking': shaking }">
      <div class="jd-gate-header">
        <div class="jd-gate-seal-wrap">
          <JundaySealLogo :size="62" surface="auto" :interactive="true" />
        </div>
        <div class="jd-gate-eyebrow">{{ sectionCopy.eyebrow }}</div>
        <h1 class="jd-gate-title">{{ sectionCopy.title }}</h1>
        <p class="jd-gate-subtitle">{{ sectionCopy.subtitle }}</p>
      </div>

      <div v-if="checking" class="jd-gate-checking" aria-live="polite">
        <span class="jd-gate-spinner" aria-hidden="true"></span>
        <span>正在核验私享访问权限...</span>
      </div>

      <form v-else class="jd-gate-form" novalidate @submit.prevent="handleSubmit">
        <div>
          <label class="jd-gate-label" for="jdGatePwdInput">访问密码</label>
          <div class="jd-gate-input-wrap">
            <input
              id="jdGatePwdInput"
              ref="inputRef"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              class="jd-gate-input"
              placeholder="请输入私享访问密码"
              autocomplete="current-password"
              required
            />
            <button
              type="button"
              class="jd-gate-eye-btn"
              :aria-pressed="showPassword ? 'true' : 'false'"
              aria-label="显示或隐藏密码"
              @click="showPassword = !showPassword"
            >
              <svg
                v-if="!showPassword"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <svg
                v-else
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                <path
                  d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.4 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"
                />
                <path
                  d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.6 7 10 7a9.74 9.74 0 0 0 5.39-1.61"
                />
                <line x1="2" y1="2" x2="22" y2="22" />
              </svg>
            </button>
          </div>
        </div>

        <div v-if="errorMessage" class="jd-gate-error" role="alert" aria-live="polite">
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" style="flex-shrink: 0">
            <circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.6" />
            <path
              d="M10 6.2v4.6M10 13.6h.01"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
            />
          </svg>
          <span>{{ errorMessage }}</span>
        </div>

        <button type="submit" class="jd-gate-submit" :disabled="submitting">
          {{ submitting ? '验证中...' : '解锁进入' }}
        </button>

        <p class="jd-gate-hint">{{ sectionCopy.hint }}</p>
      </form>

      <div class="jd-gate-footer">
        <a href="/" class="jd-gate-link">← 返回 Junday 首页</a>
        <a href="/#connect" class="jd-gate-link is-accent">联系 Junday 获取访问密码 →</a>
      </div>
    </main>

    <p class="jd-gate-colophon">{{ sectionCopy.colophon }}</p>
  </div>
</template>

<style scoped>
.jd-gate-screen {
  --gate-bg: #F9F7F2;
  --gate-surface: #FFFFFF;
  --gate-subtle: #F2EFE8;
  --gate-ink: #1C1D20;
  --gate-secondary: #5E5A53;
  --gate-muted: #8A847A;
  --gate-border: rgba(28, 29, 32, 0.11);
  --gate-border-strong: rgba(28, 29, 32, 0.22);
  --gate-accent: #B84A39;
  --gate-accent-hover: #9E3C2D;
  --gate-accent-soft: rgba(184, 74, 57, 0.10);
  --gate-danger: #B83A2D;
  --gate-danger-bg: rgba(184, 58, 45, 0.08);
  --gate-danger-border: rgba(184, 58, 45, 0.28);
  --gate-shadow: 0 24px 60px -24px rgba(23, 22, 20, 0.16), 0 1px 2px rgba(23, 22, 20, 0.05);

  position: fixed;
  inset: 0;
  z-index: 9999;
  min-height: 100vh;
  min-height: 100dvh;
  width: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 72px 20px 40px;
  background: var(--gate-bg);
  color: var(--gate-ink);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB',
    'Microsoft YaHei', sans-serif;
}

:global(.dark) .jd-gate-screen,
:global([data-theme='dark']) .jd-gate-screen {
  --gate-bg: #0E0F11;
  --gate-surface: #16171A;
  --gate-subtle: #1E2025;
  --gate-ink: #F3EFE6;
  --gate-secondary: #B1ABA0;
  --gate-muted: #827D74;
  --gate-border: rgba(243, 239, 230, 0.12);
  --gate-border-strong: rgba(243, 239, 230, 0.24);
  --gate-accent: #D9624F;
  --gate-accent-hover: #E87461;
  --gate-accent-soft: rgba(217, 98, 79, 0.15);
  --gate-danger: #F07A68;
  --gate-danger-bg: rgba(240, 122, 104, 0.12);
  --gate-danger-border: rgba(240, 122, 104, 0.34);
  --gate-shadow: 0 28px 70px -24px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(243, 239, 230, 0.05);
}

.jd-gate-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  background-image: radial-gradient(circle at 18% 15%, var(--gate-accent-soft), transparent 42%),
    radial-gradient(circle at 82% 85%, var(--gate-accent-soft), transparent 45%);
  opacity: 0.7;
}

.jd-gate-topbar {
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

.jd-gate-topbar-right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.jd-gate-pill-btn {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--gate-border);
  background: var(--gate-surface);
  color: var(--gate-ink);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.jd-gate-pill-btn:hover {
  border-color: var(--gate-border-strong);
  transform: translateY(-1px);
}

.jd-gate-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--gate-accent);
}

.jd-gate-card {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 448px;
  background: var(--gate-surface);
  border: 1px solid var(--gate-border);
  border-radius: 22px;
  padding: 36px 32px 28px;
  box-shadow: var(--gate-shadow);
}

.jd-gate-card.is-shaking {
  animation: jd-gate-shake 0.34s ease;
}

@keyframes jd-gate-shake {
  0%,
  100% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(-5px);
  }
  40% {
    transform: translateX(5px);
  }
  60% {
    transform: translateX(-3px);
  }
  80% {
    transform: translateX(3px);
  }
}

.jd-gate-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 26px;
}

.jd-gate-seal-wrap {
  margin-bottom: 16px;
}

.jd-gate-eyebrow {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--gate-accent-soft);
  color: var(--gate-accent);
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin-bottom: 14px;
}

.jd-gate-title {
  margin: 0 0 10px;
  font-family: 'Instrument Serif', 'Noto Serif SC', 'Songti SC', Georgia, serif;
  font-size: 25px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--gate-ink);
}

.jd-gate-subtitle {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--gate-secondary);
  max-width: 340px;
}

.jd-gate-checking {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 24px 0 14px;
  color: var(--gate-secondary);
  font-size: 14px;
}

.jd-gate-spinner {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid var(--gate-border-strong);
  border-top-color: var(--gate-accent);
  animation: jd-gate-spin 0.75s linear infinite;
}

@keyframes jd-gate-spin {
  to {
    transform: rotate(360deg);
  }
}

.jd-gate-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.jd-gate-label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--gate-secondary);
  margin-bottom: 6px;
}

.jd-gate-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.jd-gate-input {
  width: 100%;
  height: 48px;
  padding: 0 46px 0 15px;
  border-radius: 12px;
  border: 1px solid var(--gate-border-strong);
  background: var(--gate-subtle);
  color: var(--gate-ink);
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.jd-gate-input::placeholder {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif;
  font-size: 14px;
  color: var(--gate-muted);
}

.jd-gate-input:focus {
  border-color: var(--gate-accent);
  background: var(--gate-surface);
  box-shadow: 0 0 0 3px var(--gate-accent-soft);
}

.jd-gate-eye-btn {
  position: absolute;
  right: 6px;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: var(--gate-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.jd-gate-eye-btn:hover {
  color: var(--gate-ink);
  background: var(--gate-border);
}

.jd-gate-error {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--gate-danger-border);
  background: var(--gate-danger-bg);
  color: var(--gate-danger);
  font-size: 13px;
  line-height: 1.45;
  font-weight: 500;
}

.jd-gate-submit {
  height: 48px;
  width: 100%;
  border: none;
  border-radius: 12px;
  background: var(--gate-accent);
  color: #ffffff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.15s ease, opacity 0.2s ease;
}

.jd-gate-submit:hover:not(:disabled) {
  background: var(--gate-accent-hover);
  transform: translateY(-1px);
}

.jd-gate-submit:disabled {
  opacity: 0.7;
  cursor: wait;
}

.jd-gate-hint {
  margin: 2px 0 0;
  text-align: center;
  font-size: 12px;
  color: var(--gate-muted);
}

.jd-gate-footer {
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid var(--gate-border);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 14px;
  font-size: 13px;
}

.jd-gate-link {
  color: var(--gate-secondary);
  text-decoration: none;
  font-weight: 500;
}

.jd-gate-link:hover {
  color: var(--gate-accent);
}

.jd-gate-link.is-accent {
  color: var(--gate-accent);
}

.jd-gate-link.is-accent:hover {
  text-decoration: underline;
}

.jd-gate-colophon {
  position: relative;
  z-index: 2;
  margin-top: 20px;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  color: var(--gate-muted);
  letter-spacing: 0.04em;
  text-align: center;
}

@media (max-width: 480px) {
  .jd-gate-screen {
    padding: 68px 16px 28px;
  }

  .jd-gate-topbar {
    top: 14px;
    padding: 0 14px;
  }

  .jd-gate-card {
    padding: 28px 22px 24px;
    border-radius: 18px;
  }

  .jd-gate-title {
    font-size: 21px;
  }

  .jd-gate-footer {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}
</style>
