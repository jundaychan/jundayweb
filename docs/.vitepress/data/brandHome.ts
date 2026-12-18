/**
 * Junday 品牌官网（junday.net）内容配置文件
 *
 * 定位：以 AI 驱动的消费品创新公司（五种长期底层能力 × 六大核心支柱）
 * 六大核心支柱：01 AI 研究 · 02 战略研究 · 03 选品与爆品 · 04 消费者研究 · 05 内容科学 · 06 品牌研究
 */

export interface BrandMeta {
  brandName: string
  domain: string
  eyebrow: string
  issueLabel: string
  heroTitle: string
  heroLead: string
  githubUrl: string
  githubHandle: string
  email: string
  showWechatQr: boolean
  wechatId: string
  wechatQrUrl: string
  wechatQrSrc: string
  copyright: string
}

export type CorePillarId =
  | 'all'
  | 'ai-research'
  | 'strategy'
  | 'selection'
  | 'consumer'
  | 'content-science'
  | 'brand'

export interface NowItem {
  code: string
  pillarId: Exclude<CorePillarId, 'all'>
  title: string
  detail: string
  href: string
  badge?: string
  useRouter?: boolean
}

export interface LongTermCapabilityItem {
  number: string
  enLabel: string
  title: string
  description: string
  pillarTag: string
  targetPillar: CorePillarId
  targetHref?: string
}

export interface PillarFilterTab {
  id: CorePillarId
  code?: string
  label: string
  count: number
}

export type WorkVisualId =
  | 'guide'
  | 'content-science'
  | 'xuanpin'
  | 'mpm'
  | 'consumer'
  | 'workflow'
  | 'brand'

export interface WorkItem {
  index: string
  pillarId: Exclude<CorePillarId, 'all'>
  pillarBadge: string
  title: string
  category: string
  status: string
  year: string
  visualId: WorkVisualId
  summary: string
  tags: string[]
  /** 站内或外部链接；为空时点击展示项目说明抽屉 */
  href?: string
  external?: boolean
  openInNewTab?: boolean
  /** 指向受密码保护的 VitePress 路由（如 /brand/）时启用，避免视口预取 401 */
  useRouter?: boolean
  ctaText: string
  secondaryHref?: string
  secondaryCtaText?: string
  secondaryOpenInNewTab?: boolean
  /** 指向受密码保护的 VitePress 路由（如 /content/、/selection/）时启用，避免视口预取 401 */
  secondaryUseRouter?: boolean
  tertiaryHref?: string
  tertiaryCtaText?: string
  tertiaryOpenInNewTab?: boolean
  tertiaryUseRouter?: boolean
  privateAccess?: boolean
  detailParagraphs?: string[]
}

export interface StatMetricItem {
  code: string
  value?: number
  suffix?: string
  symbol?: string
  label: string
  note: string
}

export interface ToolStackGroup {
  code: string
  title: string
  subtitle: string
  items: { name: string; role: string }[]
}

export interface EssaySection {
  heading?: string
  paragraphs: string[]
}

export interface EssayItem {
  id: string
  issue: string
  category: string
  readTime: string
  date: string
  title: string
  subtitle: string
  excerpt: string
  pullQuote: string
  sections: EssaySection[]
}

export interface TopicItem {
  code: string
  title: string
  description: string
}

export type PhysicsPillStyle =
  | 'terracotta'
  | 'obsidian'
  | 'paper'
  | 'glow'
  | 'charcoal-accent'
  | 'ochre'
  | 'pine'
  | 'serif-paper'
  | 'mono-dark'
  | 'kraft'
  | 'brand-hero'

export interface PhysicsPillItem {
  id: string
  label: string
  sub?: string
  style: PhysicsPillStyle
}

export const brandMeta: BrandMeta = {
  brandName: 'Junday',
  domain: 'junday.net',
  eyebrow: 'AI-DRIVEN CONSUMER INNOVATION · AI 研究 × 战略研究 × 选品与爆品 × 消费者研究 × 内容科学 × 品牌研究',
  issueLabel: 'ISSUE 2026.12 · V6 EDITION',
  heroTitle: '打造以 AI 驱动的消费品创新公司。',
  heroLead:
    '用 AI 实战研究、商业战略模型、消费品选品量化引擎、循证消费者科学、内容营销工程与品牌资产体系，把爆品创新从偶然灵感变成穿越周期的长期复利。',
  githubUrl: 'https://github.com/jundaychan',
  githubHandle: 'github.com/jundaychan',
  email: 'hi@junday.net',
  showWechatQr: true,
  wechatId: '',
  wechatQrUrl: '/wechat-qr.png',
  wechatQrSrc: '/wechat-qr.png',
  copyright: '© 2026 Junday · junday.net',
}

