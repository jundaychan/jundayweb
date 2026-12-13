import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'AI 商业指南',
  description: '面向企业创始人的 AI 概念普及与实践指南',

  head: [
    ['meta', { name: 'robots', content: 'noindex, nofollow, noarchive, nosnippet, noimageindex' }],
    ['meta', { name: 'googlebot', content: 'noindex, nofollow, noarchive, nosnippet, noimageindex' }],
    ['meta', { name: 'baiduspider', content: 'noindex, nofollow' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'author', content: 'Junday' }],
    ['meta', { name: 'keywords', content: 'Junday, 个人品牌, 内容营销, AI商业指南, 人工智能, 企业AI, 品牌增长, 大语言模型, AI转型' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Junday' }],
    ['meta', { property: 'og:title', content: 'Junday — 内容营销 · AI · 品牌' }],
    ['meta', { property: 'og:description', content: '用 AI 重构内容营销，做有复利的个人与商业品牌。涵盖《AI 商业指南》、消费品选品量化体检与企业最小盈利模型。' }],
    ['meta', { property: 'og:url', content: 'https://junday.net/' }],
    ['meta', { property: 'og:image', content: 'https://junday.net/og-image.png' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Junday — 内容营销 · AI · 品牌' }],
    ['meta', { name: 'twitter:description', content: '用 AI 重构内容营销，做有复利的个人与商业品牌。' }],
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
    siteTitle: 'Junday / 商业指南',

    // 导航栏：跨站品牌统一入口 + 学习曲线
    nav: [
      { text: '首页', link: '/' },
      { text: '指南首页', link: '/guide/' },
      { text: '学习路线', link: '/roadmap' },
      {
        text: '学会对话',
        items: [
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
              { text: '模板库概览', link: '/prompts/index' },
              { text: '商业决策角色', link: '/prompts/business' },
              { text: '万能角色扮演', link: '/prompts/roles' },
              { text: '提示词工程技巧', link: '/prompts/techniques' },
            ],
          },
          {
            text: '概念速查',
            items: [
              { text: 'AI 100概念', link: '/ai100/index' },
              { text: 'AI编程 100概念', link: '/aicode100/index' },
            ],
          },
        ],
      },
      {
        text: '用现成能力',
        items: [
          {
            text: 'AI工具实测',
            items: [
              { text: '工具对比总览', link: '/tools/index' },
              { text: '文字AI工具', link: '/tools/writing' },
              { text: 'AI作图工具', link: '/tools/image' },
              { text: 'AI视频工具', link: '/tools/video' },
              { text: 'AI客服工具', link: '/tools/service' },
              { text: '执行型 Agent', link: '/tools/coding-agents' },
            ],
          },
          {
            text: '模型选择',
            items: [
              { text: '模型选择指南', link: '/models/index' },
              { text: '模型对比', link: '/models/comparison' },
            ],
          },
        ],
      },
      {
        text: '写Skill + 接MCP',
        items: [
          {
            text: 'Agent Skills（写Skill）',
            items: [
              { text: '系列概览', link: '/agent-skills/index' },
              { text: '什么是 Skills', link: '/agent-skills/what' },
              { text: '如何设计 Skills', link: '/agent-skills/design' },
              { text: '手把手搭建', link: '/agent-skills/build' },
              { text: '实战案例', link: '/agent-skills/cases' },
              { text: '热门 Skills 推荐', link: '/agent-skills/recommended' },
            ],
          },
          {
            text: 'MCP 实战（接MCP）',
            items: [
              { text: '什么是 MCP', link: '/mcp/index' },
              { text: '快速上手', link: '/mcp/setup' },
              { text: 'MCP 生态', link: '/mcp/ecosystem' },
              { text: '搭建自己的 MCP', link: '/mcp/build' },
              { text: '安全须知', link: '/mcp/security' },
            ],
          },
          {
            text: 'RAG 知识库（给AI喂数据）',
            items: [
              { text: 'RAG 是什么', link: '/rag/index' },
              { text: '搭建知识库', link: '/rag/build' },
              { text: '优化和排错', link: '/rag/optimize' },
            ],
          },
        ],
      },
      {
        text: 'Agent + 体系',
        items: [
          {
            text: '搭 Agent',
            items: [
              { text: 'AI Agent 是什么', link: '/concepts/agents' },
              { text: '搭建第一个 Agent', link: '/agent-guide/first-agent' },
              { text: '测试和评估', link: '/agent-guide/testing' },
              { text: '上生产', link: '/agent-guide/production' },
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
            text: '工作流编排',
            items: [
              { text: '工作流是什么', link: '/workflow/index' },
              { text: '平台实操指南', link: '/workflow/platforms' },
              { text: '常用配方', link: '/workflow/recipes' },
            ],
          },
          {
            text: '系统构建：企业落地',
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
            text: '系统构建：电商AI',
            items: [
              { text: '概览', link: '/ecommerce/index' },
              { text: 'AI作图革命', link: '/ecommerce/ai-image' },
              { text: '生图实操框架', link: '/ecommerce/image-framework' },
              { text: '爆款裂变与获客', link: '/ecommerce/growth' },
              { text: '组织管理与智能体', link: '/ecommerce/management' },
            ],
          },
          {
            text: '商业方法论专题',
            items: [
              { text: '内容营销科学', link: '/content-science', target: '_self' },
              { text: '选品量化体检', link: '/product-selection', target: '_self' },
              { text: '最小盈利模型', link: '/min-profit-model', target: '_self' },
            ],
          },
        ],
      },
      {
        text: '内容科学',
        items: [
          { text: '交互总控台', link: '/content-science', target: '_self' },
          { text: '完整知识库（47 篇）', link: '/content/' },
          { text: '一页速查卡', link: '/content/overview/quick-card' },
          { text: '14 要素字典', link: '/content/overview/dictionary' },
          { text: 'AI 提示词库', link: '/content/prompts/guide' },
          { text: '类目实战手册', link: '/content/cases/' },
        ],
      },
      {
        text: '商业专题',
        items: [
          { text: '内容营销科学', link: '/content-science', target: '_self' },
          { text: '选品量化体检', link: '/product-selection', target: '_self' },
          { text: '最小盈利模型', link: '/min-profit-model', target: '_self' },
          { text: 'AI 日报', link: '/digest/' },
          { text: '信息源推荐', link: '/sources' },
          { text: '常见问题', link: '/faq' },
          { text: '付费咨询', link: '/consulting' },
          { text: '关于 Junday', link: '/about' },
        ],
      },
    ],

    // 侧边栏：按学习阶段分组
    sidebar: {
      // === 阶段一：学会对话 ===
      '/guide/': [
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

      // === 内容营销科学体系（47 篇全量侧边栏） ===
      '/content/': [
        {
          text: '导览与总览',
          collapsed: false,
          items: [
            { text: '知识库首页', link: '/content/' },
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
      ],
    },

    search: {
      provider: 'local',
      options: {
        _render(src, env, md) {
          // 排除受密码保护的 /content/ 私享文档，防止经公开搜索索引泄露正文
          if (env.relativePath.startsWith('content/')) return ''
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
