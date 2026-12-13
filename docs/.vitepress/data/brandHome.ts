/**
 * Junday 个人品牌官网（junday.net）内容配置文件
 *
 * 【维护指引】
 * 后续如需修改文案、替换联系邮箱、补充微信二维码或新增作品/文章，
 * 直接编辑本文件即可，无需修改页面组件代码。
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
  /** 联系邮箱占位：如需替换为您自己的常用邮箱，修改此处即可 */
  email: string
  /** 如需在联系区展示微信二维码，可将 showWechatQr 设为 true 并设置微信号/图片路径 */
  showWechatQr: boolean
  wechatId: string
  wechatQrUrl: string
  wechatQrSrc: string
  copyright: string
}

export interface NowItem {
  code: string
  title: string
  detail: string
}

export interface PillarItem {
  number: string
  enLabel: string
  title: string
  thesis: string
  description: string
  keywords: string[]
}

export type WorkVisualId = 'guide' | 'content-science' | 'xuanpin' | 'mpm' | 'workflow' | 'brand'

export interface WorkItem {
  index: string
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
  ctaText: string
  secondaryHref?: string
  secondaryCtaText?: string
  secondaryOpenInNewTab?: boolean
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
  eyebrow: 'PERSONAL BRAND JOURNAL · CONTENT MARKETING × AI × BRAND',
  issueLabel: 'ISSUE 2026.12 · DIGITAL EDITION',
  heroTitle: '用 AI 重构内容营销，做有复利的个人与商业品牌。',
  heroLead:
    '我是 Junday。长期实践于 AI 工程落地、内容营销体系与品牌增长模型的交叉地带——不追逐转瞬即逝的流量噪音，专注把前沿技术与底层商业逻辑，打磨成可复制的增长系统。',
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
  label: 'NOW / 当期焦点',
  edition: '2026 · DEC',
  summary: '把一线业务中的技术红利与商业洞察，沉淀为可长期运转的内容资产与轻量化产品。',
  items: [
    {
      code: '01',
      title: '内容营销体系',
      detail: '用产品化与工程化方法构建长效信任漏斗，拒绝一次性流量消耗。',
    },
    {
      code: '02',
      title: 'AI Agent 实战',
      detail: '从单点 Prompt 跃迁至 Skills + MCP + 多 Agent 并发编排，重构研究、创作与交付效率。',
    },
    {
      code: '03',
      title: '长期品牌复利',
      detail: '围绕最小盈利模型验证高 ROI 原点，以鲜明审美与观点穿越周期。',
    },
  ],
}

export const editorialPillars: PillarItem[] = [
  {
    number: '01',
    enLabel: 'NO. 01 / CONTENT MARKETING',
    title: '内容营销',
    thesis: '最高杠杆的信任基础设施',
    description:
      '内容不是廉价的流量填充物，而是最高杠杆的信任基础设施。用产品思维和工程化方法做内容，让每一次公开发声都沉淀为可复用的数字资产。',
    keywords: ['信任基建', '长效资产', '产品化内容'],
  },
  {
    number: '02',
    enLabel: 'NO. 02 / APPLIED AI',
    title: 'AI 实战杠杆',
    thesis: '嵌入真实业务流的生产力放大器',
    description:
      'AI 的分水岭不在“会不会聊天”，而在能否嵌入真实业务流——从单点 Prompt 到多 Agent 协同工作流，把个人与小团队的创作、研究和交付效率放大一个量级。',
    keywords: ['Agent 编排', '业务闭环', '十倍杠杆'],
  },
  {
    number: '03',
    enLabel: 'NO. 03 / BRAND & GROWTH',
    title: '品牌与增长模型',
    thesis: '从最小盈利原点长出的复利',
    description:
      '红利会消退、玩法会被抄袭。先用最小盈利模型验证高 ROI 增长原点，再用清晰的审美、观点与产品力，把短期流量沉淀为穿越周期的品牌复利。',
    keywords: ['最小盈利模型', '高 ROI 原点', '审美壁垒'],
  },
]

export const preloaderGreetings: string[] = [
  '你好',
  'Hello',
  'AI × Brand',
  'Junday',
]

export const scrambleRoles: string[] = [
  '内容营销体系',
  'AI Agent 实战',
  '长期主义品牌',
  '独立产品实验',
]

export const marqueeText = 'Junday — Content Marketing · Applied AI · Brand —'