export const nowFocus: {
  label: string
  edition: string
  summary: string
  items: NowItem[]
} = {
  label: 'CORE PILLARS / 六大核心支柱',
  edition: '2026 · DEC',
  summary:
    '全站资产统一收拢为六大核心支柱：AI 研究、战略研究、选品与爆品、消费者研究、内容科学与品牌研究，形成消费品创新完整闭环。',
  items: [
    {
      code: '01',
      pillarId: 'ai-research',
      title: 'AI 研究',
      detail: '73 篇《AI 商业指南》含 12 篇《AI 组织与工具哲学》（含软件公司 & 跨境电商 AI 管理实操）。',
      href: '/guide/',
      badge: '公开免密',
    },
    {
      code: '02',
      pillarId: 'strategy',
      title: '战略研究',
      detail: '23 篇战略与零售经营手册、29 大框架图谱与最小盈利模型互动页。',
      href: '/strategy/',
      badge: '私享密码保护',
      useRouter: true,
    },
    {
      code: '03',
      pillarId: 'selection',
      title: '选品与爆品',
      detail: 'V3.0 正交实证引擎（3 道生死门 × 6 大正交主因子 × 双路线，AUC 1.00）、16 篇手册与工作台。',
      href: '/product-selection',
      badge: 'V3.0 引擎',
    },
    {
      code: '04',
      pillarId: 'consumer',
      title: '消费者研究',
      detail: '12 篇行为心理×定性×定量交叉验证手册、15 概念对照总表与全球循证信源。',
      href: '/consumer/',
      badge: '私享新品',
      useRouter: true,
    },
    {
      code: '05',
      pillarId: 'content-science',
      title: '内容科学',
      detail: '53 篇全图文手册：高维种草科学总纲 × 三层因果分级 × 双平台实证（抖音/小红书）× 对照组 Lift 归因与总控台。',
      href: '/content-science',
      badge: '私享体系',
    },
    {
      code: '06',
      pillarId: 'brand',
      title: '品牌研究',
      detail: '10 篇品牌资产与心智溢价手册、银弹产品延伸与四大经典案例拆解。',
      href: '/brand/',
      badge: '私享体系',
      useRouter: true,
    },
  ],
}

export const longTermCapabilities: LongTermCapabilityItem[] = [
  {
    number: '01',
    enLabel: 'CAPABILITY 01 / DISCOVER DEMAND',
    title: '比竞争对手更早发现需求',
    description:
      '用 V3.0 正交实证引擎替代拍脑袋押宝，抢在红海拥挤前锁定 LTV 复利或首单暴利现金牛的真刚需机会。',
    pillarTag: '选品与爆品',
    targetPillar: 'selection',
  },
  {
    number: '02',
    enLabel: 'CAPABILITY 02 / DEEP CONSUMER INSIGHT',
    title: '比竞争对手更深入地理解消费者',
    description:
      '用「心理底层机制 × 定性洞察 × 低成本定量证伪」三角闭环，看穿顾客「嘴上说的」与「真掏钱买的」之间 20% 鸿沟。',
    pillarTag: '消费者研究',
    targetPillar: 'consumer',
  },
  {
    number: '03',
    enLabel: 'CAPABILITY 03 / BROADER TECH OPTIONS',
    title: '比竞争对手拥有更多解决问题的技术选择',
    description:
      '持续掌握全球最新旗舰模型、Skill / MCP 工具链与多 Agent 编排，让 AI 成为研发、内容与运营的超级杠杆。',
    pillarTag: 'AI 研究',
    targetPillar: 'ai-research',
  },
  {
    number: '04',
    enLabel: 'CAPABILITY 04 / SCIENTIFIC TRUST',
    title: '比竞争对手更科学地表达价值、赢得消费信任',
    description:
      '把爆款玄学拆解为 14 个可命名、可评级、可相乘的科学要素，用外壳吸睛与内核兑现持续沉淀品牌复利。',
    pillarTag: '内容科学 × 品牌研究',
    targetPillar: 'brand',
  },
  {
    number: '05',
    enLabel: 'CAPABILITY 05 / FASTER LEARNING LOOP',
    title: '比竞争对手更快地从成功和失败中学习',
    description:
      '用单单真净利账本、控制变量测新与数据归因把每一次试错沉淀为组织资产，让增长进入自迭代飞轮。',
    pillarTag: '战略研究 × 数据复盘',
    targetPillar: 'strategy',
    targetHref: '/min-profit-model',
  },
]

