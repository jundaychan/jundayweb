# Agent Skills 实战教程

> **板块 01 · AI 研究 · 声明式赋能** · 最后更新：2026-12-20（周度权威信源校准） · **一句话核心价值**：大模型只是「大脑」，**Agent Skills** 才是教给 AI 的「岗位手艺」——通过 **模块化按需加载（Progressive Disclosure）**，把资深运营、产品经理与研发脑子里的默会经验写成可复用规范（`SKILL.md`），既彻底解决全局提示词膨胀导致的「上下文腐烂」，又已与 **MCP**、`AGENTS.md` 共同归入 Linux 基金会 **AAIF** 中立标准，彻底打破厂商锁定。

<figure class="jd-concept-figure">
  <a class="jd-concept-media" href="https://cdn.junday.net/concepts/ai-agent-skills.webp" target="_blank" rel="noopener noreferrer" aria-label="查看高清原图：Agent Skills：把老员工 SOP 变成可复用技能包">
    <img src="https://cdn.junday.net/concepts/ai-agent-skills.webp" alt="Agent Skills：把老员工 SOP 变成可复用技能包：一图看懂核心逻辑" width="1536" height="1024" loading="lazy" decoding="async" />
  </a>
  <figcaption>
    <span class="jd-fig-copy"><span class="jd-fig-dot" aria-hidden="true"></span><strong>一图看懂 · Agent Skills：把老员工 SOP 变成可复用技能包</strong> — 将散落的经验与长提示词封装为标准 Skill 文件夹，实现全团队按需加载与一键复用。</span>
    <a class="jd-fig-zoom" href="https://cdn.junday.net/concepts/ai-agent-skills.webp" target="_blank" rel="noopener noreferrer">看大图 ↗</a>
  </figcaption>
</figure>

## 适用场景与前置条件

- **适用场景**：团队已有明确重复 SOP（如爆款笔记拆解、新品卖点提炼、广告法违禁词审核、周报数据汇总、订单异常排查），但每次都要重新粘贴一大段提示词、不同员工产出质量参差不齐。
- **核心前置认知**：**声明「我会什么」比编排「每一步出意外怎么办」杠杆高 10 倍。** 真正高效的进阶路线不是先啃复杂工作流，而是：

```text
学会对话 → 用现成工具 → 写自己的 Skill（封装手艺） → 接 MCP（连外部系统） → 编排 Agent 体系
```

---

## 一、Skill × MCP × RAG 三位一体架构

<div style="margin:24px 0;padding:22px 18px 18px;border-radius:16px;border:1px solid var(--vp-c-border);background:var(--vp-c-bg-elv);">
  <svg viewBox="0 0 820 318" role="img" aria-label="Skill、MCP 与 RAG 三位一体能力架构图" style="width:100%;height:auto;display:block;font-family:var(--jd-font-sans),sans-serif;">
    <text x="16" y="22" fill="var(--vp-c-text-3)" font-size="11" font-weight="700" letter-spacing="1.4" font-family="var(--jd-font-mono),monospace">CAPABILITY ARCHITECTURE · SKILL × MCP × RAG 协同关系</text>
    <rect x="210" y="38" width="400" height="58" rx="11" fill="rgba(184,74,57,0.10)" stroke="#B84A39" stroke-opacity="0.55" />
    <text x="410" y="63" text-anchor="middle" fill="#B84A39" font-size="13.5" font-weight="700">AI Agent 大脑（模型与调度引擎）</text>
    <text x="410" y="83" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11.5">Claude Fable 5.2 · GPT-6.3 Astra · Gemini 4 · DeepSeek-V4</text>
    <line x1="300" y1="96" x2="146" y2="132" stroke="#B84A39" stroke-opacity="0.55" stroke-width="1.5" />
    <line x1="410" y1="96" x2="410" y2="132" stroke="var(--vp-c-yellow-1)" stroke-opacity="0.65" stroke-width="1.5" />
    <line x1="520" y1="96" x2="674" y2="132" stroke="var(--vp-c-green-1)" stroke-opacity="0.6" stroke-width="1.5" />
    <rect x="16" y="132" width="256" height="114" rx="11" fill="rgba(184,74,57,0.08)" stroke="#B84A39" stroke-opacity="0.45" />
    <text x="32" y="156" fill="#B84A39" font-size="12" font-weight="700" font-family="var(--jd-font-mono),monospace">01 · AGENT SKILLS（手艺）</text>
    <text x="32" y="178" fill="var(--vp-c-text-1)" font-size="13" font-weight="700">封装岗位 SOP 与验收标准</text>
    <text x="32" y="200" fill="var(--vp-c-text-2)" font-size="11.5">· 标准化 SKILL.md 目录与脚本</text>
    <text x="32" y="218" fill="var(--vp-c-text-2)" font-size="11.5">· 写文案规范 / 违禁词审核 / 选品打分</text>
    <text x="32" y="236" fill="var(--vp-c-text-2)" font-size="11.5">· 一次沉淀，跨 Agent 零锁定复用</text>
    <rect x="282" y="132" width="256" height="114" rx="11" fill="rgba(184,122,30,0.11)" stroke="var(--vp-c-yellow-1)" stroke-opacity="0.5" />
    <text x="298" y="156" fill="var(--vp-c-yellow-1)" font-size="12" font-weight="700" font-family="var(--jd-font-mono),monospace">02 · MCP 协议（插口）</text>
    <text x="298" y="178" fill="var(--vp-c-text-1)" font-size="13" font-weight="700">连接外部业务系统的 USB-C</text>
    <text x="298" y="200" fill="var(--vp-c-text-2)" font-size="11.5">· 读写飞书/钉钉/数据库/ERP</text>
    <text x="298" y="218" fill="var(--vp-c-text-2)" font-size="11.5">· 查订单物流、拉投放数据、发通知</text>
    <text x="298" y="236" fill="var(--vp-c-text-2)" font-size="11.5">· 统一权限隔离与审计日志</text>
    <rect x="548" y="132" width="256" height="114" rx="11" fill="var(--vp-c-green-soft)" stroke="var(--vp-c-green-1)" stroke-opacity="0.48" />
    <text x="564" y="156" fill="var(--vp-c-green-1)" font-size="12" font-weight="700" font-family="var(--jd-font-mono),monospace">03 · RAG 知识库（记忆）</text>
    <text x="564" y="178" fill="var(--vp-c-text-1)" font-size="13" font-weight="700">检索企业最新私有事实</text>
    <text x="564" y="200" fill="var(--vp-c-text-2)" font-size="11.5">· 商品参数表 / 尺码库 / 售后政策</text>
    <text x="564" y="218" fill="var(--vp-c-text-2)" font-size="11.5">· 品牌手册 / 历史爆款拆解案例</text>
    <text x="564" y="236" fill="var(--vp-c-text-2)" font-size="11.5">· 严控幻觉，回答必带出处溯源</text>
    <rect x="16" y="260" width="788" height="44" rx="9" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-border)" />
    <text x="410" y="287" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="12.5" font-weight="600">消费品公司实战闭环：RAG 供事实 × Skill 控标准 × MCP 执行动作 ＝ 可复现的团队产能复利</text>
  </svg>