export const statMetrics: StatMetricItem[] = [
  {
    code: 'METRIC 01',
    value: 3,
    suffix: '',
    label: '大核心聚焦领域',
    note: '内容营销 · Applied AI · 品牌复利',
  },
  {
    code: 'METRIC 02',
    value: 200,
    suffix: '+',
    label: '《AI 商业指南》核心概念',
    note: '覆盖路线、Skills、MCP 与企业落地',
  },
  {
    code: 'METRIC 03',
    value: 4,
    suffix: '',
    label: '个已上线商业专题',
    note: 'AI 指南 · 内容科学 · 选品体检 · 盈利模型',
  },
  {
    code: 'METRIC 04',
    symbol: '∞',
    label: '长期主义复利实践',
    note: '持续沉淀可验证的公开数字资产',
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
    title: '内容与知识工程',
    subtitle: '让每一次调研、写作与复盘沉淀为复利资产',
    items: [
      { name: 'VitePress + Markdown', role: '结构化商业知识库与双主题出版' },
      { name: '信息雷达工作流', role: '一手信源聚合、摘要提炼与趋势跟踪' },
      { name: '多模态衍生管线', role: 'Nano Banana 3 / 即梦 Seedance / 可灵 4.0 视觉衍生' },
    ],
  },
  {
    code: 'STACK 03',
    title: '设计表达与独立门户',
    subtitle: '以克制的编辑部审美建立差异化信任感',
    items: [
      { name: 'Canvas 2D & Three.js 动效', role: '原生 60fps 物理阻尼与轻量交互体验' },
      { name: 'Cloudflare Pages', role: '独立域名全球边缘高速分发' },
      { name: '最小盈利模型工具', role: '高 ROI 单点测算与帕累托复盘' },
    ],
  },
]

export const selectedWorks: WorkItem[] = [
  {
    index: '01',
    title: '《AI 商业指南》',
    category: '知识库文档站',
    status: '2026.12 焕新',
    year: '2026',
    visualId: 'guide',
    summary:
      '面向企业创始人与业务操盘手的 AI 商业实战指南（2026 年 12 月全量刷新）。覆盖 4 阶段学习路线、200+ 核心概念、海内外最新旗舰模型与工具实测、Agent Skills、MCP、多 Agent 编排与电商 AI 实战。',
    tags: ['2026.12 最新版', '200+ 概念', '企业落地'],
    href: '/guide/',
    external: false,
    ctaText: '进入指南',
  },
  {
    index: '02',
    title: '《内容营销科学 · 14 要素拆解体系》',
    category: '14 维内容要素 · 3 大底层模型',
    status: '交互总控 + 手册',
    year: '2026',
    visualId: 'content-science',
    summary:
      '14 维内容要素 · 3 大底层模型 · 47 篇图文手册 · 105+ 原创图解。把不可复现的爆款玄学拆解为可命名、可评级、可相乘的科学工程：交互式要素乘法实验室、60 秒时间轴、EV 决策计算器与跨类目全链路作战手册。',
    tags: ['14 维内容要素', '47 篇图文手册', '105+ 原创图解'],
    href: '/content-science',
    external: false,
    openInNewTab: false,
    ctaText: '进入交互总控台',
    secondaryHref: '/content/',
    secondaryCtaText: '完整图文知识库',
    secondaryOpenInNewTab: false,
    privateAccess: true,
  },
  {
    index: '03',
    title: '《消费品选品量化体检系统》',
    category: '23 维基本面图谱 · V2.0 数学引擎',
    status: '在线交互',
    year: '2026',
    visualId: 'xuanpin',
    summary:
      '把一线消费品实战方法论拆解为 23 个量化要素与双轨数学方程：输入价格、成本、复购与市场拥挤度，0 秒算出单单真净利、冷启动 30 万资金水位与生命线熔断结论，用算法替代拍脑袋选品。',
    tags: ['23 要素图谱', 'V2.0 数学引擎', '30 万冷启动测算'],
    href: '/product-selection',
    external: false,
    openInNewTab: false,
    ctaText: '打开专题页',
    secondaryHref: 'https://xuanpin.junday.net',
    secondaryCtaText: '完整工作台',
    secondaryOpenInNewTab: true,
    privateAccess: true,
  },
  {
    index: '04',
    title: '《企业最小盈利模型分析》交互学习页',
    category: '商业方法论工具',
    status: '在线交互',
    year: '2026',
    visualId: 'mpm',
    summary:
      '拆解点线面战略、经营毛利 S/A/B/C 帕累托分级计算器与 5 大底层商业原理，帮助创始人在扩张前算清高 ROI 增长原点。',
    tags: ['交互计算器', '帕累托分级', '商业建模'],
    href: '/min-profit-model',
    external: false,
    openInNewTab: false,
    ctaText: '打开专题页',
  },
  {
    index: '05',
    title: '一人公司与独立品牌实验',
    category: '持续构建中',
    status: '长期实验',
    year: 'ONGOING',
    visualId: 'brand',
    summary:
      '围绕“高 ROI 单点突破 + 标准化复制”，持续孵化轻量化 AI 工具、交互式商业学习资产与面向创始人的深度内容专栏。',
    tags: ['超级个体', '轻量化产品', '复利资产'],
    ctaText: '了解实验进展',
    detailParagraphs: [
      'AI 正在改写组织的最小有效规模。过去需要一支编辑、设计、研发和运营团队才能支撑的商业内容平台与轻工具矩阵，如今可以由一个人配合一组高度定制的 Agent 工作流安静运转。',
      '这项长期实验遵循两条朴素纪律：第一，坚持“先验证最小盈利模型，再投入系统化建设”，每个新主题或小工具都必须解决一个真实且高频的商业决策痛点；第二，一切产出尽可能公开沉淀在独立域名 junday.net 下，让每一份作品彼此导流、长期复利。',
      '如果你也正在实践一人公司、个人品牌或小团队 AI 转型，欢迎通过页面底部的联系方式交流碰撞。',
    ],
  },
]

