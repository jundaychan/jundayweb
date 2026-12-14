---
title: 提示词模板库：从商业角色系统提示词到 Agent Skills
description: 板块 01 · AI 研究提示词总览。精选全球高星开源商业提示词与 DAIR.AI 权威方法论，面向消费品创始人与业务操盘手，打通从单点提问到可复用 Agent Skills 的三阶跃迁。
---

# 提示词模板库

> **板块 01 · AI 研究 · 指令与角色兵器库** · 所属能力：**能力 03：比竞争对手拥有更多解决问题的技术选择** · 最后更新：2026 年 12 月

::: tip 30 秒速览（核心结论）
- **解决什么问题**：90% 的老板觉得 AI 回答「浮于表面、全是正确的废话」，不是模型太弱，而是缺一套带方法论骨架的 <strong>系统提示词（System Prompt）</strong> 与结构化提问技巧。
- **适合谁看**：消费品创始人、品牌/内容操盘手、电商运营与各业务部门主管。
- **看完立刻拿走**：8 套生产级商业决策系统提示词、20 个高频岗位角色模板、10 项经论文验证的提示词工程技巧，以及把高频提示词升级为 [Agent Skills](/agent-skills/index) 的清晰路径。
:::

<figure class="jd-concept-figure">
  <a class="jd-concept-media" href="https://cdn.junday.net/concepts/ai-prompt-formula.webp" target="_blank" rel="noopener noreferrer" aria-label="查看高清原图：高转化提示词 4 要素公式">
    <img src="https://cdn.junday.net/concepts/ai-prompt-formula.webp" alt="高转化提示词 4 要素公式：一图看懂核心逻辑" width="1536" height="1024" loading="lazy" decoding="async" />
  </a>
  <figcaption>
    <span class="jd-fig-copy"><span class="jd-fig-dot" aria-hidden="true"></span><strong>一图看懂 · 高转化提示词 4 要素公式</strong> — 告别模糊提问，用角色身份、任务受众、边界约束与好样例四模块拼出稳定 S 级输出。</span>
    <a class="jd-fig-zoom" href="https://cdn.junday.net/concepts/ai-prompt-formula.webp" target="_blank" rel="noopener noreferrer">看大图 ↗</a>
  </figcaption>
</figure>

## 一、2026 年底范式跃迁：从 Prompt Engineering 到 Context Engineering

在 2026 年底，**Anthropic Engineering** 与 **吴恩达（DeepLearning.AI）** 均明确指出一个行业分水岭：**单轮「提示词工程（Prompt Engineering）」只是入门基本功，真正的企业级核心能力已经演进为「上下文工程（Context Engineering）」。**

- **提示词工程** 管的是「这一句话怎么措辞更清晰」；
- **上下文工程** 管的是 **「在模型推理的那一瞬间，把最精准的规则、少样本范例、实时检索到的事实、工具定义与工作状态装进上下文窗口，同时把噪音与过期信息拒之门外」**。

换句话说，提示词是把隐性商业判断翻译成 AI 可稳定执行标准的第一步；当你把一条高频提示词跑通后，下一步就是用 **上下文工程 + Agent Skills** 把它变成团队可复用的资产。

