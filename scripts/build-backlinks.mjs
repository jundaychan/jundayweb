#!/usr/bin/env node
/**
 * build-backlinks.mjs — junday.net 全站确定性双向概念链接网构建器
 *
 * 功能：
 * 1. 扫描 docs/ 下 180 篇核心知识库文档 + 3 个独立互动引擎页，建立规范路由与支柱元数据；
 * 2. 剥离既有 BACKLINKS 区块、代码块与底部机械上下篇导航条，精准提取正文真实概念内链；
 * 3. 构建全站双向图谱（正向出链 outbound + 反向引用 inbound），跨支柱优先排序；
 * 4. 严格遵循隐私边界：公开 AI 研究页不渲染指向私享 Markdown 文档的链接（防 401 预取与搜索泄露）；
 * 5. 幂等注入严格 0 空行的 .jd-backlinks HTML 卡片，置于底部阅读导航条之前。
 */

import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DOCS_DIR = path.join(ROOT, 'docs')

const TARGET_DIRS = [
  'selection',
  'consumer',
  'brand',
  'strategy',
  'content',
  'guide',
  'models',
  'prompts',
  'tools',
  'agent-skills',
  'mcp',
  'rag',
  'workflow',
  'agent-guide',
  'agent-harness',
  'ai-landing',
  'ai-org',
  'ecommerce',
]

const TARGET_FILES = ['roadmap.md']

const STANDALONE_PAGES = [
  {
    route: '/methodology',
    title: '全景方法论 · 从 0 到 10 亿：AI 驱动消费品 7 步全景方法论',
    pillar: { id: 'methodology', label: '全景方法论', isPrivate: false },
    isStandalone: true,
  },
  {
    route: '/product-selection',
    title: '选品量化体检引擎（30秒互动算账台）',
    pillar: { id: 'selection', label: '选品与爆品', isPrivate: true },
    isStandalone: true,
  },
  {
    route: '/min-profit-model',
    title: '企业最小盈利模型（一句话互动自测器）',
    pillar: { id: 'strategy', label: '战略研究', isPrivate: true },
    isStandalone: true,
  },
  {
    route: '/content-science',
    title: '内容营销科学交互总控台',
    pillar: { id: 'content', label: '内容科学', isPrivate: true },
    isStandalone: true,
  },
  {
    route: '/ai-native-org',
    title: 'AI Native 组织、电商与软件公司全景深度报告（私享）',
    pillar: { id: 'ai', label: 'AI 组织报告', isPrivate: true },
    isStandalone: true,
  },
  {
    route: '/ai-company-evolution',
    title: '小公司 AI 时代进化五律：草蛇灰线实证版总纲（私享）',
    pillar: { id: 'ai', label: 'AI 组织报告', isPrivate: true },
    isStandalone: true,
  },
  {
    route: '/ai-consumer-brand',
    title: '用 AI 重做一遍消费品公司：5–8 人打穿小池塘的全链路总纲（私享）',
    pillar: { id: 'ai', label: 'AI 组织报告', isPrivate: true },
    isStandalone: true,
  },
  {
    route: '/ai-product-launch',
    title: '消费品项目级研发与极速上新全路径：四道生死门控（私享）',
    pillar: { id: 'ai', label: 'AI 组织报告', isPrivate: true },
    isStandalone: true,
  },
]

const PILLAR_ORDER = {
  methodology: 0,
  consumer: 1,
  selection: 2,
  brand: 3,
  strategy: 4,
  content: 5,
  ai: 6,
}

const MAX_OUTBOUND = 10
const MAX_INBOUND = 12

