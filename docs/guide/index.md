---
layout: home

hero:
  name: "Junday 的 AI 商业指南"
  text: "让 AI 帮你赚钱，而不是帮你焦虑"
  tagline: 我是俊达，一个用 AI 做业务的创业者。这个网站是我让 AI 写的 AI 实战指南 —— 200+ 概念、2026 年 12 月最新模型与工具实测、真实案例与踩坑经验，全部免费。（最后更新：2026 年 12 月）
  actions:
    - theme: brand
      text: 开始学习路线 →
      link: /roadmap
    - theme: alt
      text: 选品量化体检 ↗
      link: /product-selection
    - theme: alt
      text: 最小盈利模型 ↗
      link: /min-profit-model
    - theme: alt
      text: 返回个人首页
      link: /

features:
  - title: "4 大阶段，从对话迈向多 Agent 体系"
    details: "对话基础 → 工具提效 → Agent Skills + MCP 接数据 → 多 Agent 并发编排 + 决策模型分流。40+ 篇实战内容，2026 年 12 月全量刷新。"
    link: /roadmap
    linkText: 看学习路线
  - title: "你的竞品已经在用 AI 了"
    details: "Klarna 用 AI 砍掉 40% 人力，收入翻倍。电商商家用 AI 出图成本从万元降到几毛钱。你还在观望？"
    link: /ai-landing/cases
    linkText: 看真实案例
  - title: "2026 年底哪个 AI 最好用？实测告诉你"
    details: "GPT-6.3 Astra、Claude Fable 5.2、Gemini 4、DeepSeek-V4、Kimi K3、Qwen4-Max、豆包 2.1、即梦与可灵 4.0——真实价格与选型一张表看清。"
    link: /tools/index
    linkText: 看工具对比
  - title: "电商老板的 AI 提效全攻略"
    details: "出图成本降 99%、Nano Banana 3 + 即梦 + 可灵 4.0 视觉流水线、一品多链接裂变与智能体替代 SOP。"
    link: /ecommerce/index
    linkText: 看电商实战
  - title: "提示词 + Skills 直接抄作业"
    details: "从经典商业提示词模板到 2026 标准化 Agent Skills 工作手册，覆盖决策、营销、客服与电商实战，复制就能用。"
    link: /prompts/index
    linkText: 拿提示词模板
  - title: "95% 的 AI 项目没回报，为什么？"
    details: "MIT 2025 研究揭示的残酷规律在 2026 年依然成立：不是模型不够强，而是还停留在聊天框。看清成功企业的做法与避坑清单。"
    link: /ai-landing/pitfalls
    linkText: 避开大坑
---

<style>
.journal-guide-body {
  max-width: 1020px;
  margin: 0 auto;
  padding: 56px 24px 72px;
}

.journal-sec-head {
  text-align: center;
  margin: 56px 0 32px;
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
  margin: 0;
  font-size: 15px;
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
  padding: 36px 28px;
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
  font-size: 36px;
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
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 640px) {
  .tools-matrix { grid-template-columns: 1fr; }
}

.tool-portal-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
  padding: 26px;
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
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
}

.tool-portal-card h3 {
  margin: 6px 0 8px;
  font-family: var(--jd-font-serif);
  font-size: 20px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.tool-portal-card p {
  margin: 0;
  font-size: 14px;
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
  padding: 36px 32px;
  background: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-border);
  border-radius: 16px;
  display: flex;
  gap: 32px;
  align-items: center;
}

@media (max-width: 640px) {
  .about-me { flex-direction: column; text-align: center; padding: 28px 20px; }
}

.about-me .qr-wrap {
  flex-shrink: 0;
}

