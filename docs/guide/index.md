---
layout: home
title: 板块 01 · AI 研究 — Junday AI 商业指南
description: 面向消费品创始人与业务操盘手的 AI 商业实战指南（2026.12 焕新）。承载 Junday「能力 03：比竞争对手拥有更多解决问题的技术选择」，覆盖 4 阶段路线、旗舰模型实测、提示词与 Agent Skills 体系。

hero:
  name: "板块 01 · AI 研究"
  text: "比竞争对手拥有更多解决问题的技术选择"
  tagline: 《AI 商业指南》· 2026-12-20 周度权威信源同步。面向消费品创始人、品牌主理人与业务操盘手：从对话基础到多 Agent 并发编排，200+ 核心概念、模型工具实测与可复用工程手册，全部开源免费。
  actions:
    - theme: brand
      text: AI 组织与工具哲学（道）→
      link: /ai-org/
    - theme: alt
      text: 7 步全景方法论 ↗
      link: /methodology
      rel: external
      target: _self
    - theme: alt
      text: 4 阶段学习路线
      link: /roadmap
    - theme: alt
      text: 2026.12 模型选型矩阵
      link: /models/comparison

features:
  - title: "4 阶段 × 6 步，跳出聊天框困局"
    details: "对话基础 → 工具提效 → Agent Skills + MCP 接业务数据 → 多 Agent 并发编排 + 决策模型分流，60+ 篇体系化实战。"
    link: /roadmap
    linkText: 查看完整路线
  - title: "2026.12 模型全景实测，不交智商税"
    details: "GPT-6.3 Astra、Claude Fable 5.2、Gemini 4 / Decision 1、DeepSeek-V4、Kimi K3、Qwen4-Max、豆包 2.1 与视觉视频主力一表看清。"
    link: /models/comparison
    linkText: 看模型选型表
  - title: "提示词模板 × Skills 直接抄作业"
    details: "从商业决策系统提示词、20 个高频业务角色，一路升级到可跨平台复用的 Agent Skills，把老员工经验变成组织资产。"
    link: /prompts/index
    linkText: 拿模板与方法
  - title: "消费品与电商 AI 全链路落地"
    details: "Nano Banana 3 + 即梦 Seedance 2.6（50 素材锁品）+ 可灵 4.5（480p 草稿先测款），单张主图压至几毛钱，跑通一品多链接裂变与智能体替代 SOP。"
    link: /ecommerce/index
    linkText: 看电商实战
  - title: "为什么 95% 的 AI 项目没有回报？"
    details: "不是模型不够强，而是把 93% 预算花在买工具、却停留在零散聊天框。用一线案例与避坑清单，先算清 ROI 再动手。"
    link: /ai-landing/pitfalls
    linkText: 看避坑清单
  - title: "串联选品与内容科学，形成复利"
    details: "AI 研究提供工程与工具杠杆，与《选品量化体检》和《内容营销科学》深度咬合，打造以 AI 驱动的消费品创新公司。"
    link: /content-science
    linkText: 进入内容科学
    rel: external
    target: _self
---