export const featuredEssays: EssayItem[] = [
  {
    id: 'ai-content-marketing-value',
    issue: 'NO. 01',
    category: 'CONTENT MARKETING',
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
          '把重复劳动交给系统，把 80% 的精力留给田野调研、一线业务实践和最后一遍定稿的审美把关。AI 拉平了信息的起跑线，却把“真实、克制、有锋芒”的个人品牌溢价推到了前所未有的高度。',
        ],
      },
    ],
  },
  {
    id: 'brand-cold-start-mpm',
    issue: 'NO. 02',
    category: 'BRAND & GROWTH',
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
          '看过太多个人创业者和小团队的品牌冷启动故事，剧本往往惊人地相似：花几周打磨一套精致的视觉系统，一口气铺开五六个内容平台，顺带设计了从入门课到高客单咨询的完整产品矩阵——三个月后，阅读量偶有起色，账上却几乎没有正现金流。',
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
    category: 'APPLIED AI',
    readTime: '5 MIN READ',
    date: '2026.10',
    title: '从“用 AI 工具”到“建 AI 团队”：个人品牌的新杠杆',
    subtitle: '聊天框只能帮你提效 20%，真正改写个人品牌天花板的，是把你的方法论编排成 Agent 团队。',
    excerpt:
      '当你不再把 AI 当成零散的问答工具，而是把调研、整理、建站与内容拆解封装成协作工作流，创始人才能把 80% 的精力还给审美判断与深度连接。',
    pullQuote: '未来超级个体的分水岭，不在提示词收藏夹有多满，而在你是否拥有一套替你安静运转的业务编排系统。',
    sections: [
      {
        paragraphs: [
          '如果你观察身边使用 AI 的创业者，会发现一个明显的断层：绝大多数人已经熟练地在聊天框里写文案、做翻译、问建议，但半年过去，他们的业务节奏并没有发生本质变化——只要本人一忙起来，内容停更、调研中断、网站半年不更新。',
          '原因很简单：把 AI 当作“问答工具”使用时，人依然是整条流水线里的中央调度器和搬运工。你问一句，它答一句；你复制粘贴到文档，再手动排版、校验、发布。效率确实快了 20%，但你的时间依然和产出死死绑在一起。',
        ],
      },
      {
        heading: '一、单点 Prompt 的天花板，在于无法承接完整链路',
        paragraphs: [
          '真实世界里任何有价值的商业产出，都不是一次对话就能完成的。哪怕只是维护一个高质量的个人品牌站点或专栏，背后也包含信源追踪、主题调研、框架推演、事实核验、视觉落地与多渠道分发一整条链路。',
          '单点提示词只能解决某一个孤立动作，无法沉淀上下文，也无法稳定复现你的质量标准。想突破个人精力的物理上限，必须完成一次角色跃迁：从“亲自拧螺丝的高级工具人”，升级为“设计流程与把控标准的团队负责人”。',
        ],
      },
      {
        heading: '二、把个人方法论封装成 Skill、MCP 与多 Agent 编排',
        paragraphs: [
          '个人品牌最核心的护城河，是你的思考框架、行业判断与审美红线。把这些原本只存在于脑子里的默会知识，写进跨平台复用的规则文档（Agent Skills）、通过 MCP 协议接入你的资料库与工具链，再借助 Claude Code、Codex、Google Antigravity 或 Orca 把调研、写作、编码与质检拆分成多 Agent 并发协作，高频筛选环节配合 Gemini Decision 1 或 DeepSeek-V4.1-Flash 做低成本分流——一支专属你的“数字团队”就成型了。',
          '这套系统最大的威力不在于炫技，而在于可复用与可持续进化：每一次你纠正了 AI 的一次表述偏差、补充了一条审美偏好，整个工作流都会永久记住它，下一次交付自动站在更高的基准线上。',
        ],
      },
      {
        heading: '三、把 80% 的注意力，还给只有“人”能做的事',
        paragraphs: [
          '建 AI 团队的终极目的，不是做一个冷冰冰的自动化机器，恰恰是为了让人重新回到“人”的位置上。当信息检索、资料整理、页面搭建与多格式适配都能以极低成本高质量运转，创始人终于可以把 80% 的稀缺时间，重新投入三件不可替代的事：',
          '第一，在一线业务中发现真问题，打磨核心产品；第二，持续训练自己的审美判断与思想锋芒；第三，与同频的伙伴、客户进行高信任度的真人深度连接。技术负责放大杠杆，而你，负责定义方向与品位。',
        ],
      },
    ],
  },
]