function getPillar(route) {
  if (route === '/methodology') {
    return { id: 'methodology', label: '全景方法论', isPrivate: false }
  }
  if (route === '/min-profit-model' || route.startsWith('/strategy/')) {
    return { id: 'strategy', label: '战略研究', isPrivate: true }
  }
  if (route === '/product-selection' || route.startsWith('/selection/')) {
    return { id: 'selection', label: '选品与爆品', isPrivate: true }
  }
  if (route.startsWith('/consumer/')) {
    return { id: 'consumer', label: '消费者研究', isPrivate: true }
  }
  if (route === '/content-science' || route.startsWith('/content/')) {
    return { id: 'content', label: '内容科学', isPrivate: true }
  }
  if (route.startsWith('/brand/')) {
    return { id: 'brand', label: '品牌研究', isPrivate: true }
  }
  if (
    route === '/ai-native-org' ||
    route === '/ai-company-evolution' ||
    route === '/ai-consumer-brand' ||
    route === '/ai-product-launch'
  ) {
    return { id: 'ai', label: 'AI 组织报告', isPrivate: true }
  }
  if (route.startsWith('/ai-org/')) {
    return { id: 'ai', label: 'AI 研究', isPrivate: false }
  }
  return { id: 'ai', label: 'AI 研究', isPrivate: false }
}

function walkMarkdown(dirPath) {
  const results = []
  if (!fs.existsSync(dirPath)) return results
  const entries = fs.readdirSync(dirPath, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name)
  )
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue
    const fullPath = path.join(dirPath, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkMarkdown(fullPath))
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(fullPath)
    }
  }
  return results
}

function collectDocFiles() {
  const files = []
  for (const dir of TARGET_DIRS) {
    files.push(...walkMarkdown(path.join(DOCS_DIR, dir)))
  }
  for (const file of TARGET_FILES) {
    const fullPath = path.join(DOCS_DIR, file)
    if (fs.existsSync(fullPath)) files.push(fullPath)
  }
  return files.sort((a, b) => a.localeCompare(b))
}

function filePathToRoute(absPath) {
  const rel = path.relative(DOCS_DIR, absPath).split(path.sep).join('/')
  if (rel === 'index.md') return '/'
  if (rel.endsWith('/index.md')) {
    return '/' + rel.slice(0, -'index.md'.length)
  }
  return '/' + rel.slice(0, -'.md'.length)
}

