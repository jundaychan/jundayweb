#!/usr/bin/env node
/**
 * sync-from-obsidian.mjs — Obsidian（第一信源 SSOT）→ jundayweb 单向发布同步管线
 *
 * 特性：
 * 1. 零外部依赖（纯 Node ESM），确定性、幂等、可审计；
 * 2. 扫描 OBSIDIAN_VAULT_PATH（默认 /Users/junday/Documents/junday-wiki）中 publish: true 的笔记；
 * 3. 动态读取 functions/_middleware.ts 与 docs/.vitepress/config.ts 强校验 gate 门控与搜索隔离；
 * 4. 将 Obsidian 原生 Callout（> [!info] 等）无损编译为 VitePress ::: 容器（跳过代码块）；
 * 5. 安全解析 [[WikiLink]]：已发布且符合隐私域边界→站内链接；跨隔离域/公开链私享→降级纯文本；私有笔记→剥离双链保纯文本；
 * 6. 保留 VitePress 全部合法 YAML frontmatter（含嵌套 hero/features），剥离仅 Obsidian 内部使用的出版元字段；
 * 7. 严格保护 docs/digest/、docs/public/、docs/.vitepress/，绝不触碰；
 * 8. 保留目标文件中既有的 <!-- BACKLINKS:START -->...<!-- BACKLINKS:END --> 区块占位（减少无谓 diff），由 npm run docs:backlinks 统一重算。
 */

import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DOCS_DIR = path.join(ROOT, 'docs')
const DEFAULT_VAULT = '/Users/junday/Documents/junday-wiki'
const VAULT_DIR = path.resolve(process.env.OBSIDIAN_VAULT_PATH || DEFAULT_VAULT)

const args = new Set(process.argv.slice(2))
const DRY_RUN = args.has('--dry-run')
const STRICT = args.has('--strict')

const SKIP_DIRS = new Set([
  '.git',
  '.obsidian',
  '.trash',
  '.claude',
  '.claudian',
  'node_modules',
  '4Archives',
])

const FORBIDDEN_TARGET_PREFIXES = ['digest/', 'public/', '.vitepress/']
const VALID_GATES = new Set(['public', 'main', 'zhongcao'])
const OBSIDIAN_ONLY_FM_KEYS = new Set([
  'publish',
  'target_path',
  'pillar',
  'gate',
  'route',
  'updated',
  'source_refs',
  'tags',
  'aliases',
  'cssclasses',
  'type',
  'area',
  'status',
])

const VALID_CALLOUTS = new Set([
  'info',
  'tip',
  'warning',
  'danger',
  'details',
  'important',
])

function stripQuotes(val) {
  const s = String(val ?? '').trim()
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1).replace(/\\"/g, '"').replace(/\\'/g, "'")
  }
  return s
}

/**
 * 解析 YAML frontmatter 为顶层块数组（保真保留嵌套结构如 hero/features）
 */
function parseFrontmatter(content) {
  const m = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)
  if (!m) return { hasFm: false, rawFm: '', body: content, data: {}, blocks: [] }

  const rawFm = m[1]
  const body = content.slice(m[0].length)
  const lines = rawFm.split(/\r?\n/)
  const blocks = []
  const data = {}

  let current = null
  for (const line of lines) {
    const topMatch = line.match(/^([A-Za-z0-9_-]+):(.*)$/)
    if (topMatch) {
      if (current) blocks.push(current)
      current = {
        key: topMatch[1],
        firstRest: topMatch[2],
        lines: [line],
      }
      const rawVal = topMatch[2].trim()
      if (rawVal === 'true') data[current.key] = true
      else if (rawVal === 'false') data[current.key] = false
      else if (rawVal !== '') data[current.key] = stripQuotes(rawVal)
      else data[current.key] = ''
    } else if (current) {
      current.lines.push(line)
    } else if (line.trim() !== '') {
      // 保留注释或异常行
      blocks.push({ key: null, firstRest: '', lines: [line] })
    }
  }
  if (current) blocks.push(current)

  return { hasFm: true, rawFm, body, data, blocks }
}

function buildVitePressFrontmatter(blocks) {
  const kept = blocks.filter((b) => !b.key || !OBSIDIAN_ONLY_FM_KEYS.has(b.key))
  if (kept.length === 0) return ''
  const out = kept.flatMap((b) => b.lines).join('\n').trimEnd()
  if (!out) return ''
  return `---\n${out}\n---\n\n`
}