export const pillarFilterTabs: PillarFilterTab[] = [
  { id: 'all', label: '全部体系', count: 6 },
  { id: 'ai-research', code: '01', label: 'AI 研究', count: 1 },
  { id: 'strategy', code: '02', label: '战略研究', count: 1 },
  { id: 'selection', code: '03', label: '选品与爆品', count: 1 },
  { id: 'consumer', code: '04', label: '消费者研究', count: 1 },
  { id: 'content-science', code: '05', label: '内容科学', count: 1 },
  { id: 'brand', code: '06', label: '品牌研究', count: 1 },
]

export const preloaderGreetings: string[] = [
  'AI 研究',
  '战略研究',
  '选品与爆品',
  '消费者研究',
  '内容科学',
  '品牌研究',
  'Junday',
]

export const scrambleRoles: string[] = [
  'AI 实战研究',
  '商业战略研究',
  '选品与爆品引擎',
  '循证消费者研究',
  '内容营销科学',
  '品牌资产与溢价',
]

export const marqueeText =
  'Junday — AI-Driven Consumer Innovation · AI 研究 · 战略研究 · 选品与爆品 · 消费者研究 · 内容科学 · 品牌研究 —'

export const statMetrics: StatMetricItem[] = [
  {
    code: 'METRIC 01',
    value: 5,
    suffix: '',
    label: '种长期底层能力',
    note: '发现需求 · 理解用户 · 技术选择 · 科学表达 · 快速学习',
  },
  {
    code: 'METRIC 02',
    value: 6,
    suffix: '',
    label: '大核心研究支柱',
    note: '01 AI · 02 战略 · 03 选品 · 04 消费者 · 05 内容 · 06 品牌',
  },
  {
    code: 'METRIC 03',
    value: 145,
    suffix: '',
    label: '张一图讲清概念图解',
    note: '六大支柱与全景总图全覆盖 · 暖米手绘商业信息图 · Cloudflare R2 全球加速',
  },
  {
    code: 'METRIC 04',
    value: 187,
    suffix: '+',
    label: '篇全图文实战手册与工具',
    note: '73 AI · 23 战略 · 16 选品 · 12 消费者 · 53 内容 · 10 品牌 + 4 大互动全景引擎',
  },
]

export const toolStackGroups: ToolStackGroup[] = [
  {
    code: 'STACK 01',
    title: '模型与 Agent 编排',
    subtitle: '将个人判断封装为多角色协作与低成本分流系统',
    items: [
      { name: 'Claude 5.2 / GPT-6.3 / Gemini 4', role: '旗舰推理、长链路交付与 Decision 1 分流' },
      { name: 'DeepSeek-V4 / Kimi K3 / 豆包 2.1', role: '高性价比 API、长文档核对与中文营销语感' },
      { name: 'Skills + MCP + 多 Agent 编排', role: 'Claude Code / Codex / Antigravity / Orca 协同' },
    ],
  },
  {
    code: 'STACK 02',
    title: '选品量化与盈利算账',
    subtitle: '用数学方程在投钱前把风险和真净利算透',
    items: [
      { name: 'Product Selection OS（V3.0 正交实证版）', role: '3 道硬物理生死门 × 6 大不重叠正交主因子 · 11 组离散客观查表 · LTV 复利/首单暴利双路线 · 26 赛道回测 AUC 1.00' },
      { name: 'xuanpin.junday.net 工作台', role: '团队级选品档案库、竞品拆解与冷启动测算' },
      { name: '企业最小盈利模型工具', role: '点线面战略、帕累托分级与高 ROI 原点验证' },
    ],
  },
  {
    code: 'STACK 03',
    title: '内容科学工程与出版',
    subtitle: '把爆款玄学拆成可命名、可测新的科学产能',
    items: [
      { name: '14 要素内容拆解体系', role: '外壳 × 内核双轨、乘法木桶与 60 秒时间轴' },
      { name: 'VitePress + 边缘鉴权架构', role: '53 篇图文知识库、双主题出版与全球边缘加速' },
      { name: '多模态视觉衍生管线', role: 'Nano Banana 3 / 即梦 Seedance / 可灵 4.0 实战' },
    ],
  },
]

