import { reactive } from 'vue'

/**
 * 前端密码门控工具与共享状态
 * - 线上优先与 Cloudflare Pages Functions 边缘端点 /_gate/* 通信（HttpOnly Cookie 真鉴权）
 * - 本地 dev / preview 无边缘中间件时，自动降级为 Web Crypto SHA-256 摘要校验（绝不含明文密码）
 */

const EXPECTED_PASSWORD_HASH =
  'c57a6d4b7e81be4d7882f75ce1cc623bf75abfdb31237bef4da43a6253d957dc'
const FALLBACK_TOKEN =
  'ebd8c51e4970c97055786c400a64071ac4b99675f4cdef226c6ceecdc77b2902'
const LOCAL_FALLBACK_KEY = 'junday_gate_fallback_v1'

export interface GateState {
  checked: boolean
  checking: boolean
  unlocked: boolean
  edge: boolean
  modalOpen: boolean
  pendingPath: string
}

export const gateState = reactive<GateState>({
  checked: false,
  checking: false,
  unlocked: false,
  edge: true,
  modalOpen: false,
  pendingPath: '/content/',
})

export const zhongcaoGateState = reactive<GateState>({
  checked: false,
  checking: false,
  unlocked: false,
  edge: true,
  modalOpen: false,
  pendingPath: '/zhongcao/',
})

export function isZhongcaoRoute(rawPath: string): boolean {
  const p = normalizeRoutePath(rawPath)
  return p === '/zhongcao' || p === '/zhongcao.html' || p.startsWith('/zhongcao/')
}

export function normalizeRoutePath(rawPath: string): string {
  const pathOnly = rawPath.split('?')[0].split('#')[0]
  let decoded = pathOnly
  try {
    decoded = decodeURIComponent(pathOnly)
  } catch {
    decoded = pathOnly
  }
  return decoded.replace(/\/{2,}/g, '/').toLowerCase()
}

export function isProtectedContentRoute(rawPath: string): boolean {
  const p = normalizeRoutePath(rawPath)
  return (
    p === '/content' ||
    p === '/content.html' ||
    p.startsWith('/content/') ||
    p === '/strategy' ||
    p === '/strategy.html' ||
    p.startsWith('/strategy/') ||
    p === '/brand' ||
    p === '/brand.html' ||
    p.startsWith('/brand/') ||
    p === '/selection' ||
    p === '/selection.html' ||
    p.startsWith('/selection/') ||
    p === '/consumer' ||
    p === '/consumer.html' ||
    p.startsWith('/consumer/')
  )
}

export function isAnyProtectedRoute(rawPath: string): boolean {
  const p = normalizeRoutePath(rawPath)
  return (
    p === '/content' ||
    p === '/content.html' ||
    p.startsWith('/content/') ||
    p === '/content-science' ||
    p === '/content-science.html' ||
    p.startsWith('/content-science/') ||
    p === '/strategy' ||
    p === '/strategy.html' ||
    p.startsWith('/strategy/') ||
    p === '/min-profit-model' ||
    p === '/min-profit-model.html' ||
    p.startsWith('/min-profit-model/') ||
    p === '/product-selection' ||
    p === '/product-selection.html' ||
    p.startsWith('/product-selection/') ||
    p === '/selection' ||
    p === '/selection.html' ||
    p.startsWith('/selection/') ||
    p === '/consumer' ||
    p === '/consumer.html' ||
    p.startsWith('/consumer/') ||
    p === '/brand' ||
    p === '/brand.html' ||
    p.startsWith('/brand/') ||
    p === '/ai-native-org' ||
    p === '/ai-native-org.html' ||
    p.startsWith('/ai-native-org/') ||
    p === '/ai-company-evolution' ||
    p === '/ai-company-evolution.html' ||
    p.startsWith('/ai-company-evolution/') ||
    p === '/ai-consumer-brand' ||
    p === '/ai-consumer-brand.html' ||
    p.startsWith('/ai-consumer-brand/') ||
    p === '/ai-product-launch' ||
    p === '/ai-product-launch.html' ||
    p.startsWith('/ai-product-launch/')
  )
}