export const collaborationTopics: TopicItem[] = [
  {
    code: 'TOPIC 01',
    title: 'AI 工作流落地交流',
    description: '探讨企业与小团队如何从单点试用跨入 Agent 编排、知识库与业务流自动化。',
  },
  {
    code: 'TOPIC 02',
    title: '内容营销增长探讨',
    description: '交流如何以产品思维和工程化方法搭建高信任度内容资产，降低长期获客成本。',
  },
  {
    code: 'TOPIC 03',
    title: '个人与企业品牌共建',
    description: '围绕最小盈利模型、品牌表达定位与数字化独立门户建设，碰撞长期复利方案。',
  },
]

export const v3PreloaderWords: string[] = [
  'CONTENT MARKETING',
  'APPLIED AI',
  'BRAND COMPOUNDING',
  'JUNDAY',
]

export const shockManifestoSegments: { text: string; emphasize?: boolean }[] = [
  { text: '流量会枯竭，' },
  { text: '算法会改写，' },
  { text: '模型会被抄袭。' },
  { text: '唯有把 AI 锻造成', emphasize: false },
  { text: '内容引擎，', emphasize: true },
  { text: '把审美与最小盈利模型', emphasize: false },
  { text: '沉淀为品牌，', emphasize: true },
  { text: '才能穿越周期。', emphasize: true },
]

export const physicsPills: PhysicsPillItem[] = [
  { id: 'content-science', label: '14 要素内容科学', style: 'terracotta' },
  { id: 'ai-agent', label: 'AI Agent', style: 'obsidian' },
  { id: 'product-selection', label: '23要素选品', style: 'charcoal-accent' },
  { id: 'mpm', label: '最小盈利模型', style: 'paper' },
  { id: 'brand-compound', label: '品牌复利', style: 'glow' },
  { id: 'vibe-coding', label: 'Vibe Coding', style: 'mono-dark' },
  { id: 'solo-company', label: '一人公司', style: 'ochre' },
  { id: 'growth-flywheel', label: '增长飞轮', style: 'pine' },
  { id: 'aesthetic', label: '独立审美', style: 'serif-paper' },
  { id: 'llm-stack', label: 'Claude / Gemini', style: 'obsidian' },
  { id: 'automation', label: '自动化工作流', style: 'kraft' },
  { id: 'evergreen', label: '长效内容', style: 'terracotta' },
  { id: 'unit-econ', label: '单位经济', style: 'paper' },
  { id: 'junday-net', label: 'junday.net', style: 'brand-hero' },
]