function loadSecurityRules() {
  const mwPath = path.join(ROOT, 'functions', '_middleware.ts')
  const cfgPath = path.join(ROOT, 'docs', '.vitepress', 'config.ts')
  const mw = fs.readFileSync(mwPath, 'utf8')
  const cfg = fs.readFileSync(cfgPath, 'utf8')

  // 从 config.ts search._render 提取排除目录
  const excludedDirs = new Set()
  const renderBlock = cfg.match(/_render\s*\([\s\S]*?\n\s*\},/)
  if (renderBlock) {
    for (const m of renderBlock[0].matchAll(/env\.relativePath\.startsWith\('([^']+)'\)/g)) {
      excludedDirs.add(m[1])
    }
  }

  // 从 functions/_middleware.ts 提取受保护页面目录前缀与独立精确路由
  const mainFnMatch = mw.match(/function isProtectedPagePath[\s\S]*?\n\}/)
  const mainPrefixes = new Set()
  const mainExactRoutes = new Set()
  if (mainFnMatch) {
    for (const m of mainFnMatch[0].matchAll(/normalizedPath\.startsWith\('\/([^'/]+)\/'\)/g)) {
      mainPrefixes.add(`${m[1]}/`)
    }
    for (const m of mainFnMatch[0].matchAll(/normalizedPath === '(\/[^']+)'/g)) {
      if (!m[1].endsWith('.html')) mainExactRoutes.add(m[1])
    }
  }

  const zcFnMatch = mw.match(/function isZhongcaoPagePath[\s\S]*?\n\}/)
  const zcPrefixes = new Set()
  if (zcFnMatch) {
    for (const m of zcFnMatch[0].matchAll(/normalizedPath\.startsWith\('\/([^'/]+)\/'\)/g)) {
      zcPrefixes.add(`${m[1]}/`)
    }
  }

  return { excludedDirs, mainPrefixes, mainExactRoutes, zcPrefixes }
}

function walkVault(dir, out = []) {
  let entries
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true })
  } catch {
    return out
  }
  entries.sort((a, b) => a.name.localeCompare(b.name))
  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walkVault(full, out)
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(full)
    }
  }
  return out
}

function targetPathToRoute(targetPath) {
  const norm = targetPath.replace(/\\/g, '/')
  if (norm === 'index.md') return '/'
  if (norm.endsWith('/index.md')) return '/' + norm.slice(0, -'index.md'.length)
  return '/' + norm.slice(0, -'.md'.length)
}

/**
 * 将 Obsidian 原生 Callout 块（> [!type] title）编译为 VitePress ::: 容器
 * 严格跳过 fenced code block，避免误改示例代码
 */