export const selectedWorks: WorkItem[] = [
  {
    index: '01',
    pillarId: 'ai-research',
    pillarBadge: '01 · AI 研究',
    title: '《AI 商业指南 × AI 组织与工具哲学》',
    category: '工具即组织哲学 · 4 阶段路线 · 多 Agent 体系',
    status: '公开免密',
    year: '2026.12',
    visualId: 'guide',
    summary:
      '面向消费品创始人与操盘手的 73 篇 AI 实战与组织哲学体系：上接「工具即组织哲学」（12 篇拆解 Orca / T3 Code / Linear / Factory 并覆盖软件公司与跨境电商 AI 管理实操），下接 4 阶段路线、旗舰模型对比、Skills + MCP 与多 Agent 落地。',
    tags: ['AI 组织与工具哲学', '4 阶段学习路线', 'Skills + MCP'],
    href: '/guide/',
    external: false,
    ctaText: '进入 AI 研究指南',
    secondaryHref: '/ai-org/',
    secondaryCtaText: 'AI 组织与工具哲学',
    secondaryOpenInNewTab: false,
    secondaryUseRouter: false,
    tertiaryHref: '/roadmap',
    tertiaryCtaText: '4 阶段学习路线',
    tertiaryOpenInNewTab: false,
    tertiaryUseRouter: false,
  },
  {
    index: '02',
    pillarId: 'strategy',
    pillarBadge: '02 · 战略研究',
    title: '《战略研究与企业最小盈利模型》',
    category: '23 篇经营手册 · 29 大框架 · 零售九阴真经',
    status: '私享密码保护',
    year: '2026.12',
    visualId: 'mpm',
    summary:
      '23 篇战略与零售组织治理手册 + 29 大经营框架图谱 + 企业最小盈利模型互动页：系统拆解点线面战略、S/A/B/C 帕累托算账、分钱激励、股权合伙人、零售 9 大指标、存量二次增长与会员制经济学。',
    tags: ['23 篇战略手册', '零售九阴真经', '最小盈利模型互动页'],
    href: '/min-profit-model',
    external: false,
    openInNewTab: false,
    ctaText: '打开最小盈利模型',
    secondaryHref: '/strategy/',
    secondaryCtaText: '23 篇战略研究知识库',
    secondaryOpenInNewTab: false,
    secondaryUseRouter: true,
    privateAccess: true,
  },
  {
    index: '03',
    pillarId: 'selection',
    pillarBadge: '03 · 选品与爆品',
    title: '《Product Selection OS（V3.0 正交实证版）与爆品产品学》',
    category: '3 道硬物理生死门 × 6 大正交主因子 · 11 组客观查表 · 16 篇双段知识库',
    status: 'V3.0 实证 + 手册',
    year: '2026.12',
    visualId: 'xuanpin',
    summary:
      'Product Selection OS（V3.0 正交实证版）：以 3 道硬物理生死门（含投产安全倍数 M_roi 与 30 万冷启动门）× 6 大不重叠正交主因子 × 11 组离散客观事实查表 × LTV 复利/首单暴利双路线取代主观滑块，26 赛道回测 AUC 1.00；搭配 16 篇选品守门 × 爆品进攻双段知识库与 14 大实战案例。',
    tags: ['V3.0 正交实证引擎', '16 篇选品守门 × 爆品进攻', '26 赛道回测 AUC 1.00'],
    href: '/product-selection',
    external: false,
    openInNewTab: false,
    ctaText: '打开 V3.0 体检台',
    secondaryHref: '/selection/',
    secondaryCtaText: '16 篇选品与爆品知识库',
    secondaryOpenInNewTab: false,
    secondaryUseRouter: true,
    tertiaryHref: 'https://xuanpin.junday.net',
    tertiaryCtaText: 'xuanpin 工作台',
    tertiaryOpenInNewTab: true,
    privateAccess: true,
  },
  {
    index: '04',
    pillarId: 'consumer',
    pillarBadge: '04 · 消费者研究',
    title: '《消费者研究 · 行为心理 × 定性 × 定量交叉验证》',
    category: '12 篇全链路手册 · 12 张新 R2 图 · 15 大概念实测总表',
    status: '私享新品',
    year: '2026.12',
    visualId: 'consumer',
    summary:
      '承接公司底层能力 02「比竞争对手更深地理解消费者」：用大白话打通五感阈限、图式预期、学习记忆、介入度风险、心理账户与 7 段决策路径，配齐全球循证信源与 AI 72 小时低成本定量证伪流水线。',
    tags: ['12 篇消费者手册', '心理×定性×定量', '全球循证信源库'],
    href: '/consumer/',
    external: false,
    openInNewTab: false,
    useRouter: true,
    ctaText: '进入消费者研究专栏',
    secondaryHref: '/consumer/qual-quant-validation',
    secondaryCtaText: '15 概念定性×定量总表',
    secondaryOpenInNewTab: false,
    secondaryUseRouter: true,
    privateAccess: true,
  },
  {
    index: '05',
    pillarId: 'content-science',
    pillarBadge: '05 · 内容科学',
    title: '《内容营销科学 · 14 要素拆解与投放放大体系》',
    category: '高维种草科学 · 三层因果分级 · 双平台实证（抖音/小红书）· 53 篇图文知识库',
    status: '交互总控 + 手册',
    year: '2026.12',
    visualId: 'content-science',
    summary:
      '53 篇全图文实证手册 · 高维种草科学（CEP × JTBD × 反漏斗 × Lift）× 三层因果分级 × 双平台实证（抖音/小红书）：涵盖交互总控台、商业漏斗模拟器、AI 拆解提示词库，以及新品媒体与 KOL 投放、媒体留存、四种促销与抖音直播转化模型。',
    tags: ['高维种草×Lift归因', '三层因果分级', '53 篇图文知识库'],
    href: '/content-science',
    external: false,
    openInNewTab: false,
    ctaText: '进入交互总控台',
    secondaryHref: '/content/',
    secondaryCtaText: '53 篇图文知识库',
    secondaryOpenInNewTab: false,
    secondaryUseRouter: true,
    privateAccess: true,
  },
  {
    index: '06',
    pillarId: 'brand',
    pillarBadge: '06 · 品牌研究',
    title: '《品牌研究 · 长期资产与心智溢价体系》',
    category: '10 篇图文手册 · 10 张 R2 概念图 · 4 大消费品深度拆解',
    status: '私享密码保护',
    year: '2026.12',
    visualId: 'brand',
    summary:
      '从流量爆品跃迁至长期品牌资产的系统手册：深度拆解新品牌定位与高效起名、银弹产品向上延伸、五感营销高毛利定价权、消费预期与兴奋度曲线、私域忠诚度模型，以及 HFP、泡泡玛特、多抓鱼与消费周期四大经典案例。',
    tags: ['10 篇图文手册', '10 张 R2 概念图', '银弹与感官溢价'],
    href: '/brand/',
    external: false,
    openInNewTab: false,
    useRouter: true,
    ctaText: '进入品牌研究专栏',
    secondaryHref: '/brand/case-popmart-and-blindbox',
    secondaryCtaText: '泡泡玛特案例拆解',
    secondaryOpenInNewTab: false,
    secondaryUseRouter: true,
    privateAccess: true,
  },
]