<div style="margin:20px 0 26px;padding:20px 18px 16px;border-radius:16px;border:1px solid var(--vp-c-border);background:var(--vp-c-bg-elv);">
  <svg viewBox="0 0 860 248" role="img" aria-label="提示词工程 3 阶跃迁图：从临时问答到角色系统 Prompt 再到可复用 Agent Skills" style="width:100%;height:auto;display:block;font-family:var(--jd-font-sans),sans-serif;">
    <text x="430" y="22" text-anchor="middle" fill="var(--vp-c-text-3)" font-size="11" font-weight="700" letter-spacing="2.2" font-family="var(--jd-font-mono),monospace">PROMPT ENGINEERING · 3-STAGE MATURITY LADDER</text>
    <rect x="20" y="44" width="246" height="132" rx="12" fill="var(--vp-c-bg-soft)" stroke="#C88A2E" stroke-width="1.3" />
    <text x="38" y="68" fill="#C88A2E" font-size="10.5" font-weight="700" font-family="var(--jd-font-mono),monospace">LEVEL 01 · 万能角色与技巧</text>
    <text x="38" y="94" fill="var(--vp-c-text-1)" font-size="17" font-weight="700" font-family="var(--jd-font-serif),serif">单点结构化指令</text>
    <text x="38" y="118" fill="var(--vp-c-text-2)" font-size="12">• 20 个高频业务角色扮演</text>
    <text x="38" y="138" fill="var(--vp-c-text-2)" font-size="12">• 少样本示例 + 思维链 + 提示链</text>
    <text x="38" y="162" fill="#C88A2E" font-size="11" font-weight="600">价值：1 分钟拉升单次回答质量</text>
    <path d="M270 110 L294 110" stroke="var(--vp-c-text-3)" stroke-width="1.5" />
    <polygon points="294,106 300,110 294,114" fill="var(--vp-c-text-3)" />
    <rect x="304" y="44" width="252" height="132" rx="12" fill="rgba(184,74,57,0.09)" stroke="#B84A39" stroke-width="1.5" />
    <text x="322" y="68" fill="#B84A39" font-size="10.5" font-weight="700" font-family="var(--jd-font-mono),monospace">LEVEL 02 · 商业决策大脑</text>
    <text x="322" y="94" fill="var(--vp-c-text-1)" font-size="17" font-weight="700" font-family="var(--jd-font-serif),serif">系统提示词（System Prompt）</text>
    <text x="322" y="118" fill="var(--vp-c-text-2)" font-size="12">• 8 大核心高管/顾问完整框架</text>
    <text x="322" y="138" fill="var(--vp-c-text-2)" font-size="12">• 内置 RICE / AARRR / 财务诊断</text>
    <text x="322" y="162" fill="#B84A39" font-size="11" font-weight="600">价值：让 AI 按资深顾问标准交付</text>
    <path d="M560 110 L584 110" stroke="#2F6F5B" stroke-width="1.5" />
    <polygon points="584,106 590,110 584,114" fill="#2F6F5B" />
    <rect x="594" y="44" width="246" height="132" rx="12" fill="rgba(47,111,91,0.09)" stroke="#2F6F5B" stroke-width="1.5" />
    <text x="612" y="68" fill="#2F6F5B" font-size="10.5" font-weight="700" font-family="var(--jd-font-mono),monospace">LEVEL 03 · 团队复利资产</text>
    <text x="612" y="94" fill="var(--vp-c-text-1)" font-size="17" font-weight="700" font-family="var(--jd-font-serif),serif">封装为 Agent Skills</text>
    <text x="612" y="118" fill="var(--vp-c-text-2)" font-size="12">• 沉淀品牌红线 + 业务 SOP + 案例</text>
    <text x="612" y="138" fill="var(--vp-c-text-2)" font-size="12">• 跨 Claude / Codex / Dify 复用</text>
    <text x="612" y="162" fill="#2F6F5B" font-size="11" font-weight="600">价值：新人也能稳定出 85 分初稿</text>
    <rect x="20" y="192" width="820" height="40" rx="10" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" />
    <text x="430" y="216" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="12">适用模型（2026.12）：全站模板兼容 Claude Fable 5.2 / GPT-6.3 Astra / Gemini 4 / DeepSeek-V4 / Kimi K3 / 豆包 2.1 / Qwen4-Max</text>
  </svg>
</div>

---

## 二、三大板块速查导航（按需求直接进）

