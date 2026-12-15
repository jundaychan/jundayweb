import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import {
  checkGateStatus,
  gateState,
  isProtectedContentRoute,
  normalizeRoutePath,
  sanitizeInternalPath,
} from './gateAuth'
import './style.css'

const STANDALONE_STATIC_PAGE_RE =
  /^\/(methodology|product-selection|min-profit-model|content-science|ai-native-org|ai-company-evolution|ai-consumer-brand|ai-product-launch)(\.html)?\/?$/i

export function isStandaloneStaticPage(rawPath: string): boolean {
  if (!rawPath) return false
  let pathname = rawPath
  if (/^https?:\/\//i.test(rawPath)) {
    try {
      const u = new URL(rawPath)
      if (typeof window !== 'undefined' && u.origin !== window.location.origin) {
        return false
      }
      pathname = u.pathname
    } catch {
      return false
    }
  }
  const p = normalizeRoutePath(pathname)
  return STANDALONE_STATIC_PAGE_RE.test(p)
}

const theme: Theme = {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ router }) {
    if (typeof window === 'undefined') return

    // 避免 VitePress usePrefetch 在未解锁公开页对受边缘 401 保护的五大私享柱 chunk 发起投机预取产生控制台噪音
    const head = document.head as HTMLHeadElement & { __jdPrefetchGuard?: boolean }
    if (head && !head.__jdPrefetchGuard) {
      head.__jdPrefetchGuard = true
      const origAppendChild = head.appendChild.bind(head)
      head.appendChild = ((node: Node) => {
        if (
          !gateState.unlocked &&
          node instanceof HTMLLinkElement &&
          node.rel === 'prefetch' &&
          /\/assets\/(?:chunks\/)?(?:content|strategy|brand|selection|consumer)[_-]/i.test(
            node.getAttribute('href') || '',
          )
        ) {
          return node
        }
        return origAppendChild(node)
      }) as typeof head.appendChild
    }

    const prevHook = router.onBeforeRouteChange
    router.onBeforeRouteChange = async (to: string) => {
      if (prevHook) {
        const prevResult = await prevHook(to)
        if (prevResult === false) return false
      }

      if (isStandaloneStaticPage(to)) {
        window.location.assign(to)
        return false
      }

      if (!isProtectedContentRoute(to)) {
        gateState.modalOpen = false
        return true
      }

      const status = await checkGateStatus()
      if (status.unlocked) {
        gateState.modalOpen = false
        return true
      }

      // 拦截未授权的 SPA 导航，避免 VitePress 预取被边缘 401 阻断的 /assets/content_*.js
      gateState.pendingPath = sanitizeInternalPath(to, '/content/')
      gateState.modalOpen = true
      return false
    }
  },
}

export default theme