.about-me .qr-wrap img {
  width: 156px;
  height: 156px;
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
</style>

<div class="journal-guide-body">

<div class="journal-sec-head">
  <span class="journal-eyebrow">SECTION 01 · DIAGNOSTIC</span>
  <h2>你是不是也有这些焦虑？</h2>
  <p class="subtitle">如果你中了 3 个以上，这本开源商业指南就是为你写的</p>
</div>

<div class="pain-grid">
  <div class="pain-card">
    <span class="pain-idx">01 / ROI</span>
    <h3>AI 到底能不能帮我赚钱？</h3>
    <p>朋友圈天天刷 AI，但你不知道从何下手，怕花了钱和时间打水漂。</p>
  </div>
  <div class="pain-card">
    <span class="pain-idx">02 / MODEL</span>
    <h3>GPT-6.3、Claude 5.2、Gemini 4、DeepSeek-V4 选哪个？</h3>
    <p>海内外模型几乎月月迭代，价格差几十倍，你根本分不清各自适用什么业务场景，也不知道怎么搭配最省钱。</p>
  </div>
  <div class="pain-card">
    <span class="pain-idx">03 / COST</span>
    <h3>竞品用 AI 降本了，我还在烧钱</h3>
    <p>别人出图 5 秒花 3 毛，你拍一次花 1 万等 14 天，成本差距在拉大。</p>
  </div>
  <div class="pain-card">
    <span class="pain-idx">04 / TEAM</span>
    <h3>买了 AI 工具，团队不会用</h3>
    <p>开通了账号没人用、用了也不知道怎么用好。93% 预算花在工具，7% 花在培训。</p>
  </div>
</div>

<div class="journal-sec-head">
  <span class="journal-eyebrow">SECTION 02 · KEY METRICS</span>
  <h2>几个关键数据</h2>
  <p class="subtitle">用公开一线实证，取代情绪化的 AI 焦虑</p>
</div>

<div class="data-bar">
  <div class="data-item">
    <span class="number">95%</span>
    <span class="label">AI 项目没有财务回报<small>MIT 2025 研究</small></span>
  </div>
  <div class="data-item">
    <span class="number">80%</span>
    <span class="label">单任务平均提效<small>Anthropic 10 万次对话</small></span>
  </div>
  <div class="data-item">
    <span class="number">40%</span>
    <span class="label">Klarna 裁员比例<small>但收入反而翻倍</small></span>
  </div>
  <div class="data-item">
    <span class="number">0.03元</span>
    <span class="label">AI 出图单张成本<small>传统拍摄万元级</small></span>
  </div>
</div>

<div class="journal-sec-head">
  <span class="journal-eyebrow">SECTION 03 · LEARNING PATH · UPDATED DEC 2026</span>
  <h2>2026 年底 AI 落地四阶段 · 六步路线</h2>
  <p class="subtitle">对话基础 → 工具提效 → Skills + MCP 接数据 → 多 Agent 并发编排与决策模型分流</p>
</div>

<div class="roadmap">
  <div class="step"><span class="num">01</span> <a href="/roadmap#学会对话">对话</a></div>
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

<p style="text-align:center;margin-top:18px;"><a href="/roadmap" style="color:var(--vp-c-brand-1);font-weight:600;font-size:14px;text-decoration:none;border-bottom:1px solid var(--vp-c-brand-1);padding-bottom:2px;">查看完整学习路线 →</a></p>

<div class="journal-sec-head">
  <span class="journal-eyebrow">SECTION 04 · INTERACTIVE OS</span>
  <h2>商业方法论交互专题</h2>
  <p class="subtitle">与本指南同源的量化经营计算工具，全站日/夜刊自动同步</p>
</div>

<div class="tools-matrix">
  <a href="/product-selection" class="tool-portal-card">
    <div>
      <span class="tool-portal-kicker">METHODOLOGY 01 · PRODUCT SELECTION OS</span>
      <h3>消费品选品量化体检系统</h3>
      <p>23 维消费品商业基本面图谱 × V2.0 双轨精确方程：0ms 实时测算单单真净利、冷启动 30 万资金水位与生命线一票否决红线。</p>
    </div>
    <span class="tool-portal-cta">进入选品体检系统 ↗</span>
  </a>
  <a href="/min-profit-model" class="tool-portal-card">
    <div>
      <span class="tool-portal-kicker">METHODOLOGY 02 · MINIMUM PROFITABLE MODEL</span>
      <h3>企业最小盈利模型分析</h3>
      <p>点线面战略拆解、一句话最小盈利模型自测工坊与经营毛利 S/A/B/C 帕累托分级计算器，先算清高 ROI 增长原点再扩张。</p>
    </div>
    <span class="tool-portal-cta">进入最小盈利模型 ↗</span>
  </a>
</div>

<div class="journal-sec-head">
  <span class="journal-eyebrow">SECTION 05 · EDITOR</span>
  <h2>关于我</h2>
</div>

<div class="about-me">
  <div class="qr-wrap">
    <img src="/images/wechat-qr.png" alt="俊达的微信二维码" />
  </div>
  <div class="info">
    <h3>俊达 Junday</h3>
    <p>创业者，AI 实践者。这个网站的所有内容都是我用 AI 写的——没错，包括你正在看的这句话。</p>
    <p>如果你正在琢磨怎么把 AI 用到自己的生意里，加我聊聊。我可以根据你的业务情况，帮你梳理最适合的 AI 切入点，少走弯路。</p>
    <span class="wechat-id">WECHAT · 592146145</span>
  </div>
</div>

</div>