export function sanitizeInternalPath(raw: string, fallback = '/content/'): string {
  const trimmed = (raw || '').trim()
  if (!trimmed.startsWith('/')) return fallback
  if (trimmed.startsWith('//') || trimmed.startsWith('/\\')) return fallback
  if (/[\r\n\0]/.test(trimmed)) return fallback
  if (trimmed.toLowerCase().startsWith('/_gate')) return fallback
  return trimmed
}

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input)
  const digest = await crypto.subtle.digest('SHA-256', data)
  const bytes = new Uint8Array(digest)
  let hex = ''
  for (let i = 0; i < bytes.length; i++) {
    hex += bytes[i].toString(16).padStart(2, '0')
  }
  return hex
}

function readLocalFallbackUnlocked(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return (
      window.sessionStorage.getItem(LOCAL_FALLBACK_KEY) === FALLBACK_TOKEN ||
      window.localStorage.getItem(LOCAL_FALLBACK_KEY) === FALLBACK_TOKEN
    )
  } catch {
    return false
  }
}

function writeLocalFallbackUnlocked(unlocked: boolean) {
  if (typeof window === 'undefined') return
  try {
    if (unlocked) {
      window.sessionStorage.setItem(LOCAL_FALLBACK_KEY, FALLBACK_TOKEN)
      window.localStorage.setItem(LOCAL_FALLBACK_KEY, FALLBACK_TOKEN)
    } else {
      window.sessionStorage.removeItem(LOCAL_FALLBACK_KEY)
      window.localStorage.removeItem(LOCAL_FALLBACK_KEY)
    }
  } catch {
    // 忽略隐私模式存储限制
  }
}

let inFlightCheck: Promise<{ unlocked: boolean; edge: boolean }> | null = null

export async function checkGateStatus(force = false): Promise<{
  unlocked: boolean
  edge: boolean
}> {
  if (typeof window === 'undefined') {
    return { unlocked: false, edge: true }
  }
  if (!force && gateState.checked) {
    return { unlocked: gateState.unlocked, edge: gateState.edge }
  }
  if (inFlightCheck) return inFlightCheck

  gateState.checking = true
  inFlightCheck = (async () => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 3500)
    try {
      const res = await fetch('/_gate/status', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      })
      window.clearTimeout(timer)
      const contentType = (res.headers.get('content-type') || '').toLowerCase()
      if (res.ok && contentType.includes('application/json')) {
        const data = (await res.json()) as { unlocked?: boolean; edge?: boolean }
        if (data && data.edge === true) {
          gateState.edge = true
          gateState.unlocked = Boolean(data.unlocked)
          gateState.checked = true
          return { unlocked: gateState.unlocked, edge: true }
        }
      }
    } catch {
      window.clearTimeout(timer)
    }

    // 边缘端点不可用（如本地 dev / preview），降级到本地 SHA-256 令牌状态
    gateState.edge = false
    gateState.unlocked = readLocalFallbackUnlocked()
    gateState.checked = true
    return { unlocked: gateState.unlocked, edge: false }
  })().finally(() => {
    gateState.checking = false
    inFlightCheck = null
  })

  return inFlightCheck
}

export async function unlockGate(
  password: string,
  nextPath: string,
): Promise<{
  ok: boolean
  edge: boolean
  redirect: string
  error?: string
}> {
  const safeNext = sanitizeInternalPath(nextPath, '/content/')
  if (!password) {
    return { ok: false, edge: gateState.edge, redirect: safeNext, error: '请输入访问密码' }
  }

  try {
    const res = await fetch('/_gate/unlock', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Requested-With': 'fetch',
      },
      body: JSON.stringify({ password, next: safeNext }),
    })

    const contentType = (res.headers.get('content-type') || '').toLowerCase()
    if (contentType.includes('application/json')) {
      const data = (await res.json()) as {
        ok?: boolean
        redirect?: string
        error?: string
      }
      if (res.ok && data.ok) {
        gateState.edge = true
        gateState.unlocked = true
        gateState.checked = true
        return {
          ok: true,
          edge: true,
          redirect: sanitizeInternalPath(data.redirect || safeNext, safeNext),
        }
      }
      if (res.status === 401) {
        return {
          ok: false,
          edge: true,
          redirect: safeNext,
          error: data.error || '访问密码不正确，请重试',
        }
      }
    }
  } catch {
    // 边缘不可达，走本地降级校验
  }

  // 本地静态预览兜底（仅比对 SHA-256 摘要，绝无明文密码）
  const providedHash = await sha256Hex(password)
  if (providedHash === EXPECTED_PASSWORD_HASH) {
    writeLocalFallbackUnlocked(true)
    gateState.edge = false
    gateState.unlocked = true
    gateState.checked = true
    return { ok: true, edge: false, redirect: safeNext }
  }

  return {
    ok: false,
    edge: false,
    redirect: safeNext,
    error: '访问密码不正确，请重试',
  }
}