</div>

---

## 二、为什么 2026 年底必须先写 Skill（Anthropic 渐进式披露架构）

- **平衡「提示词膨胀」与「上下文盲区」的最佳工程解**：很多团队一开始把公司 20 份 SOP 全塞进系统提示词，结果每次对话白烧上万 Token 还引发 **Context Rot（上下文腐烂）**；如果不塞，AI 又不懂公司规矩。**Anthropic 提出的 Agent Skills 模块化按需加载（Progressive Disclosure，渐进式披露）** 彻底终结了这个两难：
  1. **L1 元数据索引层（常驻，仅几十 Token）**：启动时只告诉 Agent「公司有哪几个 Skill、各自叫什么、什么时候触发」；
  2. **L2 技能正文层（命中才加载）**：只有用户真的要写小红书种草或审广告法时，才按需读取对应 `SKILL.md` 正文；
  3. **L3 附带参考与脚本层（执行到具体步骤才加载）**：范文库 `references/` 与校验脚本 `scripts/` 按需读取或直接执行，不占多余窗口！
- **把默会知识显性化**：十年经验的消费品运营做活动复盘、审主图卖点靠的是「手感」。把这套手感写成结构化 Skill，新人调用也能稳定产出 85 分基准线。
- **跨平台零锁定与 2026-12-20 重大合流（AAIF + Skills over MCP GA）**：
  - **Linux 基金会 AAIF 统一托管**：**Agent Skills（`SKILL.md`）**、**[MCP 协议](/mcp/index)** 与项目总宪章 **`AGENTS.md`** 已正式归入 Linux 基金会旗下的中立组织 **Agentic AI Foundation（AAIF，由 Anthropic、OpenAI、Google、AWS、Microsoft 共建）**。老板再也不用担心「今天给公司写了 20 个 Skill，明年换模型平台全部重写」。
  - **Skills over MCP 全面转正（2026-12-18 GA）**：Simon Willison 用大白话把两者的合体讲得透彻极了——**Skill 是书架上的「菜谱卡」**（平时只露标题省额度，用到才翻开看步骤），**MCP 是带保安亭的「外部供货商」**（把账号密钥锁在上下文外面）；合体后的 **Skills over MCP** 等于「供货商送货上门时自带官方操作说明书」，企业把内部系统封装成 MCP 后，连带着把操作 SOP 一起自动分发给所有接入的 AI，新人零学习成本直接上手。

<figure class="jd-concept-figure">
  <a class="jd-concept-media" href="https://cdn.junday.net/concepts/ai-aaif-skills-over-mcp.webp" target="_blank" rel="noopener noreferrer" aria-label="查看高清原图：带说明书的工具箱：MCP 与 Skill 合体">
    <img src="https://cdn.junday.net/concepts/ai-aaif-skills-over-mcp.webp" alt="带说明书的工具箱：MCP 与 Skill 合体：一图看懂核心逻辑" width="1536" height="1024" loading="lazy" decoding="async" />
  </a>
  <figcaption>
    <span class="jd-fig-copy"><span class="jd-fig-dot" aria-hidden="true"></span><strong>一图看懂 · 带说明书的工具箱：MCP 与 Skill 合体</strong> — 规矩装进菜谱卡（Skill），钥匙锁进保安亭（MCP），在 AAIF 统一标准下实现接通即会用、跨平台零锁定。</span>
    <a class="jd-fig-zoom" href="https://cdn.junday.net/concepts/ai-aaif-skills-over-mcp.webp" target="_blank" rel="noopener noreferrer">看大图 ↗</a>
  </figcaption>