<style>
.journal-guide-body {
  max-width: 1020px;
  margin: 0 auto;
  padding: 48px 24px 72px;
}
.journal-sec-head {
  text-align: center;
  margin: 56px 0 28px;
}
.journal-sec-head:first-child {
  margin-top: 8px;
}
.journal-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--jd-font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
  margin-bottom: 10px;
}
.journal-eyebrow::before {
  content: "";
  width: 16px;
  height: 1.5px;
  background: var(--vp-c-brand-1);
}
.journal-guide-body h2 {
  text-align: center;
  font-family: var(--jd-font-serif);
  font-size: clamp(26px, 3vw, 34px);
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin: 0 0 8px 0;
  padding: 0;
  border: none;
  letter-spacing: -0.02em;
}
.journal-guide-body .subtitle {
  text-align: center;
  color: var(--vp-c-text-2);
  margin: 0 auto;
  max-width: 680px;
  font-size: 15px;
  line-height: 1.7;
}
.tldr-panel {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin: 0 0 24px;
}
@media (max-width: 768px) {
  .tldr-panel { grid-template-columns: 1fr; }
}
.tldr-item {
  border: 1px solid var(--vp-c-border);
  border-top: 2.5px solid var(--vp-c-brand-1);
  border-radius: 14px;
  padding: 20px;
  background: var(--vp-c-bg-elv);
}
.tldr-item.tone-gold { border-top-color: #C88A2E; }
.tldr-item.tone-moss { border-top-color: #2F6F5B; }
.tldr-kicker {
  font-family: var(--jd-font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--vp-c-brand-1);
  margin-bottom: 6px;
}
.tldr-item.tone-gold .tldr-kicker { color: #C88A2E; }
.tldr-item.tone-moss .tldr-kicker { color: #2F6F5B; }
.tldr-item h3 {
  margin: 0 0 8px;
  font-family: var(--jd-font-serif);
  font-size: 17px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.tldr-item p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.68;
  color: var(--vp-c-text-2);
}
.svg-frame {
  border: 1px solid var(--vp-c-border);
  border-radius: 16px;
  padding: 22px 20px 18px;
  background: var(--vp-c-bg-elv);
  margin: 20px 0 0;
}
.pain-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
@media (max-width: 640px) {
  .pain-grid { grid-template-columns: 1fr; }
}
.pain-card {
  border: 1px solid var(--vp-c-border);
  border-radius: 14px;
  padding: 24px;
  background: var(--vp-c-bg-elv);
  transition: border-color 0.22s ease, transform 0.22s ease, box-shadow 0.22s ease;
}
.pain-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
  box-shadow: 0 12px 28px -14px rgba(23, 22, 20, 0.14);
}
.pain-card .pain-idx {
  display: inline-block;
  font-family: var(--jd-font-mono);
  font-size: 11px;
  color: var(--vp-c-brand-1);
  letter-spacing: 0.12em;
  margin-bottom: 8px;
}
.pain-card h3 {
  margin: 0 0 8px 0;
  font-family: var(--jd-font-serif);
  font-size: 18px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.pain-card p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.75;
}
.data-bar {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  padding: 34px 28px;
  background: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-border);
  border-radius: 16px;
}
@media (max-width: 768px) {
  .data-bar { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 480px) {
  .data-bar { grid-template-columns: 1fr; }
}
.data-item {
  text-align: center;
}
.data-item .number {
  font-family: var(--jd-font-mono);
  font-size: 34px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  display: block;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.data-item .label {
  font-size: 13.5px;
  color: var(--vp-c-text-1);
  font-weight: 500;
  margin-top: 8px;
  display: block;
  line-height: 1.5;
}
.data-item .label small {
  display: block;
  margin-top: 3px;
  font-family: var(--jd-font-mono);
  font-size: 11px;
  color: var(--vp-c-text-3);
}
.roadmap {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 10px;
}
.roadmap .step {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 10px 18px;
  border: 1px solid var(--vp-c-border);
  border-radius: 999px;
  background: var(--vp-c-bg-elv);
  font-size: 14px;
  font-weight: 600;
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.roadmap .step:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}
.roadmap .step .num {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
  color: #F9F7F2;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--jd-font-mono);
  font-size: 11px;
  font-weight: 700;
  flex-shrink: 0;
}
.roadmap .step a {
  color: var(--vp-c-text-1);
  text-decoration: none;
  border: none;
}
.roadmap .arrow {
  color: var(--vp-c-text-3);
  font-family: var(--jd-font-mono);
  font-size: 14px;
  user-select: none;
}
.tools-matrix {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
@media (max-width: 820px) {
  .tools-matrix { grid-template-columns: 1fr; }
}
.tool-portal-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
  padding: 24px;
  border-radius: 16px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  text-decoration: none !important;
  transition: border-color 0.22s ease, transform 0.22s ease;
}
.tool-portal-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}
.tool-portal-kicker {
  font-family: var(--jd-font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
}
.tool-portal-card h3 {
  margin: 6px 0 8px;
  font-family: var(--jd-font-serif);
  font-size: 19px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.tool-portal-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.72;
  color: var(--vp-c-text-2);
}
.tool-portal-cta {
  font-family: var(--jd-font-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
.about-me {
  padding: 34px 30px;
  background: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-border);
  border-radius: 16px;
  display: flex;
  gap: 30px;
  align-items: center;
}
@media (max-width: 640px) {
  .about-me { flex-direction: column; text-align: center; padding: 26px 20px; }
}
.about-me .qr-wrap {
  flex-shrink: 0;
}
.about-me .qr-wrap img {
  width: 152px;
  height: 152px;
  border-radius: 12px;
  object-fit: cover;
  border: 1px solid var(--vp-c-border);
}
.about-me .info h3 {
  margin: 0 0 10px 0;
  font-family: var(--jd-font-serif);
  font-size: 22px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.about-me .info p {
  margin: 0 0 8px 0;
  color: var(--vp-c-text-2);
  font-size: 14.5px;
  line-height: 1.78;
}
.about-me .wechat-id {
  display: inline-block;
  margin-top: 12px;
  padding: 8px 20px;
  background: var(--vp-c-brand-1);
  color: #F9F7F2;
  border-radius: 999px;
  font-family: var(--jd-font-mono);
  font-size: 13px;
  font-weight: 600;
}
.authority-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
@media (max-width: 820px) {
  .authority-grid { grid-template-columns: 1fr; }
}
.authority-card {
  border: 1px solid var(--vp-c-border);
  border-radius: 14px;
  padding: 20px;
  background: var(--vp-c-bg-elv);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.authority-kicker {
  font-family: var(--jd-font-mono);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
}
.authority-card h3 {
  margin: 0;
  font-family: var(--jd-font-serif);
  font-size: 16.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.authority-card p {
  margin: 0;
  font-size: 13px;
  line-height: 1.68;
  color: var(--vp-c-text-2);
}
</style>

<div class="journal-guide-body">
  <div class="journal-sec-head">
    <span class="journal-eyebrow">30-SECOND BRIEF · 板块 01 战略定位</span>
    <h2>为什么消费品公司必须先修「AI 研究」？</h2>
    <p class="subtitle">本板块直接承载 Junday「打造以 AI 驱动的消费品创新公司」中的核心能力 03——用工程与工具选择的多样性，把选品判断与内容产能放大一个量级。</p>
  </div>
  <div class="tldr-panel">
    <div class="tldr-item">
      <div class="tldr-kicker">01 / SOLVES</div>
      <h3>解决什么核心问题</h3>
      <p>打破「买了会员却只当聊天框用」的低效陷阱，建立从模型选型、提示词工程到 Skills / MCP / 多 Agent 编排的完整技术选型库。</p>
    </div>
    <div class="tldr-item tone-gold">
      <div class="tldr-kicker">02 / FOR WHOM</div>
      <h3>最适合谁立刻读</h3>
      <p>消费品创始人、电商/品牌操盘手、内容营销负责人，以及准备用 AI 把小团队做出大公司产出的一人公司与业务骨干。</p>
    </div>
    <div class="tldr-item tone-moss">
      <div class="tldr-kicker">03 / TAKEAWAY</div>
      <h3>看完立刻能拿走</h3>
      <p>1 张 2026.12 角色模型抄作业表、4 阶段落地路线图、28 套即拿即用商业提示词，以及<a href="/ai-org/" style="color:var(--vp-c-brand-1);font-weight:600;text-decoration:none;border-bottom:1px solid var(--vp-c-brand-1);">12 篇《AI 组织与工具哲学》</a>——帮你从个人提效的「术」跃迁到拆解 Orca / T3 / Linear / Factory 及软件与跨境管理的公司级「道」。</p>
    </div>
  </div>
  <figure class="jd-concept-figure">
    <a class="jd-concept-media" href="https://cdn.junday.net/concepts/ai-what-is-ai.webp" target="_blank" rel="noopener noreferrer" aria-label="查看高清原图：AI 的本质：业务放大器，不是替代人">
      <img src="https://cdn.junday.net/concepts/ai-what-is-ai.webp" alt="AI 的本质：业务放大器，不是替代人：一图看懂核心逻辑" width="1536" height="1024" loading="lazy" decoding="async" />
    </a>
    <figcaption>
      <span class="jd-fig-copy"><span class="jd-fig-dot" aria-hidden="true"></span><strong>一图看懂 · AI 的本质：业务放大器，不是替代人</strong> — 从把 AI 当搜索引擎的误区，转向提效降本、复制经验、重塑增长的三层商业杠杆。</span>
      <a class="jd-fig-zoom" href="https://cdn.junday.net/concepts/ai-what-is-ai.webp" target="_blank" rel="noopener noreferrer">看大图 ↗</a>
    </figcaption>
  </figure>
  <div class="svg-frame">
    <svg viewBox="0 0 860 278" role="img" aria-label="Junday 消费品创新公司三大核心能力闭环与板块 01 AI 研究定位" style="width:100%;height:auto;display:block;font-family:var(--jd-font-sans),sans-serif;">
      <text x="430" y="22" text-anchor="middle" fill="var(--vp-c-text-3)" font-size="11" font-weight="700" letter-spacing="2.2" font-family="var(--jd-font-mono),monospace">JUNDAY OPERATING SYSTEM · AI-DRIVEN CONSUMER INNOVATION</text>
      <rect x="20" y="38" width="252" height="114" rx="12" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" stroke-width="1.2" />
      <text x="38" y="64" fill="#C88A2E" font-size="11" font-weight="700" font-family="var(--jd-font-mono),monospace">CAPABILITY 01 · 选品与爆品</text>
      <text x="38" y="92" fill="var(--vp-c-text-1)" font-size="19" font-weight="700" font-family="var(--jd-font-serif),serif">选对高胜率品类</text>
      <text x="38" y="116" fill="var(--vp-c-text-2)" font-size="12.5">23 维消费品基本面 × V2.0 方程</text>
      <text x="38" y="136" fill="var(--vp-c-text-3)" font-size="11.5">/product-selection · 算清真净利</text>
      <rect x="304" y="38" width="252" height="114" rx="12" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" stroke-width="1.2" />
      <text x="322" y="64" fill="#2F6F5B" font-size="11" font-weight="700" font-family="var(--jd-font-mono),monospace">CAPABILITY 02 · 内容科学</text>
      <text x="322" y="92" fill="var(--vp-c-text-1)" font-size="19" font-weight="700" font-family="var(--jd-font-serif),serif">规模化复现爆款内容</text>
      <text x="322" y="116" fill="var(--vp-c-text-2)" font-size="12.5">14 维内容要素 × 乘法木桶模型</text>
      <text x="322" y="136" fill="var(--vp-c-text-3)" font-size="11.5">/content-science · 批量造信任</text>
      <rect x="588" y="38" width="252" height="114" rx="12" fill="rgba(184,74,57,0.10)" stroke="#B84A39" stroke-width="1.6" />
      <text x="606" y="64" fill="#B84A39" font-size="11" font-weight="700" font-family="var(--jd-font-mono),monospace">CAPABILITY 03 · 本板块（AI 研究）</text>
      <text x="606" y="92" fill="var(--vp-c-text-1)" font-size="19" font-weight="700" font-family="var(--jd-font-serif),serif">拥有更多技术选择</text>
      <text x="606" y="116" fill="var(--vp-c-text-2)" font-size="12.5">模型路由 × Skills × MCP × 多 Agent</text>
      <text x="606" y="136" fill="#B84A39" font-size="11.5" font-weight="600">★ 当前所在：全链路效率与成本杠杆</text>
      <path d="M276 95 L298 95" stroke="var(--vp-c-text-3)" stroke-width="1.5" stroke-linecap="round" />
      <polygon points="298,91 304,95 298,99" fill="var(--vp-c-text-3)" />
      <path d="M560 95 L582 95" stroke="#B84A39" stroke-width="1.6" stroke-linecap="round" />
      <polygon points="582,91 588,95 582,99" fill="#B84A39" />
      <rect x="20" y="174" width="820" height="86" rx="12" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" stroke-width="1" />
      <text x="40" y="198" fill="#B84A39" font-size="11" font-weight="700" letter-spacing="1.4" font-family="var(--jd-font-mono),monospace">PLATE 01 ENGINE · 四阶段能力跃迁（2026.12 实操标准）</text>
      <rect x="40" y="210" width="176" height="36" rx="8" fill="var(--vp-c-bg-elv)" stroke="#B84A39" stroke-opacity="0.55" />
      <text x="128" y="232" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="12.5" font-weight="600">S1 对话与提示词</text>
      <path d="M220 228 L236 228" stroke="var(--vp-c-text-3)" stroke-width="1.4" />
      <polygon points="236,224 242,228 236,232" fill="var(--vp-c-text-3)" />
      <rect x="244" y="210" width="176" height="36" rx="8" fill="var(--vp-c-bg-elv)" stroke="#C88A2E" stroke-opacity="0.65" />
      <text x="332" y="232" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="12.5" font-weight="600">S2 模型与工具组合</text>
      <path d="M424 228 L440 228" stroke="var(--vp-c-text-3)" stroke-width="1.4" />
      <polygon points="440,224 446,228 440,232" fill="var(--vp-c-text-3)" />
      <rect x="448" y="210" width="176" height="36" rx="8" fill="var(--vp-c-bg-elv)" stroke="#2F6F5B" stroke-opacity="0.65" />
      <text x="536" y="232" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="12.5" font-weight="600">S3 Skills + MCP 接数据</text>
      <path d="M628 228 L644 228" stroke="var(--vp-c-text-3)" stroke-width="1.4" />
      <polygon points="644,224 650,228 644,232" fill="var(--vp-c-text-3)" />
      <rect x="652" y="210" width="170" height="36" rx="8" fill="rgba(184,74,57,0.12)" stroke="#B84A39" stroke-width="1.3" />
      <text x="737" y="232" text-anchor="middle" fill="#B84A39" font-size="12.5" font-weight="700">S4 多 Agent 与系统重构</text>
    </svg>
  </div>
  <div class="journal-sec-head">
    <span class="journal-eyebrow">SECTION 01 · DIAGNOSTIC</span>
    <h2>操盘手最常踩的 4 个真实卡点</h2>
    <p class="subtitle">如果你中了 2 个以上，说明团队缺的不是「再买一个会员」，而是一套能落地的 AI 技术选择体系</p>
  </div>
  <div class="pain-grid">
    <div class="pain-card">
      <span class="pain-idx">01 / ROI</span>
      <h3>AI 到底能不能直接反映到毛利与人效？</h3>
      <p>每天被新模型刷屏，却算不清哪一环该上 AI、哪一环必须人工守门，怕折腾半年只换来一堆没人用的 Demo。</p>
    </div>
    <div class="pain-card">
      <span class="pain-idx">02 / MODEL ROUTING</span>
      <h3>GPT-6.3、Claude Fable 5.2、Gemini 4、DeepSeek-V4 怎么搭？</h3>
      <p>同样一百万 Token，旗舰模型与高性价比/决策模型价差可达 50 倍以上。选错模型，不是效果差，就是账单白白多花 80%。</p>
    </div>
    <div class="pain-card">
      <span class="pain-idx">03 / COST GAP</span>
      <h3>竞品出图几毛钱、拆爆款 3 分钟，你还在重人力硬扛</h3>
      <p>消费品和电商是残酷的效率生意：别人用 Nano Banana 3 + 即梦 Seedance 2.6 + 可灵 4.5 草稿模式跑出日更测试素材，传统棚拍还在等 14 天排期。</p>
    </div>
    <div class="pain-card">
      <span class="pain-idx">04 / ORG ADOPTION</span>
      <h3>账号全买齐了，团队却还停留在「聊天框问答」</h3>
      <p>行业通病是把 93% 预算花在买工具、只留 7% 做流程与培训。不把老员工经验写成 Skill、不接入业务数据，AI 永远只是玩具。</p>
    </div>
  </div>
  <div class="journal-sec-head">
    <span class="journal-eyebrow">SECTION 02 · KEY METRICS</span>
    <h2>用一线实证，取代情绪化的 AI 焦虑</h2>
    <p class="subtitle">技术红利只奖赏把 AI 嵌进业务主干流的公司，而不是围观新闻的公司</p>
  </div>
  <div class="data-bar">
    <div class="data-item">
      <span class="number">95%</span>
      <span class="label">企业 AI 项目无财务回报<small>MIT 2025 实证研究</small></span>
    </div>
    <div class="data-item">
      <span class="number">80%</span>
      <span class="label">单任务平均时间压缩<small>Anthropic 10 万次对话</small></span>
    </div>
    <div class="data-item">
      <span class="number">60–85%</span>
      <span class="label">混合路由直省 API 账单<small>2026.12 决策分流实测</small></span>
    </div>
    <div class="data-item">
      <span class="number">0.03元</span>
      <span class="label">AI 商品图单张边际成本<small>对比传统拍摄万元级</small></span>
    </div>
  </div>
  <div class="journal-sec-head">
    <span class="journal-eyebrow">SECTION 03 · LEARNING PATH · UPDATED DEC 2026</span>
    <h2>4 阶段 · 6 步能力跃迁路线</h2>
    <p class="subtitle">先赋能（写 Skill、接 MCP），再编排（搭多 Agent 与工作流）——每一步都对应可验收的业务产出</p>
  </div>
  <div class="roadmap">
    <div class="step"><span class="num">01</span> <a href="/roadmap#学会对话">学会对话</a></div>
    <span class="arrow">→</span>
    <div class="step"><span class="num">02</span> <a href="/roadmap#用现成能力">用现成能力</a></div>
    <span class="arrow">→</span>
    <div class="step"><span class="num">03</span> <a href="/roadmap#写自己的-skill">写 Skill</a></div>
    <span class="arrow">→</span>
    <div class="step"><span class="num">04</span> <a href="/roadmap#接-mcp">接 MCP</a></div>
    <span class="arrow">→</span>
    <div class="step"><span class="num">05</span> <a href="/roadmap#搭-agent">搭 Agent</a></div>
    <span class="arrow">→</span>
    <div class="step"><span class="num">06</span> <a href="/roadmap#系统构建">系统构建</a></div>
  </div>
  <p style="text-align:center;margin-top:18px;"><a href="/roadmap" style="color:var(--vp-c-brand-1);font-weight:600;font-size:14px;text-decoration:none;border-bottom:1px solid var(--vp-c-brand-1);padding-bottom:2px;">进入完整 4 阶段学习路线与时间规划 →</a></p>
  <div class="journal-sec-head">
    <span class="journal-eyebrow">SECTION 04 · CONNECTED OS</span>
    <h2>联动 Junday 商业方法论专题</h2>
    <p class="subtitle">学完 AI 技术选择后，立刻落到「全景方法论、选品、内容、盈利模型」四个直接决定现金流的战场</p>
  </div>
  <div style="margin:0 0 16px;">
    <a href="/methodology" rel="external" target="_self" class="tool-portal-card" style="border-color:rgba(184,74,57,0.38);">
      <div>
        <span class="tool-portal-kicker">MASTER PLAYBOOK · 公开免密 · 全站一页串联</span>
        <h3>从 0 到 10 亿：AI 驱动消费品创新的 7 步全景方法论</h3>
        <p>把全站 6 大核心支柱、187 篇实战手册、4 大互动引擎与 149 张 R2 概念图，按定战略 → 懂活人 → 选品守门 → 爆品进攻 → 内容科学 → 品牌复利 → AI 原生组织引擎串成一条可自检的作战线。</p>
      </div>
      <span class="tool-portal-cta">一页看透 7 步全景方法论 ↗</span>
    </a>
  </div>
  <div class="tools-matrix">
    <a href="/product-selection" rel="external" target="_self" class="tool-portal-card">
      <div>
        <span class="tool-portal-kicker">OS 01 · PRODUCT SELECTION</span>
        <h3>消费品选品量化体检</h3>
        <p>23 维消费品基本面图谱 × V2.0 双轨方程：实时测算单单真净利、冷启动 30 万资金水位与生命线熔断红线。</p>
      </div>
      <span class="tool-portal-cta">进入选品与爆品 ↗</span>
    </a>
    <a href="/content-science" rel="external" target="_self" class="tool-portal-card">
      <div>
        <span class="tool-portal-kicker">OS 02 · CONTENT SCIENCE</span>
        <h3>内容营销科学 · 14 要素</h3>
        <p>把爆款玄学拆解为 14 类可统计、可相乘的最小单元，搭配 AI 拆解提示词与 47 篇手册，规模化复现高转化内容。</p>
      </div>
      <span class="tool-portal-cta">进入内容科学 ↗</span>
    </a>
    <a href="/min-profit-model" rel="external" target="_self" class="tool-portal-card">
      <div>
        <span class="tool-portal-kicker">OS 03 · PROFIT MODEL</span>
        <h3>企业最小盈利模型</h3>
        <p>点线面战略拆解、一句话最小盈利模型自测工坊与经营毛利 S/A/B/C 帕累托分级计算器，先算清原点再扩张。</p>
      </div>
      <span class="tool-portal-cta">进入最小盈利模型 ↗</span>
    </a>
  </div>
  <div class="journal-sec-head">
    <span class="journal-eyebrow">SECTION 05 · AUTHORITATIVE SOURCES · SYNCED 2026-12-20</span>
    <h2>每周持续同步的全球一线权威信源</h2>
    <p class="subtitle">本专栏拒绝二手焦虑营销与过时教程——核心方法论与工程实践均直接对标并持续同步全球顶级实验室与一线工程师的一手发布（最近一次全量校准：<strong>2026-12-20</strong>），全部翻译成消费品创业者一看就懂、明天就能用的大白话实战框架</p>
  </div>
  <div class="authority-grid">
    <div class="authority-card">
      <span class="authority-kicker">AGENTIC ENGINEERING · 2026-12-20</span>
      <h3>吴恩达 / DeepLearning.AI</h3>
      <p>同步 <em>The Batch</em>（2026-12-18）警示开放权重监管风险下的「闭源旗舰 + 开源开放权重双轨反脆弱架构」，并吸收练习驱动学习（<em>Practice Build</em>）与最新 <em>Agent Harness Engineering</em> 工程短课体系。</p>
    </div>
    <div class="authority-card">
      <span class="authority-kicker">CONTEXT &amp; HARNESS · 2026-12-20</span>
      <h3>Anthropic Engineering</h3>
      <p>同步 2026-12-18 <strong>Skills over MCP 全面转正（GA）</strong>、Linux 基金会 <strong>AAIF</strong> 统一托管（<code>SKILL.md</code> + MCP + <code>AGENTS.md</code>）、Claude Code 代理隔离与「模型越强、脚手架越薄（Strip the Harness）」法则。</p>
    </div>
    <div class="authority-card">
      <span class="authority-kicker">PRACTICAL AGENTS &amp; LIVE · 2026-12-20</span>
      <h3>OpenAI</h3>
      <p>同步 2026-12-18 <strong>GPT-Live-1.2</strong> 全双工实时音视频模型、Codex CLI <code>0.179.0</code>（GPT-6.3 Astra / <code>/goal</code> / <code>--cloud</code>）及人机监督实证（<em>Staying in the loop</em>）关键假设人工抽检门。</p>
    </div>
    <div class="authority-card">
      <span class="authority-kicker">MULTIMODAL &amp; ENTERPRISE · 2026-12-20</span>
      <h3>Google DeepMind &amp; Antigravity</h3>
      <p>跟踪 <strong>Google Antigravity</strong> 企业账号直连、内部工具目录 AI Discovery Hub 与高保密物理隔离版（GDC），以及极速子 Agent 模型（&gt;250 tok/s）、<strong>Nano Banana 3</strong> 图层局部精修与 <strong>Lyria 4</strong> 编曲。</p>
    </div>
    <div class="authority-card">
      <span class="authority-kicker">ORG TOOLS &amp; SECURITY · 2026-12-20</span>
      <h3>Orca / Linear / Simon Willison</h3>
      <p>深度拆解 <strong><a href="/ai-org/orca-agent-fleet" style="color:var(--vp-c-brand-1);text-decoration:none;border-bottom:1px solid var(--vp-c-brand-1);">Orca 旗舰篇</a></strong>（六大底层方法论、界面高清实拍、中英文视频/图文教程及 <code>v1.4.314</code> 后台压缩与跨机切号）、<strong>Linear Documents + Workbench</strong>、Devin 剧本治理及 Simon Willison 权限隔离铁律。</p>
    </div>
    <div class="authority-card">
      <span class="authority-kicker">CHINA FRONTLINE · 2026-12-20</span>
      <h3>国内一线官方技术发布</h3>
      <p>同步 2026 火山冬季 FORCE（豆包工作「AI 同事」日活破 1200 万、<strong>即梦 Seedance 2.6</strong> 50 素材锁品、Seed3D 3.0）、<strong>DeepSeek-V4.1-Flash-1214</strong>（1M+桌面操控）、<strong>可灵 4.5</strong>（45 秒 + 480p 草稿测款）与 <strong>Qwen4-35B-A3B</strong>。</p>
    </div>
  </div>
  <div class="journal-sec-head">
    <span class="journal-eyebrow">SECTION 06 · EDITOR</span>
    <h2>关于主理人</h2>
  </div>
  <div class="about-me">
    <div class="qr-wrap">
      <img src="/images/wechat-qr.png" alt="俊达的微信二维码" />
    </div>
    <div class="info">
      <h3>俊达 Junday</h3>
      <p>消费品创业者与 AI 工程实践者。我正在打造一家以 AI 驱动的消费品创新公司——这套知识库本身就是用多 Agent 工作流持续维护的公开复利资产。</p>
      <p>如果你正在把 AI 落到选品、内容营销或小团队经营里，欢迎加微信交流，一起探讨最高 ROI 的技术切入点。</p>
      <span class="wechat-id">WECHAT · 592146145</span>
    </div>
  </div>
</div>
