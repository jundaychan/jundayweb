import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Junday',
  description: '以 AI 驱动的消费品创新 · AI 研究 × 战略研究 × 选品与爆品 × 消费者研究 × 内容科学 × 品牌研究',

  head: [
    ['meta', { name: 'robots', content: 'noindex, nofollow, noarchive, nosnippet, noimageindex' }],
    ['meta', { name: 'googlebot', content: 'noindex, nofollow, noarchive, nosnippet, noimageindex' }],
    ['meta', { name: 'baiduspider', content: 'noindex, nofollow' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'author', content: 'Junday' }],
    ['meta', { name: 'keywords', content: 'Junday, AI驱动消费品创新, AI研究, AI商业指南, 战略研究, 最小盈利模型, 选品与爆品, 消费品选品量化体检, 消费者研究, 消费者行为学, 定性定量验证, 内容科学, 14要素内容营销, 品牌研究, 品牌资产与心智溢价' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Junday' }],
    ['meta', { property: 'og:title', content: 'Junday — 以 AI 驱动的消费品创新 · AI 研究 × 战略研究 × 选品与爆品 × 消费者研究 × 内容科学 × 品牌研究' }],
    ['meta', { property: 'og:description', content: '打造以 AI 驱动的消费品创新公司：以五种长期底层能力为护城河，涵盖 AI 研究、战略研究、选品与爆品、消费者研究、内容科学、品牌研究六大核心专栏。' }],
    ['meta', { property: 'og:url', content: 'https://junday.net/' }],
    ['meta', { property: 'og:image', content: 'https://junday.net/og-image.png' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Junday — 以 AI 驱动的消费品创新 · AI 研究 × 战略研究 × 选品与爆品 × 消费者研究 × 内容科学 × 品牌研究' }],
    ['meta', { name: 'twitter:description', content: '以 AI 驱动的消费品创新：AI 研究 × 战略研究 × 选品与爆品 × 消费者研究 × 内容科学 × 品牌研究六大核心专栏。' }],
    ['meta', { name: 'twitter:image', content: 'https://junday.net/og-image.png' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..600&family=Noto+Serif+SC:wght@500;600;700;900&display=swap',
      },
    ],
    [
      'script',
      {},
      `(function(){try{var k='junday-theme',v=localStorage.getItem(k);if(v!=='night'&&v!=='day'){var vp=localStorage.getItem('vitepress-theme-appearance');if(vp==='dark'){v='night'}else if(vp==='light'){v='day'}else{var legacy=localStorage.getItem('junday_editorial_theme_v3')||localStorage.getItem('junday_ps_theme_v1')||localStorage.getItem('mpm_theme');v=(legacy==='night'||legacy==='dark')?'night':'day'}}var isNight=v==='night';localStorage.setItem(k,v);localStorage.setItem('vitepress-theme-appearance',isNight?'dark':'light');var d=document.documentElement;d.classList.toggle('dark',isNight);d.setAttribute('data-theme',isNight?'dark':'light')}catch(e){}})();`,
    ],
  ],

  themeConfig: {
    siteTitle: 'Junday',

    // 导航栏：全站锁死一致的「首页 + 六大核心支柱」悬浮玻璃药丸统一架构
    nav: [
      { text: '首页', link: '/' },
      {
        text: 'AI 研究',
        activeMatch: '^/(guide|roadmap|concepts|prompts|practice|ai100|aicode100|tools|models|agent-skills|mcp|rag|agent-guide|agent-harness|workflow|ai-landing|ai-org|ecommerce|digest|sources|faq|consulting|about)',
        items: [
          {
            text: 'AI 组织与工具哲学（道）',
            items: [
              { text: '拆顶尖工具看懂公司管理（12 篇）', link: '/ai-org/' },
              { text: '拆解 Orca：六大方法论、实拍与教程库', link: '/ai-org/orca-agent-fleet' },
              { text: 'AI 时代 6 条组织管理铁律', link: '/ai-org/six-org-principles' },
              { text: '20 人干出 200 人战斗力蓝图', link: '/ai-org/consumer-company-blueprint' },
              { text: '软件公司 AI 时代管理与治理实操', link: '/ai-org/software-company-management' },
              { text: '跨境电商 AI 时代管理与全链路手册', link: '/ai-org/crossborder-ecom-management' },
              { text: 'AI Native 组织全景深度报告（私享）', link: '/ai-native-org', target: '_self', rel: 'external' },
              { text: '小公司 AI 时代进化五律（私享）', link: '/ai-company-evolution', target: '_self', rel: 'external' },
              { text: '用 AI 重做一遍消费品公司（私享）', link: '/ai-consumer-brand', target: '_self', rel: 'external' },
              { text: '消费品研发与极速上新全路径（私享）', link: '/ai-product-launch', target: '_self', rel: 'external' },
            ],
          },
          {
            text: '路线与学会对话',
            items: [
              { text: '指南首页', link: '/guide/' },
              { text: '4 阶段学习路线', link: '/roadmap' },
              { text: '什么是 AI', link: '/guide/what-is-ai' },
              { text: '提示工程与模板库', link: '/prompts/index' },
              { text: 'AI 100 核心概念', link: '/ai100/index' },
            ],
          },
          {
            text: '用现成能力',
            items: [
              { text: '旗舰模型对比', link: '/models/comparison' },
              { text: 'AI 工具对比总览', link: '/tools/index' },
              { text: '执行型 Coding Agents', link: '/tools/coding-agents' },
              { text: 'AI 编程 100 概念', link: '/aicode100/index' },
            ],
          },
          {
            text: '写 Skill + 接 MCP',
            items: [
              { text: 'Agent Skills 实战', link: '/agent-skills/index' },
              { text: 'MCP 协议实战', link: '/mcp/index' },
              { text: 'RAG 知识库搭建', link: '/rag/index' },
            ],
          },
          {
            text: 'Agent + 体系落地',
            items: [
              { text: '搭建第一个 Agent', link: '/agent-guide/first-agent' },
              { text: 'Agent Harness 架构', link: '/agent-harness/index' },
              { text: '工作流编排实战', link: '/workflow/index' },
              { text: '企业落地 AI', link: '/ai-landing/index' },
              { text: '电商 AI 实战', link: '/ecommerce/index' },
              { text: 'AI 日报与信息源', link: '/digest/' },
            ],
          },
        ],
      },
      {
        text: '战略研究',
        activeMatch: '^/strategy',
        items: [
          { text: '战略研究总览', link: '/strategy/', target: '_self' },
          { text: '企业最小盈利模型互动页', link: '/min-profit-model', target: '_self', rel: 'external' },
          { text: '战略规划全流程', link: '/strategy/strategic-planning', target: '_self' },
          { text: '激励与分钱体系', link: '/strategy/incentive-system', target: '_self' },
          { text: '股权设计与合伙人', link: '/strategy/equity-and-partners', target: '_self' },
          { text: '29 大经营框架图谱', link: '/strategy/frameworks-atlas', target: '_self' },
          { text: '零售九阴真经 9 大指标', link: '/strategy/retail-nine-metrics', target: '_self' },
          { text: '存量二次增长', link: '/strategy/stock-market-growth', target: '_self' },
          { text: '会员制经济学', link: '/strategy/membership-economics', target: '_self' },
          { text: '老板经营避坑 30 条', link: '/strategy/anti-pitfalls-checklist', target: '_self' },
        ],
      },
      {
        text: '选品与爆品',
        activeMatch: '^/selection',
        items: [
          { text: '选品与爆品双段总览', link: '/selection/', target: '_self' },
          { text: '00 · V3.0 正交实证选品引擎', link: '/selection/v3-orthogonal-engine', target: '_self' },
          { text: '00–04 选品底座与 5 级梯队', link: '/selection/thirteen-lessons', target: '_self' },
          { text: '颈枕产品定义方法论', link: '/selection/product-methodology', target: '_self' },
          { text: '战略大单品爆品锻造', link: '/selection/blockbuster-ccppr', target: '_self' },
          { text: '14 大经典案例库', link: '/selection/blockbuster-cases', target: '_self' },
          { text: 'V3.0 正交选品体检台', link: '/product-selection', target: '_self', rel: 'external' },
          { text: 'xuanpin 工作台 ↗', link: 'https://xuanpin.junday.net' },
        ],
      },
      {
        text: '消费者研究',
        activeMatch: '^/consumer',
        items: [
          {
            text: '总览与交叉验证',
            items: [
              { text: '消费者研究总纲', link: '/consumer/', target: '_self' },
              { text: '定性 × 定量交叉验证系统', link: '/consumer/qual-quant-validation', target: '_self' },
            ],
          },
          {
            text: '五感与注意预期',
            items: [
              { text: '五感通道与感官乘数', link: '/consumer/five-senses-perception', target: '_self' },
              { text: '感觉阈限与注意力突围', link: '/consumer/threshold-and-attention', target: '_self' },
              { text: '图式、格式塔与预期偏差', link: '/consumer/schema-and-expectation', target: '_self' },
            ],
          },
          {
            text: '学习记忆与介入度风险',
            items: [
              { text: '学习与条件反射', link: '/consumer/learning-and-conditioning', target: '_self' },
              { text: '记忆与提取线索', link: '/consumer/memory-and-retrieval', target: '_self' },
              { text: '动机与情绪冲突', link: '/consumer/motivation-and-emotion', target: '_self' },
              { text: '消费介入度与感知风险', link: '/consumer/involvement-and-risk', target: '_self' },
            ],
          },
          {
            text: '自我心理账户与决策路径',
            items: [
              { text: '自我概念与身份表达', link: '/consumer/self-and-identity', target: '_self' },
              { text: '认知偏见与心理账户', link: '/consumer/cognitive-bias-and-mental-account', target: '_self' },
              { text: '7 段决策路径与人群细分', link: '/consumer/decision-path-and-segmentation', target: '_self' },
            ],
          },
        ],
      },
      {
        text: '内容科学',
        activeMatch: '^/(content|zhongcao)',
        items: [
          { text: '交互总控台', link: '/content-science', target: '_self', rel: 'external' },
          { text: '完整 53 篇图文知识库', link: '/content/', target: '_self' },
          { text: '高维种草科学总纲（CEP×Lift）', link: '/content/overview/seeding-science-and-lift', target: '_self' },
          { text: '万牛会·种草实训营 🔒', link: '/zhongcao/', target: '_self' },
          { text: '双平台实证与权重对照', link: '/content/overview/dual-platform-science', target: '_self' },
          { text: '一页速查卡', link: '/content/overview/quick-card', target: '_self' },
          { text: '14 要素字典', link: '/content/overview/dictionary', target: '_self' },
          { text: '新品媒体与 KOL 投放', link: '/content/growth/launch-media-kol', target: '_self' },
          { text: '四种基本促销', link: '/content/growth/four-promotion-models', target: '_self' },
          { text: '抖音直播转化模型', link: '/content/growth/douyin-live-conversion', target: '_self' },
          { text: 'AI 拆解提示词库', link: '/content/prompts/guide', target: '_self' },
          { text: '真实类目实战', link: '/content/cases/', target: '_self' },
        ],
      },
      {
        text: '品牌研究',
        activeMatch: '^/brand',
        items: [
          { text: '品牌研究总览', link: '/brand/', target: '_self' },
          { text: '定位与高效起名', link: '/brand/positioning-and-entry', target: '_self' },
          { text: '银弹产品向上延伸', link: '/brand/silver-bullet-and-upgrade', target: '_self' },
          { text: '感官营销与高毛利', link: '/brand/sensory-and-pricing-power', target: '_self' },
          { text: '预期与兴奋度曲线', link: '/brand/user-mindset-and-expectation', target: '_self' },
          { text: '私域与客户忠诚度', link: '/brand/private-domain-and-loyalty', target: '_self' },
          { text: '经典品牌拆解案例', link: '/brand/case-beauty-war', target: '_self' },
        ],
      },
    ],

    // 侧边栏：按学习阶段分组
    sidebar: {
      // === 阶段一：学会对话 ===
      '/guide/': [
        {
          text: '公司级 AI 管理与工具哲学（8 篇）',
          collapsed: false,
          items: [
            { text: '总纲：顶尖 AI 工具即组织哲学', link: '/ai-org/' },
            { text: '拆解 Orca：六大方法论、实拍与教程库', link: '/ai-org/orca-agent-fleet' },
            { text: '拆解 T3 Code：中立调度台防绑死', link: '/ai-org/t3-control-plane' },
            { text: '拆解 Linear：信息底座与审核瓶颈', link: '/ai-org/linear-context-and-review' },
            { text: '拆解 Factory：外环归人、内环归 AI', link: '/ai-org/factory-outer-inner-loop' },
            { text: '四大工具总对标与 6 条组织铁律', link: '/ai-org/six-org-principles' },
            { text: '20 人干出 200 人战斗力蓝图', link: '/ai-org/consumer-company-blueprint' },
            { text: '管理者新职责与新 KPI 实操手册', link: '/ai-org/manager-playbook' },
          ],
        },
        {
          text: '软件与跨境 AI 管理实操（4 篇）',
          collapsed: false,
          items: [
            { text: '软件公司 AI 管理：管 Agent 工厂', link: '/ai-org/software-company-management' },
            { text: '软件公司 AI 治理：Spec / 审码 / 分钱', link: '/ai-org/software-company-playbook' },
            { text: '跨境电商 AI 管理：8–12 人精兵账本', link: '/ai-org/crossborder-ecom-management' },
            { text: '跨境电商 AI 实操：VOC / GEO / 版税', link: '/ai-org/crossborder-ecom-playbook' },
            { text: '↗ AI Native 组织全景深度报告（私享）', link: '/ai-native-org', target: '_self', rel: 'external' },
            { text: '↗ 小公司 AI 时代进化五律（私享）', link: '/ai-company-evolution', target: '_self', rel: 'external' },
            { text: '↗ 用 AI 重做一遍消费品公司（私享）', link: '/ai-consumer-brand', target: '_self', rel: 'external' },
            { text: '↗ 消费品研发与极速上新全路径（私享）', link: '/ai-product-launch', target: '_self', rel: 'external' },
          ],
        },
        {
          text: '入门指南',
          items: [
            { text: '什么是 AI', link: '/guide/what-is-ai' },
            { text: '为什么企业需要关注 AI', link: '/guide/why-ai-matters' },
            { text: '如何开始 AI 转型', link: '/guide/getting-started' },
          ],
        },
        {
          text: '核心概念',
          items: [
            { text: '大语言模型', link: '/concepts/llm' },
            { text: '提示工程', link: '/concepts/prompt-engineering' },
          ],
        },
        {
          text: '提示词模板库',
          items: [
            { text: '概览', link: '/prompts/index' },
            { text: '商业决策角色', link: '/prompts/business' },
            { text: '万能角色扮演', link: '/prompts/roles' },
            { text: '提示词工程技巧', link: '/prompts/techniques' },
          ],
        },
        {
          text: '实践应用',
          items: [
            { text: '企业应用场景', link: '/practice/scenarios' },
            { text: '推荐工具', link: '/practice/tools' },
          ],
        },
      ],
      '/concepts/llm': [
        {
          text: '入门指南',
          items: [
            { text: '什么是 AI', link: '/guide/what-is-ai' },
            { text: '为什么企业需要关注 AI', link: '/guide/why-ai-matters' },
            { text: '如何开始 AI 转型', link: '/guide/getting-started' },
          ],
        },
        {
          text: '核心概念',
          items: [
            { text: '大语言模型', link: '/concepts/llm' },
            { text: '提示工程', link: '/concepts/prompt-engineering' },
          ],
        },
        {
          text: '提示词模板库',
          items: [
            { text: '概览', link: '/prompts/index' },
            { text: '商业决策角色', link: '/prompts/business' },
            { text: '万能角色扮演', link: '/prompts/roles' },
            { text: '提示词工程技巧', link: '/prompts/techniques' },
          ],
        },
      ],
      '/concepts/prompt': [
        {
          text: '入门指南',
          items: [
            { text: '什么是 AI', link: '/guide/what-is-ai' },
            { text: '为什么企业需要关注 AI', link: '/guide/why-ai-matters' },
            { text: '如何开始 AI 转型', link: '/guide/getting-started' },
          ],
        },
        {
          text: '核心概念',
          items: [
            { text: '大语言模型', link: '/concepts/llm' },
            { text: '提示工程', link: '/concepts/prompt-engineering' },
          ],
        },
        {
          text: '提示词模板库',
          items: [
            { text: '概览', link: '/prompts/index' },
            { text: '商业决策角色', link: '/prompts/business' },
            { text: '万能角色扮演', link: '/prompts/roles' },
            { text: '提示词工程技巧', link: '/prompts/techniques' },
          ],
        },
      ],
      // concepts/agents 归到"搭建体系"
      '/concepts/agents': [
        {
          text: '理解 Agent',
          items: [
            { text: 'AI Agent 是什么', link: '/concepts/agents' },
          ],
        },
        {
          text: 'Agent Harness',
          items: [
            { text: '系列概览', link: '/agent-harness/index' },
            { text: '为什么要懂', link: '/agent-harness/why' },
            { text: '怎么搭建', link: '/agent-harness/how' },
            { text: '核心组件', link: '/agent-harness/what' },
          ],
        },
        {
          text: '企业落地AI',
          items: [
            { text: '概览', link: '/ai-landing/index' },
            { text: 'Agent篇', link: '/ai-landing/agents' },
            { text: '案例篇', link: '/ai-landing/cases' },
            { text: '避坑篇', link: '/ai-landing/pitfalls' },
          ],
        },
      ],
      '/practice/': [
        {
          text: '入门指南',
          items: [
            { text: '什么是 AI', link: '/guide/what-is-ai' },
            { text: '为什么企业需要关注 AI', link: '/guide/why-ai-matters' },
            { text: '如何开始 AI 转型', link: '/guide/getting-started' },
          ],
        },
        {
          text: '实践应用',
          items: [
            { text: '企业应用场景', link: '/practice/scenarios' },
            { text: '推荐工具', link: '/practice/tools' },
          ],
        },
      ],
      '/prompts/': [
        {
          text: '提示词模板库',
          items: [
            { text: '概览', link: '/prompts/index' },
            { text: '商业决策角色', link: '/prompts/business' },
            { text: '万能角色扮演', link: '/prompts/roles' },
            { text: '提示词工程技巧', link: '/prompts/techniques' },
          ],
        },
      ],
      '/ai100/': [
        {
          text: '创始人必懂的100个AI概念',
          items: [
            { text: '概览', link: '/ai100/index' },
            { text: '基础概念', link: '/ai100/foundational' },
            { text: '模型与技术', link: '/ai100/models' },
            { text: 'AI应用与产品', link: '/ai100/applications' },
            { text: '商业与战略', link: '/ai100/business' },
            { text: '数据相关', link: '/ai100/data' },
            { text: '模型能力与评估', link: '/ai100/evaluation' },
            { text: '安全、伦理与治理', link: '/ai100/safety' },
            { text: '行业热词与趋势', link: '/ai100/trends' },
          ],
        },
      ],
      '/aicode100/': [
        {
          text: 'AI编程必懂的100个概念',
          items: [
            { text: '概览', link: '/aicode100/index' },
            { text: '编程基础概念', link: '/aicode100/basics' },
            { text: 'AI核心概念', link: '/aicode100/ai-core' },
            { text: 'AI编程工具', link: '/aicode100/tools' },
            { text: '提示工程与AI编程', link: '/aicode100/prompting' },
            { text: '开发流程与协作', link: '/aicode100/workflow' },
            { text: 'AI编程框架与平台', link: '/aicode100/frameworks' },
            { text: '部署与运维', link: '/aicode100/deployment' },
            { text: '安全与最佳实践', link: '/aicode100/security' },
            { text: '前沿概念与趋势', link: '/aicode100/cutting-edge' },
          ],
        },
      ],

      // === 阶段二：上手工具 ===
      '/tools/': [
        {
          text: 'AI工具实测',
          items: [
            { text: '概览', link: '/tools/index' },
            { text: '文字AI工具', link: '/tools/writing' },
            { text: 'AI作图工具', link: '/tools/image' },
            { text: 'AI视频工具', link: '/tools/video' },
            { text: 'AI客服工具', link: '/tools/service' },
            { text: '执行型 Agent', link: '/tools/coding-agents' },
            { text: '· Codex 指南', link: '/tools/codex-guide' },
            { text: '· Claude Code 指南', link: '/tools/claude-code-guide' },
            { text: '· WorkBuddy 指南', link: '/tools/workbuddy-guide' },
          ],
        },
        {
          text: '模型选择指南',
          items: [
            { text: '概览', link: '/models/index' },
            { text: '文字文案', link: '/models/text' },
            { text: '图片生成', link: '/models/image' },
            { text: '音频生成', link: '/models/audio' },
            { text: '视频生成', link: '/models/video' },
            { text: '模型对比', link: '/models/comparison' },
          ],
        },
      ],
      '/models/': [
        {
          text: 'AI工具实测',
          items: [
            { text: '概览', link: '/tools/index' },
            { text: '文字AI工具', link: '/tools/writing' },
            { text: 'AI作图工具', link: '/tools/image' },
            { text: 'AI视频工具', link: '/tools/video' },
            { text: 'AI客服工具', link: '/tools/service' },
            { text: '执行型 Agent', link: '/tools/coding-agents' },
            { text: '· Codex 指南', link: '/tools/codex-guide' },
            { text: '· Claude Code 指南', link: '/tools/claude-code-guide' },
            { text: '· WorkBuddy 指南', link: '/tools/workbuddy-guide' },
          ],
        },
        {
          text: '模型选择指南',
          items: [
            { text: '概览', link: '/models/index' },
            { text: '文字文案', link: '/models/text' },
            { text: '图片生成', link: '/models/image' },
            { text: '音频生成', link: '/models/audio' },
            { text: '视频生成', link: '/models/video' },
            { text: '模型对比', link: '/models/comparison' },
          ],
        },
      ],

      // === 阶段三：打造能力 ===
      '/rag/': [
        {
          text: 'RAG 知识库教程',
          items: [
            { text: 'RAG 是什么', link: '/rag/index' },
            { text: '搭建知识库', link: '/rag/build' },
            { text: '优化和排错', link: '/rag/optimize' },
          ],
        },
        {
          text: '相关内容',
          items: [
            { text: '工作流自动化', link: '/workflow/index' },
            { text: 'Agent Skills', link: '/agent-skills/index' },
            { text: 'Agent 搭建', link: '/agent-guide/index' },
          ],
        },
      ],
      '/workflow/': [
        {
          text: '工作流自动化',
          items: [
            { text: '工作流是什么', link: '/workflow/index' },
            { text: '平台实操指南', link: '/workflow/platforms' },
            { text: '常用配方', link: '/workflow/recipes' },
          ],
        },
        {
          text: '相关内容',
          items: [
            { text: 'RAG 知识库', link: '/rag/index' },
            { text: 'Agent 搭建', link: '/agent-guide/index' },
            { text: 'Agent Harness', link: '/agent-harness/index' },
          ],
        },
      ],
      '/mcp/': [
        {
          text: 'MCP 实战教程',
          items: [
            { text: '什么是 MCP', link: '/mcp/index' },
            { text: '快速上手', link: '/mcp/setup' },
            { text: 'MCP 生态', link: '/mcp/ecosystem' },
            { text: '搭建自己的 MCP', link: '/mcp/build' },
            { text: '安全须知', link: '/mcp/security' },
          ],
        },
        {
          text: '相关内容',
          items: [
            { text: 'Agent Skills 教程', link: '/agent-skills/index' },
            { text: 'Agent Harness', link: '/agent-harness/index' },
          ],
        },
      ],
      '/agent-skills/': [
        {
          text: 'Agent Skills 教程',
          items: [
            { text: '系列概览', link: '/agent-skills/index' },
            { text: '什么是 Skills', link: '/agent-skills/what' },
            { text: '如何设计 Skills', link: '/agent-skills/design' },
            { text: '手把手搭建', link: '/agent-skills/build' },
            { text: '实战案例', link: '/agent-skills/cases' },
            { text: '热门 Skills 推荐', link: '/agent-skills/recommended' },
          ],
        },
      ],

      // === 阶段四：搭建体系 ===
      '/agent-guide/': [
        {
          text: 'Agent 搭建实战',
          items: [
            { text: '概览', link: '/agent-guide/index' },
            { text: '搭建第一个 Agent', link: '/agent-guide/first-agent' },
            { text: '测试和评估', link: '/agent-guide/testing' },
            { text: '上生产', link: '/agent-guide/production' },
          ],
        },
        {
          text: '深入学习',
          items: [
            { text: 'AI Agent 是什么', link: '/concepts/agents' },
            { text: 'Agent Harness', link: '/agent-harness/index' },
            { text: 'Agent Skills', link: '/agent-skills/index' },
            { text: 'MCP 教程', link: '/mcp/index' },
          ],
        },
      ],
      '/agent-harness/': [
        {
          text: '理解 Agent',
          items: [
            { text: 'AI Agent 是什么', link: '/concepts/agents' },
          ],
        },
        {
          text: 'Agent Harness',
          items: [
            { text: '系列概览', link: '/agent-harness/index' },
            { text: '为什么要懂', link: '/agent-harness/why' },
            { text: '怎么搭建', link: '/agent-harness/how' },
            { text: '核心组件', link: '/agent-harness/what' },
          ],
        },
        {
          text: '企业落地AI',
          items: [
            { text: '概览', link: '/ai-landing/index' },
            { text: 'Agent篇', link: '/ai-landing/agents' },
            { text: '案例篇', link: '/ai-landing/cases' },
          ],
        },
      ],
      '/ai-landing/': [
        {
          text: '公司级 AI 管理与工具哲学（8 篇）',
          collapsed: false,
          items: [
            { text: '总纲：顶尖 AI 工具即组织哲学', link: '/ai-org/' },
            { text: '拆解 Orca：六大方法论、实拍与教程库', link: '/ai-org/orca-agent-fleet' },
            { text: '拆解 T3 Code：中立调度台防绑死', link: '/ai-org/t3-control-plane' },
            { text: '拆解 Linear：信息底座与审核瓶颈', link: '/ai-org/linear-context-and-review' },
            { text: '拆解 Factory：外环归人、内环归 AI', link: '/ai-org/factory-outer-inner-loop' },
            { text: '四大工具总对标与 6 条组织铁律', link: '/ai-org/six-org-principles' },
            { text: '20 人干出 200 人战斗力蓝图', link: '/ai-org/consumer-company-blueprint' },
            { text: '管理者新职责与新 KPI 实操手册', link: '/ai-org/manager-playbook' },
          ],
        },
        {
          text: '软件与跨境 AI 管理实操（4 篇）',
          collapsed: false,
          items: [
            { text: '软件公司 AI 管理：管 Agent 工厂', link: '/ai-org/software-company-management' },
            { text: '软件公司 AI 治理：Spec / 审码 / 分钱', link: '/ai-org/software-company-playbook' },
            { text: '跨境电商 AI 管理：8–12 人精兵账本', link: '/ai-org/crossborder-ecom-management' },
            { text: '跨境电商 AI 实操：VOC / GEO / 版税', link: '/ai-org/crossborder-ecom-playbook' },
            { text: '↗ AI Native 组织全景深度报告（私享）', link: '/ai-native-org', target: '_self', rel: 'external' },
            { text: '↗ 小公司 AI 时代进化五律（私享）', link: '/ai-company-evolution', target: '_self', rel: 'external' },
            { text: '↗ 用 AI 重做一遍消费品公司（私享）', link: '/ai-consumer-brand', target: '_self', rel: 'external' },
            { text: '↗ 消费品研发与极速上新全路径（私享）', link: '/ai-product-launch', target: '_self', rel: 'external' },
          ],
        },
        {
          text: '企业落地AI实战',
          items: [
            { text: '概览', link: '/ai-landing/index' },
            { text: 'Agent篇', link: '/ai-landing/agents' },
            { text: '大模型篇', link: '/ai-landing/llm' },
            { text: '提效篇', link: '/ai-landing/productivity' },
            { text: '案例篇', link: '/ai-landing/cases' },
            { text: '避坑篇', link: '/ai-landing/pitfalls' },
            { text: 'FDE篇', link: '/ai-landing/fde' },
          ],
        },
        {
          text: '相关内容',
          items: [
            { text: 'AI Agent 是什么', link: '/concepts/agents' },
            { text: 'Agent Harness', link: '/agent-harness/index' },
          ],
        },
      ],
      '/ai-org/': [
        {
          text: '公司级 AI 管理与工具哲学（8 篇）',
          collapsed: false,
          items: [
            { text: '总纲：顶尖 AI 工具即组织哲学', link: '/ai-org/' },
            { text: '拆解 Orca：六大方法论、实拍与教程库', link: '/ai-org/orca-agent-fleet' },
            { text: '拆解 T3 Code：中立调度台防绑死', link: '/ai-org/t3-control-plane' },
            { text: '拆解 Linear：信息底座与审核瓶颈', link: '/ai-org/linear-context-and-review' },
            { text: '拆解 Factory：外环归人、内环归 AI', link: '/ai-org/factory-outer-inner-loop' },
            { text: '四大工具总对标与 6 条组织铁律', link: '/ai-org/six-org-principles' },
            { text: '20 人干出 200 人战斗力蓝图', link: '/ai-org/consumer-company-blueprint' },
            { text: '管理者新职责与新 KPI 实操手册', link: '/ai-org/manager-playbook' },
          ],
        },
        {
          text: '软件与跨境 AI 管理实操（4 篇）',
          collapsed: false,
          items: [
            { text: '软件公司 AI 管理：管 Agent 工厂', link: '/ai-org/software-company-management' },
            { text: '软件公司 AI 治理：Spec / 审码 / 分钱', link: '/ai-org/software-company-playbook' },
            { text: '跨境电商 AI 管理：8–12 人精兵账本', link: '/ai-org/crossborder-ecom-management' },
            { text: '跨境电商 AI 实操：VOC / GEO / 版税', link: '/ai-org/crossborder-ecom-playbook' },
            { text: '↗ AI Native 组织全景深度报告（私享）', link: '/ai-native-org', target: '_self', rel: 'external' },
            { text: '↗ 小公司 AI 时代进化五律（私享）', link: '/ai-company-evolution', target: '_self', rel: 'external' },
            { text: '↗ 用 AI 重做一遍消费品公司（私享）', link: '/ai-consumer-brand', target: '_self', rel: 'external' },
            { text: '↗ 消费品研发与极速上新全路径（私享）', link: '/ai-product-launch', target: '_self', rel: 'external' },
          ],
        },
        {
          text: '延伸阅读 · AI 研究实战体系',
          collapsed: false,
          items: [
            { text: 'AI 商业指南首页', link: '/guide/' },
            { text: '4 阶段学习路线', link: '/roadmap' },
            { text: '企业落地 AI 实战', link: '/ai-landing/index' },
            { text: 'Agent Harness 架构', link: '/agent-harness/index' },
            { text: '电商 AI 实战', link: '/ecommerce/index' },
          ],
        },
      ],
      '/ecommerce/': [
        {
          text: '电商AI实战',
          items: [
            { text: '概览', link: '/ecommerce/index' },
            { text: 'AI作图革命', link: '/ecommerce/ai-image' },
            { text: '生图实操框架', link: '/ecommerce/image-framework' },
            { text: '爆款裂变与获客', link: '/ecommerce/growth' },
            { text: '组织管理与智能体', link: '/ecommerce/management' },
          ],
        },
        {
          text: '相关内容',
          items: [
            { text: 'Agent Skills 教程', link: '/agent-skills/index' },
            { text: '企业落地AI', link: '/ai-landing/index' },
          ],
        },
      ],

      // === 战略研究与组织治理体系（23 篇全量侧边栏） ===
      '/strategy/': [
        {
          text: '总览与盈利底座',
          collapsed: false,
          items: [
            { text: '战略研究总览', link: '/strategy/' },
            { text: '企业最小盈利模型深解', link: '/strategy/profit-model' },
            { text: '战略规划全流程', link: '/strategy/strategic-planning' },
          ],
        },
        {
          text: '决策、财务与组织进化',
          collapsed: false,
          items: [
            { text: '变革与决策', link: '/strategy/decision-and-change' },
            { text: '财务与经营控制', link: '/strategy/finance-and-control' },
            { text: '组织架构演化', link: '/strategy/org-evolution' },
            { text: '领导力与老板修炼', link: '/strategy/leadership-mindset' },
            { text: '29 大经营框架图谱', link: '/strategy/frameworks-atlas' },
          ],
        },
        {
          text: '分钱激励与治理机制',
          collapsed: false,
          items: [
            { text: '激励体系总览', link: '/strategy/incentive-system' },
            { text: '分钱模式横向对比', link: '/strategy/profit-sharing-comparison' },
            { text: '股权设计与合伙人', link: '/strategy/equity-and-partners' },
            { text: '绩效管理体系', link: '/strategy/performance-system' },
            { text: '用人选人留人全链条', link: '/strategy/talent-lifecycle' },
            { text: '文化心智与沟通会议', link: '/strategy/culture-and-communication' },
          ],
        },
        {
          text: '关键岗位手册与复盘',
          collapsed: false,
          items: [
            { text: '小红书运营团队指南', link: '/strategy/xhs-team-playbook' },
            { text: '客服团队管理指南', link: '/strategy/cs-team-playbook' },
            { text: '30 大核心经营概念词典', link: '/strategy/concepts-glossary' },
            { text: '8 大经典实战案例复盘', link: '/strategy/cases-compendium' },
            { text: '老板避坑 30 条红线', link: '/strategy/anti-pitfalls-checklist' },
          ],
        },
        {
          text: '零售商品管理与会员留存（4 篇）',
          collapsed: false,
          items: [
            { text: '零售九阴真经 9 大指标', link: '/strategy/retail-nine-metrics' },
            { text: '零售商品管理 9 大常见坑', link: '/strategy/retail-nine-pitfalls' },
            { text: '存量市场二次增长', link: '/strategy/stock-market-growth' },
            { text: '会员制电商底层经济学', link: '/strategy/membership-economics' },
          ],
        },
      ],

      // === 选品与爆品 · CK 竞争/品类扫描 v3 × V3.0 正交实证引擎 × 双段体系知识库（18 篇 + 互动页全量侧边栏） ===
      '/selection/': [
        {
          text: '互动体检与总览',
          collapsed: false,
          items: [
            { text: '↗ V3.0 正交选品体检互动页', link: '/product-selection', target: '_self', rel: 'external' },
            { text: '选品与爆品双段闭环总览', link: '/selection/' },
          ],
        },
        {
          text: '上半场 · 竞争看局 × 品类扫描 v3 × V3.0 引擎（7 篇）',
          collapsed: false,
          items: [
            { text: '00 · V3.0 正交实证选品引擎', link: '/selection/v3-orthogonal-engine' },
            { text: '01 · CK 竞争分析体系（C01–C05）', link: '/selection/competition-analysis' },
            { text: '02 · CK 品类全维度扫描 v3 与报告交付', link: '/selection/category-scan-v3-delivery' },
            { text: '00–04 概率底座与 5 级梯队', link: '/selection/thirteen-lessons' },
            { text: '05–12 消费特质与利益四象限', link: '/selection/traits-and-experience' },
            { text: '13–19 七大竞争壁垒', link: '/selection/seven-moats' },
            { text: '20–23 宏观生命周期与定价 6 象限', link: '/selection/macro-and-pricing' },
          ],
        },
        {
          text: '产品定义与渠道实操（4 篇）',
          collapsed: false,
          items: [
            { text: '颈枕产品定义方法论', link: '/selection/product-methodology' },
            { text: '新消费品牌选品硬标准', link: '/selection/new-consumer-criteria' },
            { text: '直播电商零售组品与转化', link: '/selection/live-commerce-selection' },
            { text: '消费升降级周期定价带策略', link: '/selection/consumption-cycles' },
          ],
        },
        {
          text: '下半场 · 进攻打爆品（战略大单品 6 篇）',
          collapsed: false,
          items: [
            { text: 'CCPPR 品类杂交与差评金矿', link: '/selection/blockbuster-ccppr' },
            { text: '价值锚、尖叫值与 10 级控制点', link: '/selection/value-anchor-scream' },
            { text: '视觉穿越、First MOT 6 秒与产品 IP', link: '/selection/visual-crossing-mot' },
            { text: '爆品表达 131 与暴力 PK 四法', link: '/selection/expression-131-pk' },
            { text: '热启动上榜与 ≤30 万护栏', link: '/selection/hot-launch-fusion' },
            { text: '14 大战略大单品实战案例库', link: '/selection/blockbuster-cases' },
          ],
        },
      ],

      // === 消费者研究 · 心理机制 × 定性洞察 × 定量验证体系（4 分组 12 篇全量侧边栏） ===
      '/consumer/': [
        {
          text: '分组一 · 总纲与科学验证（2 篇）',
          collapsed: false,
          items: [
            { text: '消费者研究总纲', link: '/consumer/' },
            { text: '定性 × 定量交叉验证系统', link: '/consumer/qual-quant-validation' },
          ],
        },
        {
          text: '分组二 · 感觉、注意与知觉（3 篇）',
          collapsed: false,
          items: [
            { text: '五感通道与感官乘数', link: '/consumer/five-senses-perception' },
            { text: '感觉阈限与注意力突围', link: '/consumer/threshold-and-attention' },
            { text: '图式、格式塔与预期偏差', link: '/consumer/schema-and-expectation' },
          ],
        },
        {
          text: '分组三 · 学习、记忆与介入度风险（4 篇）',
          collapsed: false,
          items: [
            { text: '学习与条件反射', link: '/consumer/learning-and-conditioning' },
            { text: '记忆与提取线索', link: '/consumer/memory-and-retrieval' },
            { text: '动机与情绪冲突', link: '/consumer/motivation-and-emotion' },
            { text: '消费介入度与感知风险', link: '/consumer/involvement-and-risk' },
          ],
        },
        {
          text: '分组四 · 自我、心理账户与决策路径（3 篇）',
          collapsed: false,
          items: [
            { text: '自我概念与身份表达', link: '/consumer/self-and-identity' },
            { text: '认知偏见与心理账户', link: '/consumer/cognitive-bias-and-mental-account' },
            { text: '7 段决策路径与人群细分', link: '/consumer/decision-path-and-segmentation' },
          ],
        },
      ],

      // === 内容营销科学体系（53 篇全量侧边栏） ===
      '/content/': [
        {
          text: '总览与双平台实证',
          collapsed: false,
          items: [
            { text: '知识库首页', link: '/content/' },
            { text: '高维种草科学总纲（CEP × JTBD × Lift）', link: '/content/overview/seeding-science-and-lift' },
            { text: '双平台算法机制与要素权重对照（抖音×小红书）', link: '/content/overview/dual-platform-science' },
            { text: '一页速查卡', link: '/content/overview/quick-card' },
            { text: '体系全貌', link: '/content/overview/system-map' },
            { text: '14 要素字典', link: '/content/overview/dictionary' },
            { text: '适用边界与防滥用', link: '/content/overview/boundaries' },
          ],
        },
        {
          text: '核心思维与三大模型',
          collapsed: false,
          items: [
            { text: '为什么是科学', link: '/content/foundations/why-science' },
            { text: '什么是要素', link: '/content/foundations/what-is-element' },
            { text: '专业化专项思维', link: '/content/foundations/specialized-thinking' },
            { text: '金字塔模型 2.0', link: '/content/foundations/pyramid-model' },
            { text: '外壳 × 内核模型', link: '/content/foundations/shell-core-model' },
            { text: '乘法木桶模型', link: '/content/foundations/multiplication-model' },
          ],
        },
        {
          text: '全局四要素（01–04）',
          collapsed: false,
          items: [
            { text: '全局四要素总览', link: '/content/elements/global-summary' },
            { text: '01 需求', link: '/content/elements/e01-demand' },
            { text: '02 人群', link: '/content/elements/e02-audience' },
            { text: '03 类型', link: '/content/elements/e03-type' },
            { text: '04 特征', link: '/content/elements/e04-feature' },
          ],
        },
        {
          text: '脚本五要素（05–09）',
          collapsed: false,
          items: [
            { text: '脚本五要素说服链', link: '/content/elements/script-summary' },
            { text: '05 痛点', link: '/content/elements/e05-pain-point' },
            { text: '06 场景', link: '/content/elements/e06-scenario' },
            { text: '07 品类 PK', link: '/content/elements/e07-category-pk' },
            { text: '08 USP', link: '/content/elements/e08-usp' },
            { text: '09 权威', link: '/content/elements/e09-authority' },
          ],
        },
        {
          text: '视觉五要素（10–14）',
          collapsed: false,
          items: [
            { text: '视觉五要素总览', link: '/content/elements/visual-summary' },
            { text: '10 同框', link: '/content/elements/e10-coframe' },
            { text: '11 超级效果', link: '/content/elements/e11-super-effect' },
            { text: '12 实验', link: '/content/elements/e12-experiment' },
            { text: '13 符号动作', link: '/content/elements/e13-signature-action' },
            { text: '14 情绪', link: '/content/elements/e14-emotion' },
          ],
        },
        {
          text: '跨层矩阵与评级逻辑',
          collapsed: false,
          items: [
            { text: '要素的跨层性与二维矩阵', link: '/content/elements/cross-layer-matrix' },
            { text: '评级权重与时间轴地图', link: '/content/elements/rating-and-weights' },
          ],
        },
        {
          text: '制作工作流与提示词库',
          collapsed: false,
          items: [
            { text: '从拆解到制作串起来', link: '/content/workflow/case-walkthrough' },
            { text: '新品上手顺序', link: '/content/workflow/new-product-order' },
            { text: '制作 SOP', link: '/content/workflow/production-sop' },
            { text: '测新与归因', link: '/content/workflow/testing-and-attribution' },
            { text: '总控工作流', link: '/content/workflow/master-workflow' },
            { text: '提示词使用指南', link: '/content/prompts/guide' },
            { text: '14 要素单点提示词', link: '/content/prompts/14-elements-prompts' },
            { text: '批量拆解与生成提示词', link: '/content/prompts/batch-prompts' },
          ],
        },
        {
          text: '工具词典与类目实战',
          collapsed: false,
          items: [
            { text: '工具与方法论清单', link: '/content/playbook/tools-methods' },
            { text: '行业黑话词典', link: '/content/playbook/glossary' },
            { text: '进阶避坑指南', link: '/content/playbook/advanced-pitfalls' },
            { text: '90 天学习与表格模板', link: '/content/playbook/roadmap-templates' },
            { text: '类目实战总览', link: '/content/cases/' },
            { text: '定制歌曲实战', link: '/content/cases/custom-song' },
            { text: '定制冰箱贴实战', link: '/content/cases/custom-magnet' },
            { text: '医美医院 IP 实战', link: '/content/cases/medical-aesthetics' },
            { text: '礼赠与拆解实战', link: '/content/cases/gift-teardown' },
          ],
        },
        {
          text: '投放、促销与直播成交放大（4 篇）',
          collapsed: false,
          items: [
            { text: '新品媒体与 KOL 投放方法论', link: '/content/growth/launch-media-kol' },
            { text: '媒体效力留存原理', link: '/content/growth/media-retention-principle' },
            { text: '四种基本促销底层原理', link: '/content/growth/four-promotion-models' },
            { text: '抖音直播销售转化模型', link: '/content/growth/douyin-live-conversion' },
          ],
        },
      ],

      // === 种草实训 · 小马宋 × 万牛会 2026 独立加密专栏（10 篇全量侧边栏） ===
      '/zhongcao/': [
        {
          text: '总览与 866 页原版 PPT 图库',
          collapsed: false,
          items: [
            { text: '总纲导览（两天 4 场全实录）', link: '/zhongcao/' },
            { text: '第 0 讲 · 高维种草科学与总控导读', link: '/zhongcao/d0-scientific-seeding-framework' },
            { text: '866 页全量原版 PPT 截屏图库', link: '/zhongcao/slides-archive' },
          ],
        },
        {
          text: 'Day 1 · 营销策略、官号与 SEO 笔记 AI',
          collapsed: false,
          items: [
            { text: '01 · 营销战略与种草底层打法', link: '/zhongcao/d1-am-marketing-strategy' },
            { text: '02 · 官号跃迁与郑州帮 7 年反逻辑', link: '/zhongcao/d1-pm-official-and-zhengzhou' },
            { text: '03 · 搜索 SEO、笔记六大要素与 AI 生产', link: '/zhongcao/d1-pm-seo-and-notes-ai' },
          ],
        },
        {
          text: 'Day 2 · 账号矩阵、风控、GEO 与中台薪酬',
          collapsed: false,
          items: [
            { text: '04 · 账号矩阵、10 秒一码 UGC 与导流', link: '/zhongcao/d2-am-account-matrix' },
            { text: '05 · 平台风控排雷与 16:30 养号提权 SOP', link: '/zhongcao/d2-am-risk-and-warmup-sop' },
            { text: '06 · GEO 问一问/点点控词与商销投流', link: '/zhongcao/d2-pm-geo-and-paid-ads' },
            { text: '07 · 数据经营、6 人中台与薪酬防刷', link: '/zhongcao/d2-pm-data-and-org-system' },
          ],
        },
      ],

      // === 品牌研究 · 长期资产与心智溢价体系（10 篇全量侧边栏） ===
      '/brand/': [
        {
          text: '品牌资产与用户心智（6 篇）',
          collapsed: false,
          items: [
            { text: '品牌研究总览', link: '/brand/' },
            { text: '品牌定位与高效起名法则', link: '/brand/positioning-and-entry' },
            { text: '银弹产品与品牌向上延伸', link: '/brand/silver-bullet-and-upgrade' },
            { text: '感官营销与高毛利溢价', link: '/brand/sensory-and-pricing-power' },
            { text: '消费预期与兴奋度曲线', link: '/brand/user-mindset-and-expectation' },
            { text: '私域真相与客户忠诚度', link: '/brand/private-domain-and-loyalty' },
          ],
        },
        {
          text: '消费品经典深度拆解（4 篇）',
          collapsed: false,
          items: [
            { text: 'HFP × 新锐国货美妆投放与复购', link: '/brand/case-beauty-war' },
            { text: '泡泡玛特、潮玩盲盒与情绪价值', link: '/brand/case-popmart-and-blindbox' },
            { text: '多抓鱼 C2B2C 与高粘性会员品牌', link: '/brand/case-duozhuayu-and-membership' },
            { text: '消费升级与降级周期的品牌跃迁', link: '/brand/case-consumption-waves' },
          ],
        },
      ],
    },

    search: {
      provider: 'local',
      options: {
        _render(src, env, md) {
          // 排除受密码保护的六大私享目录（/content/、/strategy/、/brand/、/selection/、/consumer/、/zhongcao/），防止经公开搜索索引泄露正文
          if (
            env.relativePath.startsWith('content/') ||
            env.relativePath.startsWith('strategy/') ||
            env.relativePath.startsWith('brand/') ||
            env.relativePath.startsWith('selection/') ||
            env.relativePath.startsWith('consumer/') ||
            env.relativePath.startsWith('zhongcao/')
          ) {
            return ''
          }
          const html = md.render(src, env)
          if (env.frontmatter?.search === false) return ''
          return html
        },
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },

    outline: {
      label: '页面导航',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    lastUpdated: {
      text: '最后更新于',
    },

    footer: {
      message: 'Junday Journal Design System · 微信交流：592146145',
      copyright: '© 2026 Junday · junday.net',
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '日刊 / 夜刊',
    lightModeSwitchTitle: '切换为日刊暖纸模式',
    darkModeSwitchTitle: '切换为夜刊深黑模式',
  },
})