export const featuredEssays: EssayItem[] = [
  {
    id: 'ai-content-marketing-value',
    issue: 'NO. 01',
    category: 'CONTENT SCIENCE',
    readTime: '4 MIN READ',
    date: '2026.12',
    title: 'AI 时代，为什么“内容营销”反而更值钱了？',
    subtitle: '当平庸文字的边际成本趋近于零，真正稀缺的从来不是产量，而是判断力与信任闭环。',
    excerpt:
      '大模型把内容生产的门槛拉到了地板，但泛滥的“正确废话”没有消灭内容营销，反而急剧抬高了真实视角、一线实践与鲜明审美的溢价。',
    pullQuote: '真正贬值的不是内容，而是没有立场、没有体感的工业化套话。',
    sections: [
      {
        paragraphs: [
          '过去两年，几乎每个做营销的人都产生过同一种错觉：既然大模型五秒钟就能生成一篇结构工整的干货文，那“做内容”是不是已经变成了一门彻底内卷、毫无壁垒的生意？',
          '结果恰恰相反。当“正确但平庸的信息”供给量暴涨十倍，用户的注意力并没有变多，防御机制却被彻底激活了。刷屏的“AI 味”长文、千篇一律的“三步法”、没有任何业务血肉的观点汇编，正在让读者迅速产生信息麻木。',
        ],
      },
      {
        heading: '一、供给通货膨胀后，稀缺的是“承担过代价的判断”',
        paragraphs: [
          'AI 擅长总结全网共识，却天生缺乏两种东西：一线真金白银试错后的体感，以及敢于做减法的反共识立场。你可以让模型列举二十条私域运营建议，但它不知道你在具体行业里踩过哪三个坑、为什么宁可放弃 70% 的泛流量也要死磕高客单复购。',
          '当绝大多数账号都在用 AI 批量制造没有体温的拼接内容时，一篇写清了真实决策背景、交代了失败教训、带着清晰逻辑与审美品味的文章，其单位时间所建立的信任密度，反而比五年前高得多。',
        ],
      },
      {
        heading: '二、内容营销正在从“流量漏斗”转向“信用资产”',
        paragraphs: [
          '过去很多企业把内容当成廉价的获客耗材：追热点、凑日更、赌爆款，流量来得快、走得更快。但平台算法永远在变，买量成本只会越来越贵。唯有沉淀在用户心智里的信任结构，能帮你降低每一次成交的沟通摩擦。',
          '真正值钱的内容营销，是把你的商业认知、产品理念与交付案例系统化地公开出来。它像一个全天候运转的复利账户——你半年前写透的一篇行业拆解，今天依然在安静地替你筛选出价值观同频、愿意为专业付费的客户。',
        ],
      },
      {
        heading: '三、用工程思维做内容，守住最关键的 20%',
        paragraphs: [
          '强调真实视角，绝不意味着排斥 AI。高段位的内容操盘手，不会把 AI 当成替代思考的代笔，而是把它当作研究助理和分发引擎：用 Kimi K3 或 GPT-6.3 Astra 交叉验证公开数据、用 Claude Fable 5.2 配合个人文风 Skill 打磨长文结构、再借豆包 2.1、Nano Banana 3 与即梦/可灵将一篇母稿拆解成多平台适配的图文与短视频。',
          '把重复劳动交给系统，把 80% 的精力留给田野调研、一线业务实践和最后一遍定稿的审美把关。AI 拉平了信息的起跑线，却把“真实、克制、有锋芒”的品牌信任溢价推到了前所未有的高度。',
        ],
      },
    ],
  },
  {
    id: 'brand-cold-start-mpm',
    issue: 'NO. 02',
    category: 'PRODUCT & PROFIT',
    readTime: '5 MIN READ',
    date: '2026.11',
    title: '品牌冷启动的真相：先跑通最小盈利模型，再谈声量',
    subtitle: '品牌不是靠预算烧出来的，而是从一个高 ROI 的赚钱原点自然长出来的。',
    excerpt:
      '小团队最致命的幻觉，是在还没跑通单点单位经济模型之前，就急着铺矩阵、做声量、扩产品线。先在极窄切口打出压倒性 ROI，品牌才会成为你的护城河。',
    pullQuote: '如果在一个一百人的小池子里都赚不到钱，把喇叭放大到十万人只会加速失血。',
    sections: [
      {
        paragraphs: [
          '看过太多消费品创业者和小团队的品牌冷启动故事，剧本往往惊人地相似：花几周打磨一套精致的视觉系统，一口气铺开五六个内容平台，顺带设计了从入门款到礼盒装的完整产品矩阵——三个月后，阅读量偶有起色，账上却几乎没有正现金流。',
          '问题出在把“大品牌的果”当成了“小团队的因”。大企业谈品牌声量，是因为它背后已经有经过验证的供应链、渠道和单位经济模型；而冷启动阶段的品牌，最先需要的不是响亮的口号，而是一个能自己造血的最小盈利模型。',
        ],
      },
      {
        heading: '一、先算清最朴素的一笔账：单位经济模型',
        paragraphs: [
          '在讨论任何定位美学之前，创始人必须先回答三个冷静到近乎残酷的问题：谁会为了哪个具体痛点立刻掏钱？交付一次的边际成本和时间消耗是多少？客户用完之后，愿不愿意复购或主动把你推荐给同行？',
          '用帕累托法则审视绝大多数生意，真正贡献 80% 经营毛利的，往往只是 1 到 2 个高度聚焦的 S 级单品或服务。在最小单元里把交付体验做到极致、把毛利结构算到健康，比多开十个不赚钱的引流动作重要一百倍。',
        ],
      },
      {
        heading: '二、点、线、面：克制是小团队最高的增长纪律',
        paragraphs: [
          '商业破局讲究“先打穿一个点，再连成一条线，最后铺开一个面”。所谓“点”，是一个极窄、极锋利的切口——窄到你不需要解释半天，目标客户看一眼就知道“这就是替我解决燃眉之急的方案”。',
          '很多创始人怕切口太窄丢了市场，于是把定位越写越宏大，结果谁都觉得与自己无关。只有当你在那个极窄切口里打出压倒性的 ROI 和口碑，才有资格围绕同一批高信任客户横向延伸产品线，进而自然沉淀出“面”上的品牌心智。',
        ],
      },
      {
        heading: '三、内容是盈利模型的放大器，而不是遮羞布',
        paragraphs: [
          '当你手握一套已经被真实客户、真实交易反复验证过的解法，再去谈内容营销和品牌表达，整个局面会瞬间反转。你的每一篇案例拆解、每一张方法论图表，背后都有实打实的成交结果背书，不再需要靠夸张标题制造焦虑。',
          '先让十个客户因为你的产品或方法赚到钱、省下时间，再把这十个真实故事用克制而优雅的方式讲给十万人听。先把小生意做扎实，再把好口碑放大成品牌——这是我见过最笨，也最穿越周期的冷启动路径。',
        ],
      },
    ],
  },
  {
    id: 'from-ai-tools-to-ai-team',
    issue: 'NO. 03',
    category: 'AI RESEARCH',
    readTime: '5 MIN READ',
    date: '2026.10',
    title: '从“用 AI 工具”到“建 AI 团队”：消费品创新的新杠杆',
    subtitle: '聊天框只能帮你提效 20%，真正改写组织天花板的，是把你的方法论编排成 Agent 团队。',
    excerpt:
      '当你不再把 AI 当成零散的问答工具，而是把需求发现、选品算账、内容拆解与复盘归因封装成协作工作流，团队才能把 80% 的精力还给产品创新与消费者洞察。',
    pullQuote: '未来消费品创新公司的分水岭，不在提示词收藏夹有多满，而在你是否拥有一套替你安静运转的业务编排系统。',
    sections: [
      {
        paragraphs: [
          '如果你观察身边使用 AI 的创业者，会发现一个明显的断层：绝大多数人已经熟练地在聊天框里写文案、做翻译、问建议，但半年过去，他们的业务节奏并没有发生本质变化——只要本人一忙起来，内容停更、调研中断、新品测算半年不更新。',
          '原因很简单：把 AI 当作“问答工具”使用时，人依然是整条流水线里的中央调度器和搬运工。你问一句，它答一句；你复制粘贴到文档，再手动排版、校验、发布。效率确实快了 20%，但你的时间依然和产出死死绑在一起。',
        ],
      },
      {
        heading: '一、单点 Prompt 的天花板，在于无法承接完整链路',
        paragraphs: [
          '真实世界里任何有价值的商业产出，都不是一次对话就能完成的。哪怕只是打磨一款消费品爆品，背后也包含需求发现、竞品拆解、单单真净利测算、14 要素脚本生产、视觉衍生与投放归因一整条链路。',
          '单点提示词只能解决某一个孤立动作，无法沉淀上下文，也无法稳定复现你的质量标准。想突破个人精力的物理上限，必须完成一次角色跃迁：从“亲自拧螺丝的高级工具人”，升级为“设计流程与把控标准的团队负责人”。',
        ],
      },
      {
        heading: '二、把企业方法论封装成 Skill、MCP 与多 Agent 编排',
        paragraphs: [
          '企业最核心的护城河，是你的思考框架、选品纪律与表达标准。把这些原本只存在于脑子里的默会知识，写进跨平台复用的规则文档（Agent Skills）、通过 MCP 协议接入你的资料库与工具链，再借助 Claude Code、Codex、Google Antigravity 或 Orca 把调研、算账、内容拆解与质检拆分成多 Agent 并发协作，高频筛选环节配合 Gemini Decision 1 或 DeepSeek-V4.1-Flash 做低成本分流——一支专属你的“数字团队”就成型了。',
          '这套系统最大的威力不在于炫技，而在于可复用与可持续进化：每一次你纠正了 AI 的一次判断偏差、补充了一条真实复盘经验，整个工作流都会永久记住它，下一次交付自动站在更高的基准线上。',
        ],
      },
      {
        heading: '三、把 80% 的注意力，还给只有“人”能做的事',
        paragraphs: [
          '建 AI 团队的终极目的，不是做一个冷冰冰的自动化机器，恰恰是为了让人重新回到“人”的位置上。当信息检索、资料整理、页面搭建与多格式适配都能以极低成本高质量运转，创始人终于可以把 80% 的稀缺时间，重新投入三件不可替代的事：',
          '第一，在一线消费者中发现真需求，打磨核心爆品；第二，持续训练自己的审美判断与价值表达；第三，从每一次成败中高速复盘，把经验固化成组织资产。技术负责放大杠杆，而你，负责定义方向与品位。',
        ],
      },
    ],
  },
]