function convertCalloutsToContainers(body) {
  const lines = body.split(/\r?\n/)
  const out = []
  let inCode = false
  let codeFence = ''
  let converted = 0

  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    const fenceMatch = line.match(/^(\s*)(`{3,}|~{3,})/)
    if (fenceMatch) {
      const marker = fenceMatch[2]
      if (!inCode) {
        inCode = true
        codeFence = marker[0].repeat(marker.length)
      } else if (marker.startsWith(codeFence[0]) && marker.length >= codeFence.length) {
        inCode = false
        codeFence = ''
      }
      out.push(line)
      i++
      continue
    }

    if (!inCode) {
      // 匹配顶层 Callout 起始行：> [!info] 可选标题 或 > [!details]- 可选标题
      const cm = line.match(/^>\s*\[!(info|tip|warning|danger|details|important)\]([+-])?(?:[ \t]+(.*))?$/i)
      if (cm) {
        const type = cm[1].toLowerCase()
        const title = (cm[3] || '').trim()
        // 收集紧随其后的连续引用行（必须以 > 开头）
        const inner = []
        let j = i + 1
        while (j < lines.length && /^>/.test(lines[j])) {
          // 剥离前导 "> " 或 ">"
          inner.push(lines[j].replace(/^> ?/, ''))
          j++
        }
        // 打开容器行（若无 title 则不加尾部空格）
        out.push(title ? `::: ${type} ${title}` : `::: ${type}`)
        // 若内容内部嵌套了另一个 Callout，递归转换
        const convertedInner = convertCalloutsToContainers(inner.join('\n'))
        converted += convertedInner.count
        if (inner.length > 0) {
          out.push(convertedInner.text)
        }
        out.push(':::')
        converted++
        i = j
        continue
      }
    }

    out.push(line)
    i++
  }

  return { text: out.join('\n'), count: converted }
}

/**
 * 解析单行正文中的 [[WikiLink]]（严格跳过行内代码 `...` / ``...``）
 */
function convertWikiLinksInLine(line, selfDoc, resolver, stats, warnings) {
  let out = ''
  let i = 0
  const n = line.length
  while (i < n) {
    // 跳过行内代码 span（支持任意长度反引号）
    if (line[i] === '`') {
      let tickLen = 0
      while (i + tickLen < n && line[i + tickLen] === '`') tickLen++
      const closeIdx = line.indexOf('`'.repeat(tickLen), i + tickLen)
      if (closeIdx !== -1) {
        out += line.slice(i, closeIdx + tickLen)
        i = closeIdx + tickLen
        continue
      }
      out += line.slice(i, i + tickLen)
      i += tickLen
      continue
    }

    // 匹配 ![[...]] 或 [[...]]
    const isBang = line[i] === '!' && i + 2 < n && line[i + 1] === '[' && line[i + 2] === '['
    const isOpen = line[i] === '[' && i + 1 < n && line[i + 1] === '['
    if (isBang || isOpen) {
      const start = isBang ? i + 3 : i + 2
      const closeIdx = line.indexOf(']]', start)
      if (closeIdx !== -1) {
        const rawInner = line.slice(start, closeIdx)
        if (!rawInner.includes('\n')) {
          const full = line.slice(i, closeIdx + 2)
          if (isBang) {
            warnings.push(`[EMBED] ${selfDoc.relVault}: 发现未托管附件嵌入 ${full}`)
            out += full
            i = closeIdx + 2
            continue
          }

          // 支持表格内转义管道符 \| 或普通 |
          let pipeIdx = -1
          let pipeLen = 1
          const escapedPipe = rawInner.indexOf('\\|')
          const plainPipe = rawInner.indexOf('|')
          if (escapedPipe !== -1 && (plainPipe === -1 || escapedPipe < plainPipe)) {
            pipeIdx = escapedPipe
            pipeLen = 2
          } else {
            pipeIdx = plainPipe
          }

          const targetPart = (pipeIdx >= 0 ? rawInner.slice(0, pipeIdx) : rawInner).trim()
          const aliasPart = pipeIdx >= 0 ? rawInner.slice(pipeIdx + pipeLen).trim() : ''
          const hashIdx = targetPart.indexOf('#')
          const pathPart = (hashIdx >= 0 ? targetPart.slice(0, hashIdx) : targetPart).trim()
          const hashPart = hashIdx >= 0 ? targetPart.slice(hashIdx) : ''
          const anchorLabel = hashPart.length > 1 ? hashPart.slice(1).replace(/^\^/, '') : ''

          // 同页锚点链接：[[#锚点]] / [[#锚点|显示文本]]
          if (!pathPart && hashPart) {
            const label = aliasPart || anchorLabel
            stats.wikiResolved++
            stats.wikiWithAnchor++
            out += `[${label}](${hashPart})`
            i = closeIdx + 2
            continue
          }

          const baseLabel = pathPart.split('/').pop().replace(/\.md$/i, '')
          const fallbackText = aliasPart || anchorLabel || baseLabel

          const targetDoc = resolver(pathPart)
          if (!targetDoc) {
            stats.wikiUnpublished++
            out += fallbackText
            i = closeIdx + 2
            continue
          }

          // 隐私域隔离边界检查
          // 公开页允许链接既有独立 HTML 入口页（与 build-backlinks.mjs 及线上现状一致），
          // 严禁公开页指向私享 Markdown 正文或任何跨隔离域（zhongcao）正文！
          const selfGate = selfDoc.gate
          const targetGate = targetDoc.gate
          const allowed =
            targetGate === 'public' ||
            selfGate === targetGate ||
            (selfGate === 'public' && targetGate === 'main' && targetDoc.isStandalone === true)

          if (!allowed) {
            stats.wikiBlockedByGate++
            warnings.push(
              `[GATE_DOWNGRADE] ${selfDoc.targetPath} (${selfGate}) -> ${targetDoc.targetPath || targetDoc.route} (${targetGate}${targetDoc.isStandalone ? ', standalone' : ''}) 降级为纯文本`,
            )
            out += fallbackText
            i = closeIdx + 2
            continue
          }

          stats.wikiResolved++
          if (targetDoc.isStandalone) stats.wikiStandaloneResolved++
          if (hashPart) stats.wikiWithAnchor++
          out += `[${fallbackText}](${targetDoc.route}${hashPart})`
          i = closeIdx + 2
          continue
        }
      }
    }

    out += line[i]
    i++
  }
  return out
}