function cleanTitle(raw) {
  return raw
    .replace(/<[^>]+>/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function parseFrontmatterAndTitle(content, fallbackRoute) {
  let layout = 'doc'
  let fmTitle = ''
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)
  if (fmMatch) {
    const fm = fmMatch[1]
    const layoutMatch = fm.match(/^layout:\s*([^\r\n]+)/m)
    if (layoutMatch) {
      layout = layoutMatch[1].trim().replace(/^['"]|['"]$/g, '')
    }
    const titleMatch = fm.match(/^title:\s*(.+)$/m)
    if (titleMatch) {
      fmTitle = titleMatch[1].trim().replace(/^['"]|['"]$/g, '')
    }
  }

  let h1Title = ''
  const bodyNoFm = fmMatch ? content.slice(fmMatch[0].length) : content
  const bodyNoCode = bodyNoFm.replace(/```[\s\S]*?```/g, '')
  const h1Match = bodyNoCode.match(/^#\s+(.+)$/m)
  if (h1Match) {
    h1Title = h1Match[1].trim()
  }

  let title = cleanTitle(fmTitle || h1Title || fallbackRoute)
  if (fallbackRoute === '/guide/') {
    title = 'AI 商业指南总览（01 · AI 研究）'
  }
  return { layout, title }
}

function stripExistingBacklinks(content) {
  return content.replace(
    /\n*<!-- BACKLINKS:START -->[\s\S]*?<!-- BACKLINKS:END -->\n*/g,
    '\n\n'
  )
}

/**
 * 识别并拆分文末的「闭环阅读导航条」（HTML 导航 div 或 Markdown 底部导航行）
 * 返回 { bodyPart, footerNavPart }
 */
function splitFooterNav(content) {
  const trimmed = content.trimEnd()

  // 模式 1：末尾是一个以 </div> 结尾的底部导航容器
  if (trimmed.endsWith('</div>')) {
    const divTagRe = /<\/?div\b[^>]*>/gi
    const tokens = []
    let m
    while ((m = divTagRe.exec(trimmed)) !== null) {
      tokens.push({
        isClose: m[0].startsWith('</'),
        index: m.index,
        end: m.index + m[0].length,
        raw: m[0],
      })
    }
    // 从末尾向前匹配最外层闭合 </div> 对应的起始 <div ...>
    let depth = 0
    let startIdx = -1
    for (let i = tokens.length - 1; i >= 0; i--) {
      if (tokens[i].isClose) {
        depth++
      } else {
        depth--
        if (depth === 0) {
          startIdx = tokens[i].index
          break
        }
      }
    }
    if (startIdx !== -1) {
      const candidate = trimmed.slice(startIdx)
      const isNavStyle =
        /<div\s+style="[^"]*margin:\s*2[0-9]px\s+0/i.test(candidate) ||
        /display:\s*flex/i.test(candidate)
      const hasNavKeywords =
        /(上一篇|下一篇|上一要素|下一要素|专栏总览|返回交互总控台|继续阅读|← |→<\/a>|去测 23 要素|最小盈利模型计算器)/.test(
          candidate
        )
      const isReasonableSize = candidate.length <= 1600 && !/<svg\b/i.test(candidate)
      if (isNavStyle && hasNavKeywords && isReasonableSize) {
        let before = trimmed.slice(0, startIdx).trimEnd()
        let navBlock = candidate
        // 如果导航 div 前面紧跟着一条孤立分割线 ---，把分割线也归到 footerNavPart
        if (/\n---$/.test(before)) {
          before = before.replace(/\n---$/, '').trimEnd()
          navBlock = '---\n\n' + navBlock
        }
        return { bodyPart: before, footerNavPart: navBlock }
      }
    }
  }

  // 模式 2：末尾是纯 Markdown 底部导航行（如 **阅读导航** — ... 或 [← 上一篇]...）
  const lines = trimmed.split('\n')
  const lastLine = lines[lines.length - 1].trim()
  const isMdFooterNav =
    /^(\*\*阅读导航\*\*|\*\*继续阅读\*\*|\[←\s*(上一篇|返回)|←\s*\[|\[上一篇)/.test(lastLine) ||
    (/(上一篇|下一篇|返回交互总控台|返回总览)/.test(lastLine) &&
      /(·|\||—)/.test(lastLine) &&
      lastLine.length <= 260)

  if (isMdFooterNav) {
    let splitLineIdx = lines.length - 1
    // 跳过紧邻的空行与孤立分割线 ---
    let probe = splitLineIdx - 1
    while (probe >= 0 && lines[probe].trim() === '') probe--
    if (probe >= 0 && lines[probe].trim() === '---') {
      splitLineIdx = probe
    }
    const before = lines.slice(0, splitLineIdx).join('\n').trimEnd()
    const navBlock = lines.slice(splitLineIdx).join('\n').trim()
    return { bodyPart: before, footerNavPart: navBlock }
  }

  return { bodyPart: trimmed, footerNavPart: '' }
}

function buildRouteResolver(nodesByRoute) {
  const aliasMap = new Map()
  for (const route of nodesByRoute.keys()) {
    aliasMap.set(route, route)
    if (route.endsWith('/') && route.length > 1) {
      const noSlash = route.slice(0, -1)
      aliasMap.set(noSlash, route)
      aliasMap.set(`${route}index`, route)
      aliasMap.set(`${route}index.html`, route)
    } else if (route !== '/') {
      aliasMap.set(`${route}/`, route)
      aliasMap.set(`${route}.html`, route)
    }
  }

  return function resolveLink(rawHref) {
    if (!rawHref || typeof rawHref !== 'string') return null
    let href = rawHref.trim()
    if (!href.startsWith('/') || href.startsWith('//')) return null
    href = href.split('#')[0].split('?')[0].trim()
    if (!href || href === '/') return null
    href = href.replace(/\.html$/i, '')
    if (aliasMap.has(href)) return aliasMap.get(href)
    return null
  }
}

function extractBodyLinks(bodyPart, selfRoute, resolveLink) {
  let clean = bodyPart
  // 去掉 frontmatter
  clean = clean.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '')
  // 去掉 fenced code blocks
  clean = clean.replace(/```[\s\S]*?```/g, '')
  clean = clean.replace(/~~~[\s\S]*?~~~/g, '')
  // 去掉 style/script
  clean = clean.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
  clean = clean.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
  // 去掉行内代码
  clean = clean.replace(/`[^`\n]+`/g, '')

  const seen = new Set()
  const ordered = []

  // 同时按文档中出现位置收集 Markdown 链接和 HTML <a> 链接
  const matches = []
  const mdRe = /(?<!!)\[[^\]\n]+\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g
  let m
  while ((m = mdRe.exec(clean)) !== null) {
    matches.push({ index: m.index, href: m[1] })
  }
  const htmlRe = /<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi
  while ((m = htmlRe.exec(clean)) !== null) {
    matches.push({ index: m.index, href: m[1] })
  }

  matches.sort((a, b) => a.index - b.index)

  for (const item of matches) {
    const target = resolveLink(item.href)
    if (!target || target === selfRoute || seen.has(target)) continue
    seen.add(target)
    ordered.push(target)
  }

  return ordered
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\{\{/g, '&#123;&#123;')
    .replace(/\}\}/g, '&#125;&#125;')
}

function sortTargetsForDoc(routes, selfNode, nodesByRoute, preserveOrderWithinGroup = false) {
  const indexMap = new Map(routes.map((r, i) => [r, i]))
  return [...routes].sort((a, b) => {
    const nodeA = nodesByRoute.get(a)
    const nodeB = nodesByRoute.get(b)
    const crossA = nodeA.pillar.id !== selfNode.pillar.id ? 0 : 1
    const crossB = nodeB.pillar.id !== selfNode.pillar.id ? 0 : 1
    if (crossA !== crossB) return crossA - crossB

    if (preserveOrderWithinGroup) {
      return indexMap.get(a) - indexMap.get(b)
    }
    const pOrderA = PILLAR_ORDER[nodeA.pillar.id] ?? 99
    const pOrderB = PILLAR_ORDER[nodeB.pillar.id] ?? 99
    if (pOrderA !== pOrderB) return pOrderA - pOrderB
    return a.localeCompare(b)
  })
}

function renderChip(node) {
  const href = escapeHtml(node.route)
  const pillar = escapeHtml(node.pillar.label)
  const name = escapeHtml(node.title)
  const standaloneAttrs = node.isStandalone ? ' rel="external" target="_self"' : ''
  return `<a class="jd-backlink-chip" href="${href}"${standaloneAttrs}><span class="jd-backlink-pillar">${pillar}</span><span class="jd-backlink-name">${name}</span></a>`
}

function renderBacklinksBlock(outboundNodes, inboundNodes) {
  const hasOut = outboundNodes.length > 0
  const hasIn = inboundNodes.length > 0
  if (!hasOut && !hasIn) return ''

  const gridClass =
    hasOut && hasIn ? 'jd-backlinks-grid' : 'jd-backlinks-grid jd-backlinks-grid--single'

  const lines = [
    '<!-- BACKLINKS:START -->',
    '<section class="jd-backlinks" aria-label="概念双向链接网">',
    '<div class="jd-backlinks-head">',
    '<span class="jd-backlinks-kicker">CONCEPT GRAPH · 双向链接网</span>',
    '<h3 class="jd-backlinks-title">概念延伸与反向引用</h3>',
    '</div>',
    `<div class="${gridClass}">`,
  ]

  if (hasOut) {
    lines.push('<div class="jd-backlinks-col">')
    lines.push(
      `<div class="jd-backlinks-col-title">本文提到的核心概念 <span class="jd-backlinks-count">${outboundNodes.length}</span></div>`
    )
    lines.push('<div class="jd-backlinks-chips">')
    for (const node of outboundNodes) {
      lines.push(renderChip(node))
    }
    lines.push('</div>')
    lines.push('</div>')
  }

  if (hasIn) {
    lines.push('<div class="jd-backlinks-col">')
    lines.push(
      `<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">${inboundNodes.length}</span></div>`
    )
    lines.push('<div class="jd-backlinks-chips">')
    for (const node of inboundNodes) {
      lines.push(renderChip(node))
    }
    lines.push('</div>')
    lines.push('</div>')
  }

  lines.push('</div>')
  lines.push('</section>')
  lines.push('<!-- BACKLINKS:END -->')

  // 严格断言 0 空行
  for (const line of lines) {
    if (line.trim() === '') {
      throw new Error('Invariant violation: empty line inside BACKLINKS HTML block')
    }
  }

  return lines.join('\n')
}

function main() {
  const files = collectDocFiles()
  const nodesByRoute = new Map()
  const docs = []

  for (const sp of STANDALONE_PAGES) {
    nodesByRoute.set(sp.route, sp)
  }

  for (const absPath of files) {
    const raw = fs.readFileSync(absPath, 'utf8')
    const route = filePathToRoute(absPath)
    const { layout, title } = parseFrontmatterAndTitle(raw, route)
    const pillar = getPillar(route)
    const cleaned = stripExistingBacklinks(raw)
    const { bodyPart, footerNavPart } = splitFooterNav(cleaned)

    const node = {
      absPath,
      relPath: path.relative(ROOT, absPath).split(path.sep).join('/'),
      route,
      layout,
      title,
      pillar,
      isStandalone: false,
      raw,
      bodyPart,
      footerNavPart,
    }
    nodesByRoute.set(route, node)
    docs.push(node)
  }

  const resolveLink = buildRouteResolver(nodesByRoute)

  // 提取全站正向出链并反推入链
  const outboundMap = new Map()
  const inboundMap = new Map()
  for (const route of nodesByRoute.keys()) {
    outboundMap.set(route, [])
    inboundMap.set(route, [])
  }

  let totalEdges = 0
  let crossPillarEdges = 0

  for (const doc of docs) {
    const links = extractBodyLinks(doc.bodyPart, doc.route, resolveLink)
    outboundMap.set(doc.route, links)
    for (const targetRoute of links) {
      totalEdges++
      const targetNode = nodesByRoute.get(targetRoute)
      if (targetNode.pillar.id !== doc.pillar.id) {
        crossPillarEdges++
      }
      inboundMap.get(targetRoute).push(doc.route)
    }
  }

  let docsWithInbound = 0
  let docsInjected = 0
  let filesModified = 0
  let visibleCrossPillarEdges = 0

  for (const doc of docs) {
    const rawOut = outboundMap.get(doc.route) || []
    const rawIn = inboundMap.get(doc.route) || []
    if (rawIn.length > 0) docsWithInbound++

    // layout: home 门户页不注入正文卡片
    if (doc.layout === 'home') continue

    // 隐私边界过滤：公开 AI 研究页绝不渲染指向私享 Markdown 文档的链接（防未登录 401 预取与搜索索引泄露）
    const isPublicDoc = !doc.pillar.isPrivate
    const filteredOut = rawOut.filter((r) => {
      const target = nodesByRoute.get(r)
      if (!isPublicDoc) return true
      return !target.pillar.isPrivate || target.isStandalone
    })
    const filteredIn = rawIn.filter((r) => {
      const source = nodesByRoute.get(r)
      if (!isPublicDoc) return true
      return !source.pillar.isPrivate
    })

    const sortedOutRoutes = sortTargetsForDoc(filteredOut, doc, nodesByRoute, true).slice(
      0,
      MAX_OUTBOUND
    )
    const sortedInRoutes = sortTargetsForDoc(filteredIn, doc, nodesByRoute, false).slice(
      0,
      MAX_INBOUND
    )

    const outboundNodes = sortedOutRoutes.map((r) => nodesByRoute.get(r))
    const inboundNodes = sortedInRoutes.map((r) => nodesByRoute.get(r))

    for (const n of outboundNodes) {
      if (n.pillar.id !== doc.pillar.id) visibleCrossPillarEdges++
    }

    const block = renderBacklinksBlock(outboundNodes, inboundNodes)
    if (block) docsInjected++

    let nextContent = doc.bodyPart.trimEnd()
    if (block) {
      nextContent += '\n\n' + block
    }
    if (doc.footerNavPart) {
      nextContent += '\n\n' + doc.footerNavPart.trimEnd()
    }
    nextContent += '\n'

    if (nextContent !== doc.raw) {
      fs.writeFileSync(doc.absPath, nextContent, 'utf8')
      filesModified++
    }
  }

  const summary = {
    totalDocsScanned: docs.length,
    standaloneTargets: STANDALONE_PAGES.length,
    totalDirectedEdges: totalEdges,
    crossPillarEdges,
    visibleCrossPillarOutEdges: visibleCrossPillarEdges,
    docsWithInbound,
    docsInjected,
    filesModified,
  }
  console.log('[build-backlinks] Done:', JSON.stringify(summary, null, 2))
}

main()