export const collaborationTopics: TopicItem[] = [
  {
    code: 'TOPIC 01',
    title: 'AI 研究与 Agent 工作流落地',
    description: '探讨消费品与电商团队如何从单点试用跨入 Skills、MCP 与多 Agent 业务流编排。',
  },
  {
    code: 'TOPIC 02',
    title: '消费品选品量化与爆品算账',
    description: '交流如何用 V3.0 正交实证选品引擎（3 道生死门 × 6 大正交主因子 × 双路线）与最小盈利模型锁定真净利机会。',
  },
  {
    code: 'TOPIC 03',
    title: '内容营销科学体系共建',
    description: '围绕 14 要素拆解、外壳吸睛与内核信任兑现，打造可控制变量复盘的科学内容产能。',
  },
]

export const v3PreloaderWords: string[] = [
  'AI RESEARCH',
  'STRATEGY',
  'PRODUCT SELECTION',
  'CONSUMER SCIENCE',
  'CONTENT SCIENCE',
  'BRAND ASSETS',
  'JUNDAY',
]

export const shockManifestoSegments: { text: string; emphasize?: boolean }[] = [
  { text: '建立一家' },
  { text: '以 AI 驱动的', emphasize: true },
  { text: '消费品创新公司——', emphasize: true },
  { text: '长期竞争力' },
  { text: '建立在' },
  { text: '五种底层能力', emphasize: true },
  { text: '之上。' },
]