export async function logoutGate(): Promise<void> {
  writeLocalFallbackUnlocked(false)
  gateState.unlocked = false
  gateState.checked = true
  try {
    await fetch('/_gate/logout', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        Accept: 'application/json',
        'X-Requested-With': 'fetch',
      },
    })
  } catch {
    // 忽略本地预览无端点错误
  }
}

let inFlightZhongcaoCheck: Promise<{ unlocked: boolean; edge: boolean }> | null = null

export async function checkZhongcaoGateStatus(force = false): Promise<{
  unlocked: boolean
  edge: boolean
}> {
  if (typeof window === 'undefined') {
    return { unlocked: false, edge: true }
  }
  if (!force && zhongcaoGateState.checked) {
    return { unlocked: zhongcaoGateState.unlocked, edge: zhongcaoGateState.edge }
  }
  if (inFlightZhongcaoCheck) return inFlightZhongcaoCheck

  zhongcaoGateState.checking = true
  inFlightZhongcaoCheck = (async () => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 3500)
    try {
      const res = await fetch('/_gate/zhongcao-status', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      })
      window.clearTimeout(timer)
      const contentType = (res.headers.get('content-type') || '').toLowerCase()
      if (res.ok && contentType.includes('application/json')) {
        const data = (await res.json()) as { unlocked?: boolean; edge?: boolean }
        if (data && data.edge === true) {
          zhongcaoGateState.edge = true
          zhongcaoGateState.unlocked = Boolean(data.unlocked)
          zhongcaoGateState.checked = true
          return { unlocked: zhongcaoGateState.unlocked, edge: true }
        }
      }
    } catch {
      window.clearTimeout(timer)
    }

    // 独立加密域前端严禁内置任何口令或摘要，无边缘服务时保持未解锁态
    zhongcaoGateState.edge = false
    zhongcaoGateState.unlocked = false
    zhongcaoGateState.checked = true
    return { unlocked: false, edge: false }
  })().finally(() => {
    zhongcaoGateState.checking = false
    inFlightZhongcaoCheck = null
  })

  return inFlightZhongcaoCheck
}

export async function unlockZhongcaoGate(
  password: string,
  nextPath: string,
): Promise<{
  ok: boolean
  edge: boolean
  redirect: string
  error?: string
}> {
  const safeNext = sanitizeInternalPath(nextPath, '/zhongcao/')
  if (!password) {
    return {
      ok: false,
      edge: zhongcaoGateState.edge,
      redirect: safeNext,
      error: '请输入种草实训专属访问密码',
    }
  }

  try {
    const res = await fetch('/_gate/zhongcao-unlock', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Requested-With': 'fetch',
      },
      body: JSON.stringify({ password, next: safeNext }),
    })

    const contentType = (res.headers.get('content-type') || '').toLowerCase()
    if (contentType.includes('application/json')) {
      const data = (await res.json()) as {
        ok?: boolean
        redirect?: string
        error?: string
      }
      if (res.ok && data.ok) {
        zhongcaoGateState.edge = true
        zhongcaoGateState.unlocked = true
        zhongcaoGateState.checked = true
        return {
          ok: true,
          edge: true,
          redirect: sanitizeInternalPath(data.redirect || safeNext, '/zhongcao/'),
        }
      }
      if (res.status === 401 || res.status === 403) {
        return {
          ok: false,
          edge: true,
          redirect: safeNext,
          error: data.error || '种草实训访问密码不正确，请重试',
        }
      }
    }
  } catch {
    // 边缘不可达
  }

  return {
    ok: false,
    edge: false,
    redirect: safeNext,
    error: '独立边缘鉴权服务暂不可达，请在线上环境验证解锁',
  }
}

export async function logoutZhongcaoGate(): Promise<void> {
  zhongcaoGateState.unlocked = false
  zhongcaoGateState.checked = true
  try {
    await fetch('/_gate/zhongcao-logout', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        Accept: 'application/json',
        'X-Requested-With': 'fetch',
      },
    })
  } catch {
    // 忽略本地预览无端点错误
  }
}