/**
 * 解析并安全转换正文中的 [[WikiLink]] / [[path#anchor|alias]]
 * 逐行精确跳过 fenced code block（含嵌套 4 反引号块）、<script>/<style> 与行内代码
 */
function convertWikiLinks(body, selfDoc, resolver, stats, warnings) {
  const lines = body.split(/\r?\n/)
  const out = []
  let inCode = false
  let codeChar = ''
  let codeLen = 0
  let inRawTag = ''

  for (const line of lines) {
    if (!inRawTag) {
      const fenceMatch = line.match(/^(\s*)(`{3,}|~{3,})/)
      if (fenceMatch) {
        const marker = fenceMatch[2]
        if (!inCode) {
          inCode = true
          codeChar = marker[0]
          codeLen = marker.length
        } else if (marker[0] === codeChar && marker.length >= codeLen && line.slice(fenceMatch[0].length).trim() === '') {
          inCode = false
          codeChar = ''
          codeLen = 0
        }
        out.push(line)
        continue
      }
    }

    if (inCode) {
      out.push(line)
      continue
    }

    // 处理多行 <script> / <style> 区块
    if (inRawTag) {
      if (new RegExp(`</${inRawTag}\\s*>`, 'i').test(line)) {
        inRawTag = ''
      }
      out.push(line)
      continue
    }
    const openRaw = line.match(/<(script|style)\b[^>]*>/i)
    if (openRaw) {
      const tag = openRaw[1].toLowerCase()
      if (!new RegExp(`</${tag}\\s*>`, 'i').test(line)) {
        inRawTag = tag
      }
      out.push(line)
      continue
    }

    out.push(convertWikiLinksInLine(line, selfDoc, resolver, stats, warnings))
  }

  return out.join('\n')
}

function stripBacklinks(content) {
  return content.replace(/\n*<!-- BACKLINKS:START -->[\s\S]*?<!-- BACKLINKS:END -->\n*/g, '\n\n')
}

function normalizeTail(s) {
  return s.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n'
}

function main() {
  if (!fs.existsSync(VAULT_DIR)) {
    console.error(`[sync-from-obsidian] ERROR: Vault 不存在: ${VAULT_DIR}`)
    process.exit(1)
  }

  const security = loadSecurityRules()
  const allMdFiles = walkVault(VAULT_DIR)
  const published = []
  const standaloneCards = []
  const errors = []
  const warnings = []

  const seenTargets = new Map()
  const seenStandaloneRoutes = new Map()

  for (const absPath of allMdFiles) {
    const raw = fs.readFileSync(absPath, 'utf8')
    const fm = parseFrontmatter(raw)
    if (!fm.hasFm) continue

    const relVault = path.relative(VAULT_DIR, absPath).split(path.sep).join('/')

    // 收集独立 HTML 入口卡（publish: false + standalone_route）
    if (fm.data.publish !== true) {
      const standaloneRoute = String(fm.data.standalone_route || '').trim()
      if (!standaloneRoute) continue
      if (!standaloneRoute.startsWith('/') || standaloneRoute.startsWith('//') || standaloneRoute.includes('..')) {
        errors.push(`[INVALID_STANDALONE_ROUTE] ${relVault}: 非法 standalone_route="${standaloneRoute}"`)
        continue
      }
      const stGate = String(fm.data.gate || '').trim()
      if (!VALID_GATES.has(stGate)) {
        errors.push(`[INVALID_STANDALONE_GATE] ${relVault}: 非法 gate="${stGate}"（必须是 public|main|zhongcao）`)
        continue
      }
      const normRoute = standaloneRoute.replace(/\/+$/, '').toLowerCase() || '/'
      const isProtectedExact = security.mainExactRoutes.has(normRoute)
      if (stGate === 'main' && !isProtectedExact) {
        errors.push(`[STANDALONE_GATE_MISMATCH] ${relVault}: gate=main 但 standalone_route="${standaloneRoute}" 不在 _middleware.ts 受保护精确名单中`)
      }
      if (stGate === 'public' && isProtectedExact) {
        errors.push(`[STANDALONE_GATE_MISMATCH] ${relVault}: gate=public 但 standalone_route="${standaloneRoute}" 位于 _middleware.ts 受保护精确名单中`)
      }
      if (seenStandaloneRoutes.has(normRoute)) {
        errors.push(
          `[DUPLICATE_STANDALONE_ROUTE] standalone_route="${standaloneRoute}" 冲突: ${seenStandaloneRoutes.get(normRoute)} vs ${relVault}`,
        )
        continue
      }
      seenStandaloneRoutes.set(normRoute, relVault)
      standaloneCards.push({
        absPath,
        relVault,
        targetPath: '',
        route: standaloneRoute,
        gate: stGate,
        pillar: String(fm.data.pillar || ''),
        isStandalone: true,
      })
      continue
    }

    const rawTarget = String(fm.data.target_path || '').trim().replace(/\\/g, '/')
    const gate = String(fm.data.gate || '').trim()

    if (!rawTarget) {
      errors.push(`[MISSING_TARGET] ${relVault}: publish: true 必须声明 target_path`)
      continue
    }
    if (rawTarget.startsWith('/') || rawTarget.includes('..') || !rawTarget.endsWith('.md')) {
      errors.push(`[INVALID_TARGET] ${relVault}: 非法 target_path="${rawTarget}"`)
      continue
    }
    if (FORBIDDEN_TARGET_PREFIXES.some((p) => rawTarget.startsWith(p))) {
      errors.push(`[FORBIDDEN_TARGET] ${relVault}: 禁止写入保护目录 "${rawTarget}"`)
      continue
    }
    if (!VALID_GATES.has(gate)) {
      errors.push(`[INVALID_GATE] ${relVault}: 非法 gate="${gate}"（必须是 public|main|zhongcao）`)
      continue
    }
    if (seenTargets.has(rawTarget)) {
      errors.push(
        `[DUPLICATE_TARGET] target_path="${rawTarget}" 冲突: ${seenTargets.get(rawTarget)} vs ${relVault}`,
      )
      continue
    }
    seenTargets.set(rawTarget, relVault)

    // 门控与搜索排除规则交叉强校验
    const inExcludedSearch = [...security.excludedDirs].some((d) => rawTarget.startsWith(d))
    const inMainGate = [...security.mainPrefixes].some((p) => rawTarget.startsWith(p))
    const inZcGate = [...security.zcPrefixes].some((p) => rawTarget.startsWith(p))

    if (gate === 'main') {
      if (!inMainGate) {
        errors.push(`[GATE_MISMATCH] ${relVault}: gate=main 但 target_path="${rawTarget}" 不在 _middleware.ts 受保护前缀中`)
      }
      if (!inExcludedSearch) {
        errors.push(`[SEARCH_LEAK] ${relVault}: gate=main 但 target_path="${rawTarget}" 未在 config.ts search._render 排除！`)
      }
    } else if (gate === 'zhongcao') {
      if (!inZcGate) {
        errors.push(`[GATE_MISMATCH] ${relVault}: gate=zhongcao 但 target_path="${rawTarget}" 不在 zhongcao 独立域受保护前缀中`)
      }
      if (!inExcludedSearch) {
        errors.push(`[SEARCH_LEAK] ${relVault}: gate=zhongcao 但 target_path="${rawTarget}" 未在 config.ts search._render 排除！`)
      }
    } else if (gate === 'public') {
      if (inMainGate || inZcGate) {
        errors.push(`[GATE_MISMATCH] ${relVault}: gate=public 但 target_path="${rawTarget}" 位于私享门控目录内！`)
      }
    }

    const route = fm.data.route ? String(fm.data.route).trim() : targetPathToRoute(rawTarget)
    published.push({
      absPath,
      relVault,
      targetPath: rawTarget,
      route,
      gate,
      pillar: String(fm.data.pillar || ''),
      isStandalone: false,
      fmBlocks: fm.blocks,
      body: fm.body,
    })
  }

  if (errors.length > 0) {
    console.error(`[sync-from-obsidian] 发现 ${errors.length} 个致命校验错误，已中止：`)
    for (const e of errors) console.error('  ', e)
    process.exit(1)
  }

  // 构建 WikiLink 解析表（已发布文档 + 独立 HTML 入口卡）
  const byVaultPath = new Map()
  const byRoute = new Map()
  const byBasename = new Map()
  const basenameCounts = new Map()

  for (const doc of [...published, ...standaloneCards]) {
    const noExt = doc.relVault.replace(/\.md$/i, '')
    byVaultPath.set(noExt, doc)
    byVaultPath.set(doc.relVault, doc)
    byRoute.set(doc.route, doc)
    const noSlash = doc.route.replace(/\/$/, '')
    if (noSlash) byRoute.set(noSlash, doc)
    if (doc.route.endsWith('/') && doc.route.length > 1) {
      byRoute.set(`${doc.route}index`, doc)
    }
    const base = path.basename(noExt)
    basenameCounts.set(base, (basenameCounts.get(base) || 0) + 1)
    byBasename.set(base, doc)
  }

  function resolveWiki(rawRef) {
    const clean = rawRef.replace(/\\/g, '/').replace(/^\.\//, '').replace(/\.md$/i, '')
    if (byVaultPath.has(clean)) return byVaultPath.get(clean)
    if (byRoute.has(clean)) return byRoute.get(clean)
    if (byRoute.has('/' + clean)) return byRoute.get('/' + clean)
    const base = path.basename(clean)
    if (basenameCounts.get(base) === 1 && byBasename.has(base)) return byBasename.get(base)
    return null
  }

  const stats = {
    vaultPath: VAULT_DIR,
    mode: DRY_RUN ? 'dry-run' : 'write',
    totalVaultMdScanned: allMdFiles.length,
    publishedFound: published.length,
    standaloneCardsIndexed: standaloneCards.length,
    skippedUnpublished: allMdFiles.length - published.length,
    filesWritten: 0,
    filesUnchanged: 0,
    calloutsConverted: 0,
    wikiResolved: 0,
    wikiStandaloneResolved: 0,
    wikiWithAnchor: 0,
    wikiUnpublished: 0,
    wikiBlockedByGate: 0,
    byGate: { public: 0, main: 0, zhongcao: 0 },
    excludedSearchDirs: [...security.excludedDirs].sort(),
    warnings: 0,
  }

  for (const doc of published) {
    stats.byGate[doc.gate]++
    const vpFm = buildVitePressFrontmatter(doc.fmBlocks)
    // 1. 剥离万一误留在 Obsidian 的 backlinks 块
    let body = stripBacklinks(doc.body)
    // 2. Callout → ::: 容器
    const co = convertCalloutsToContainers(body)
    body = co.text
    stats.calloutsConverted += co.count
    // 3. 安全转换 [[WikiLink]]
    body = convertWikiLinks(body, doc, resolveWiki, stats, warnings)

    const compiledBody = body.replace(/^\r?\n+/, '')
    const compiled = normalizeTail(vpFm + compiledBody)

    const destPath = path.join(DOCS_DIR, doc.targetPath)
    let unchanged = false
    if (fs.existsSync(destPath)) {
      const existing = fs.readFileSync(destPath, 'utf8')
      // 忽略既有 BACKLINKS 块比较，避免覆盖未重算前的纯文本零改动文件
      const existingNorm = normalizeTail(stripBacklinks(existing))
      if (existingNorm === compiled) {
        unchanged = true
      } else {
        // 如果目标已有 backlinks 区块且正文有变化，写入纯净稿，后续由 npm run docs:backlinks 重建
        unchanged = false
      }
    }

    if (unchanged) {
      stats.filesUnchanged++
    } else {
      stats.filesWritten++
      if (!DRY_RUN) {
        fs.mkdirSync(path.dirname(destPath), { recursive: true })
        fs.writeFileSync(destPath, compiled, 'utf8')
      }
    }
  }

  stats.warnings = warnings.length
  if (warnings.length > 0) {
    console.warn(`[sync-from-obsidian] Warnings (${warnings.length}):`)
    for (const w of warnings.slice(0, 30)) console.warn('  ', w)
    if (warnings.length > 30) console.warn(`  ... (+${warnings.length - 30} more)`)
  }

  console.log('[sync-from-obsidian] Summary:', JSON.stringify(stats, null, 2))

  if (STRICT && warnings.length > 0) {
    const gateWarnings = warnings.filter((w) => w.startsWith('[GATE_DOWNGRADE]'))
    if (gateWarnings.length > 0) {
      console.error(`[sync-from-obsidian] STRICT: 检测到 ${gateWarnings.length} 个跨门控降级警告`)
      process.exit(1)
    }
  }
}

main()