</figure>

---

## 三、系列导览与行动清单

| 篇目 | 解决什么问题 | 建议对象 |
| --- | --- | --- |
| [什么是 Agent Skills](/agent-skills/what) | 3 分钟理清 Skill 的原理、4 类形态与 MCP 的区别 | 全员入门 |
| [如何设计好的 Skills](/agent-skills/design) | 6 条防错铁律 + 5 种设计模式 + 风险审批分级 | 业务负责人 / 产品 / 研发 |
| [手把手搭建教程](/agent-skills/build) | 跨平台 `SKILL.md`、扣子零代码、Dify 与 API 四条落地路径 | 动手实践者 |
| [实战案例](/agent-skills/cases) | 电商客服、消费品运营、内容生产与财务审核 4 套蓝图 | 找落地模板的团队 |
| [热门 Skills 推荐](/agent-skills/recommended) | 按营销、电商、客服、数据、自动化整理的可复用资源 | 想直接抄作业的团队 |

---

## 下一步去哪

- 零基础第一篇：[什么是 Agent Skills](/agent-skills/what)
- 给 Skill 接上真实业务数据：[MCP 实战教程](/mcp/index) · [RAG 知识库教程](/rag/index)

> **延伸权威信源（2026-12-20 校准）**：Anthropic Engineering *Skills over MCP GA*（2026-12-18）、*Equipping Agents for the Real World with Agent Skills* & *Effective Context Engineering*；Linux Foundation *Agentic AI Foundation (AAIF)*；Simon Willison 工程笔记。

<!-- BACKLINKS:START -->
<section class="jd-backlinks" aria-label="概念双向链接网">
<div class="jd-backlinks-head">
<span class="jd-backlinks-kicker">CONCEPT GRAPH · 双向链接网</span>
<h3 class="jd-backlinks-title">概念延伸与反向引用</h3>
</div>
<div class="jd-backlinks-grid">
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">本文提到的核心概念 <span class="jd-backlinks-count">7</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/mcp/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 实战教程：AI 世界的通用 USB-C 接口</span></a>
<a class="jd-backlink-chip" href="/agent-skills/what"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">什么是 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/agent-skills/design"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">如何设计好的 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/agent-skills/build"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">手把手搭建 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/agent-skills/cases"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Skills 实战案例：消费品与企业 4 套蓝图</span></a>
<a class="jd-backlink-chip" href="/agent-skills/recommended"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">热门 Skills 与开源模板推荐（2026 年 12 月）</span></a>
<a class="jd-backlink-chip" href="/rag/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">RAG 知识库：让 AI 基于你的真实业务数据回答</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">12</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-guide/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent 搭建实战指南：从 0 到生产级运行</span></a>
<a class="jd-backlink-chip" href="/agent-harness/how"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">怎么搭建 Agent Harness：5 种认证模式、通用原语与选型</span></a>
<a class="jd-backlink-chip" href="/agent-harness/why"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">为什么要懂 Agent Harness：为什么 90% 的 Agent 死在上线前</span></a>
<a class="jd-backlink-chip" href="/ai-landing/agents"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent 篇：企业如何用好 AI 智能体</span></a>
<a class="jd-backlink-chip" href="/ai-landing/fde"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">FDE 篇：每个公司都需要一个「AI 落地负责人」</span></a>
<a class="jd-backlink-chip" href="/ai-landing/llm"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">大模型篇：选对组合、降级省钱与上下文工程</span></a>
<a class="jd-backlink-chip" href="/ai-landing/pitfalls"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">避坑篇：95% 企业 AI 项目失败的 10 大模式</span></a>
<a class="jd-backlink-chip" href="/ai-org/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">AI 组织与工具哲学总纲 · 看懂最牛的 AI 工具，就看懂了未来公司的管理</span></a>
<a class="jd-backlink-chip" href="/ai-org/consumer-company-blueprint"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">落地消费品公司蓝图：20 人小团队怎么用这套工具哲学干出 200 人的战斗力？</span></a>
<a class="jd-backlink-chip" href="/ai-org/crossborder-ecom-management"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">跨境电商公司的 AI 时代管理：8–12 人精兵如何打赢全球多市场（附软件 vs 跨境对照）</span></a>
<a class="jd-backlink-chip" href="/ai-org/crossborder-ecom-playbook"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">跨境电商 AI 全链路实操与分钱手册：VOC、GEO、投流防坑与工作流版税</span></a>
<a class="jd-backlink-chip" href="/ai-org/factory-outer-inner-loop"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">拆解 Factory（Droids）：外环归人、内环归 AI，把公司经验变成可复用的「数字流水线」</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