| 板块 | 核心内容 | 最适合什么场景 | 开源权威来源 |
|------|----------|--------------|-------------|
| **[商业决策角色](/prompts/business)** | 8 套千字级完整 System Prompt（产品经理 / 销售策略师 / CFO / 增长黑客 / 市场调研 / 运营 / 数据分析 / 客户成功） | 新品立项、经营财务体检、增长审计、供应链与运营排障 | [ai-boost/awesome-prompts](https://github.com/ai-boost/awesome-prompts) |
| **[万能角色扮演](/prompts/roles)** | 20 个精炼高频业务角色（广告策划 / 社媒经理 / CEO / 招聘顾问 / UX / 物流等，附英文原版） | 快速切换视角、头脑风暴、一分钟启动日常营销与管理任务 | [awesome-chatgpt-prompts](https://github.com/f/awesome-chatgpt-prompts)（143K+ Stars） |
| **[提示词工程技巧](/prompts/techniques)** | 10 项经论文实证的方法论（少样本、思维链、思维树、自我一致性、提示链、ReAct、RAG、PAL 等） | 觉得 AI 输出空泛、格式不统一或复杂推理易出错时系统调优 | [DAIR.AI Prompt Engineering Guide](https://github.com/dair-ai/Prompt-Engineering-Guide)（72K+ Stars） |

---

## 三、3 分钟上手 Checklist（拒绝复制完就吃灰）

1. <strong>做重大业务分析（如选品、定价、增长审计）</strong>：打开 [商业决策角色](/prompts/business)，把对应角色完整复制到 **Claude Fable 5.2**、**GPT-6.3 Astra** 或 **DeepSeek-V4 Pro** 的 System Prompt / 对话开头，再附带你的真实品类、价格带与数据背景；
2. **做高频营销与日常沟通**：打开 [万能角色扮演](/prompts/roles)，选好角色，再用「**角色模板 + 我的产品/受众背景 + 输出格式与字数限制**」三段式发给 **豆包 2.1 Pro**；
3. **调优输出质量**：只记住最核心的 3 招——给 2–3 个范例（**少样本提示**）、拆成 3–4 步流水线（**提示链**）、要求展示推理依据（**思维链**），详见 [提示词工程技巧](/prompts/techniques)；
4. **把跑通的模板变成组织复利**：某条提示词你一周用到 3 次以上，就立刻按 [如何设计 Agent Skills](/agent-skills/design) 沉淀成团队共享 Skill。

::: tip 消费品内容专项提示词在哪里？
如果你正在做抖音、小红书爆款短视频拆解与批量脚本生成，本库提供通用商业底座；专门针对 **14 要素爆款拆片与批量统计** 的专用提示词工作台，已沉淀在 [内容营销科学 · AI 提示词总控指南](/content/prompts/guide) 中。
:::

---

## 四、警惕「Context Rot（上下文腐烂）」：窗口越大，越不能乱塞

很多老板听说现在模型都有 1M（百万字级）上下文窗口，就以为「把公司 3 年聊天记录、50 份旧 PPT 和新旧价目表一股脑全丢进去，AI 自然会看懂」。这是 2026 年底最容易翻车的认知误区——一线工程研究称之为 <strong>Context Rot（上下文腐烂）</strong>：随着上下文里混入过多冗余、过时或矛盾的 Token，模型的注意力会被迅速稀释，**不仅 API 账单暴涨，指令遵循度与事实准确率还会显著下滑**。

| 治理动作 | 大白话怎么做 | 消费品实操案例 |
| --- | --- | --- |
| **按需加载（Just-in-Time）** | 只把当前任务必须用到的资料放进窗口，其余交给 [RAG / Agentic Search](/rag/index) 或 [MCP](/mcp/index) 现场查 | 写新品主图卖点只喂该 SKU 参数与竞品 Top 10 差评，不喂整本品牌百科 |
| **裁剪与压缩（Pruning & Compaction）** | 长对话聊过 10 轮或切换新需求时，主动压缩历史只留「已确认结论」，或直接开新窗口 | 写完一轮活动策划后先让 AI 总结 5 条定稿共识，开新会话继续拆执行表 |
| **结构化记忆（Agentic Memory）** | 把品牌调性、禁用词、老客偏好写成简洁固定文档或 `SKILL.md`，跨会话复用 | 不在每次对话里反复啰嗦 500 字背景，改为挂载团队标准 Skill |

---

## 下一步推荐阅读

- **重度商业顾问**：[商业角色系统提示词（8 套完整框架）](/prompts/business)
- **轻量高频角色**：[万能角色扮演提示词（20 个企业精选）](/prompts/roles)
- **系统调优方法**：[提示词工程 10 大技巧与上下文工程（2026.12 实操版）](/prompts/techniques)
- **进阶跃迁**：[Agent Skills 设计与搭建](/agent-skills/index) · [2026.12 模型选型方案](/models/comparison) · [选品量化体检](/product-selection)

> **延伸权威信源**：Anthropic Engineering *Effective Context Engineering for AI Agents*；Andrew Ng / DeepLearning.AI *The Batch*；DAIR.AI *Prompt Engineering Guide*。

<!-- BACKLINKS:START -->
<section class="jd-backlinks" aria-label="概念双向链接网">
<div class="jd-backlinks-head">
<span class="jd-backlinks-kicker">CONCEPT GRAPH · 双向链接网</span>
<h3 class="jd-backlinks-title">概念延伸与反向引用</h3>
</div>
<div class="jd-backlinks-grid">
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">本文提到的核心概念 <span class="jd-backlinks-count">9</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/product-selection" rel="external" target="_self"><span class="jd-backlink-pillar">选品与爆品</span><span class="jd-backlink-name">选品量化体检引擎（30秒互动算账台）</span></a>
<a class="jd-backlink-chip" href="/agent-skills/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Skills 实战教程</span></a>
<a class="jd-backlink-chip" href="/prompts/business"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">商业决策角色系统提示词（8 套完整高管大脑）</span></a>
<a class="jd-backlink-chip" href="/prompts/roles"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">万能角色扮演提示词（20 个高频企业场景精选）</span></a>
<a class="jd-backlink-chip" href="/prompts/techniques"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">提示词工程 10 大技巧（2026.12 商业实操版）</span></a>
<a class="jd-backlink-chip" href="/agent-skills/design"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">如何设计好的 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/rag/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">RAG 知识库：让 AI 基于你的真实业务数据回答</span></a>
<a class="jd-backlink-chip" href="/mcp/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 实战教程：AI 世界的通用 USB-C 接口</span></a>
<a class="jd-backlink-chip" href="/models/comparison"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">2026 年 12 月模型对比与选型方案：全景价目表与 4 类角色抄作业</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">6</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/ai-landing/fde"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">FDE 篇：每个公司都需要一个「AI 落地负责人」</span></a>
<a class="jd-backlink-chip" href="/guide/getting-started"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">如何开始 AI 转型：90 天从老板亲测到全员落地的实操清单</span></a>
<a class="jd-backlink-chip" href="/models/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">模型选择指南（2026.12）：混合路由与全模态速选</span></a>
<a class="jd-backlink-chip" href="/models/audio"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">音频、实时语音与音乐模型（2026.12）：声音克隆、无版权 BGM 与资产沉淀</span></a>
<a class="jd-backlink-chip" href="/models/comparison"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">2026 年 12 月模型对比与选型方案：全景价目表与 4 类角色抄作业</span></a>
<a class="jd-backlink-chip" href="/roadmap"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">学习路线：板块 01 · AI 研究 4 阶段 6 步能力跃迁</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