export const physicsPills: PhysicsPillItem[] = [
  { id: 'ai-consumer-innovation', label: 'AI 驱动消费品创新', style: 'terracotta' },
  { id: 'pillar-ai-research', label: '01 AI 研究', style: 'obsidian' },
  { id: 'pillar-strategy', label: '02 战略研究', style: 'ochre' },
  { id: 'pillar-selection', label: '03 选品与爆品', style: 'charcoal-accent' },
  { id: 'pillar-consumer', label: '04 消费者研究', style: 'pine' },
  { id: 'pillar-content-science', label: '05 内容科学', style: 'terracotta' },
  { id: 'pillar-brand', label: '06 品牌研究', style: 'obsidian' },
  { id: 'qual-quant', label: '定性 × 定量', style: 'glow' },
  { id: 'five-capabilities', label: '五种长期能力', style: 'serif-paper' },
  { id: 'factors-23', label: '23 要素选品', style: 'paper' },
  { id: 'elements-14', label: '14 要素拆解', style: 'mono-dark' },
  { id: 'silver-bullet', label: '银弹品牌溢价', style: 'ochre' },
  { id: 'mpm', label: '最小盈利模型', style: 'kraft' },
  { id: 'skills-mcp', label: 'Skills + MCP', style: 'obsidian' },
  { id: 'multi-agent', label: '多 Agent 编排', style: 'charcoal-accent' },
  { id: 'junday-net', label: 'junday.net', style: 'brand-hero' },
]
