---
title: 学习路线：板块 01 · AI 研究 4 阶段 6 步能力跃迁
description: 2026 年 12 月全量焕新。面向消费品创始人与业务操盘手的 4 阶段 6 步 AI 能力跃迁图：从对话与模型选型，到 Agent Skills、MCP 接数据与多 Agent 业务重构。
---

# 学习路线

> **板块 01 · AI 研究 · 全站导航总图** · 所属能力：**能力 03：比竞争对手拥有更多解决问题的技术选择** · 最后更新：2026-12-20（周度一手信源巡检同步）

::: tip 30 秒速览（核心结论）
- **解决什么问题**：2026 年底的企业 AI 落地早已跳过「背提示词聊天」阶段，但绝大多数团队因为顺序学反（还没写 Skill 就去硬搭复杂工作流）而半途而废。本路线给出经过验证的 **4 阶段 × 6 步最优进阶顺序**。
- **适合谁看**：消费品创始人、电商/品牌操盘手、内容营销负责人，以及准备系统升级团队 AI 生产力的业务骨干。
- **看完立刻拿走**：1 张 4 阶段能力跃迁全景图、吴恩达 Agentic Workflows 四大设计模式阶段映射表、按身份对号入座的切入方案与 60+ 篇站内直达入口。
:::

<style>
.rm-svg-wrap {
  margin: 22px 0 28px;
  padding: 20px 18px 16px;
  border-radius: 16px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
}
.rm-persona-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin: 18px 0 28px;
}
@media (max-width: 720px) {
  .rm-persona-grid { grid-template-columns: 1fr; }
}
.rm-persona {
  border: 1px solid var(--vp-c-border);
  border-top: 2.5px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 18px;
  background: var(--vp-c-bg-elv);
}
.rm-persona.gold { border-top-color: #C88A2E; }
.rm-persona.moss { border-top-color: #2F6F5B; }
.rm-persona-tag {
  font-family: var(--jd-font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--vp-c-brand-1);
  margin-bottom: 6px;
}
.rm-persona.gold .rm-persona-tag { color: #C88A2E; }
.rm-persona.moss .rm-persona-tag { color: #2F6F5B; }
.rm-persona h4 {
  margin: 0 0 8px;
  font-family: var(--jd-font-serif);
  font-size: 16.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.rm-persona p {
  margin: 0;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
  line-height: 1.65;
}
.rm-stage {
  border: 1px solid var(--vp-c-border);
  border-radius: 14px;
  padding: 24px 24px 20px;
  margin: 18px 0;
  background: var(--vp-c-bg-elv);
  position: relative;
  overflow: hidden;
}
.rm-stage::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: #B84A39;
}
.rm-stage.tone-gold::before { background: #C88A2E; }
.rm-stage.tone-moss::before { background: #2F6F5B; }
.rm-stage-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}
.rm-num {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--jd-font-mono);
  font-size: 16px;
  font-weight: 700;
  color: #F9F7F2;
  background: #B84A39;
  flex-shrink: 0;
}
.rm-stage.tone-gold .rm-num { background: #C88A2E; }
.rm-stage.tone-moss .rm-num { background: #2F6F5B; }
.rm-title {
  font-family: var(--jd-font-serif);
  font-size: 20px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin: 0;
  line-height: 1.3;
}
.rm-pill {
  display: inline-block;
  font-family: var(--jd-font-mono);
  font-size: 11px;
  font-weight: 600;
  padding: 2px 9px;
  border-radius: 999px;
  margin-left: 8px;
  vertical-align: middle;
  background: rgba(184, 74, 57, 0.12);
  color: var(--vp-c-brand-1);
}
.rm-stage.tone-gold .rm-pill { background: rgba(200, 138, 46, 0.14); color: #C88A2E; }
.rm-stage.tone-moss .rm-pill { background: rgba(47, 111, 91, 0.14); color: #2F6F5B; }
.rm-sub {
  font-size: 13.5px;
  color: var(--vp-c-text-2);
  margin: 4px 0 0;
}
.rm-goal {
  background: var(--vp-c-bg-soft);
  border-left: 3px solid var(--vp-c-brand-1);
  border-radius: 0 10px 10px 0;
  padding: 12px 16px;
  margin-bottom: 16px;
  font-size: 13.5px;
  line-height: 1.68;
  color: var(--vp-c-text-2);
}
.rm-stage.tone-gold .rm-goal { border-left-color: #C88A2E; }
.rm-stage.tone-moss .rm-goal { border-left-color: #2F6F5B; }
.rm-goal strong { color: var(--vp-c-text-1); }
.rm-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
@media (max-width: 640px) {
  .rm-grid { grid-template-columns: 1fr; }
}
.rm-mod {
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 14px 16px;
  background: var(--vp-c-bg);
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.rm-mod:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}
.rm-mod h4 {
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 700;
}
.rm-mod h4 a {
  color: var(--vp-c-text-1);
  text-decoration: none;
  border-bottom: none;
}
.rm-mod h4 a:hover {
  color: var(--vp-c-brand-1);
}
.rm-mod p {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}
.rm-tag {
  display: inline-block;
  font-family: var(--jd-font-mono);
  font-size: 10.5px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 4px;
  margin-top: 8px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}
.rm-arrow {
  text-align: center;
  padding: 2px 0;
  color: var(--vp-c-text-3);
  font-family: var(--jd-font-mono);
  font-size: 18px;
  user-select: none;
}
.rm-insight {
  border: 1px solid rgba(184, 74, 57, 0.32);
  border-radius: 16px;
  padding: 26px 28px;
  margin: 26px 0 18px;
  background: var(--vp-c-bg-soft);
}
.rm-insight-kicker {
  font-family: var(--jd-font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #B84A39;
  margin-bottom: 10px;
}
.rm-insight-main {
  font-family: var(--jd-font-serif);
  font-size: 20px;
  font-weight: 700;
  line-height: 1.5;
  color: var(--vp-c-text-1);
  margin-bottom: 12px;
}
.rm-insight-main em {
  font-style: normal;
  color: #B84A39;
}
.rm-insight-sub {
  font-size: 14px;
  color: var(--vp-c-text-2);
  line-height: 1.72;
}
.rm-compare {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin: 16px 0 24px;
}
@media (max-width: 640px) {
  .rm-compare { grid-template-columns: 1fr; }
}
.rm-cmp-card {
  border-radius: 12px;
  padding: 18px 20px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
}
.rm-cmp-card.left { border-left: 3px solid #B84A39; }
.rm-cmp-card.right { border-left: 3px solid #2F6F5B; }
.rm-cmp-card h4 {
  margin: 0 0 4px;
  font-size: 15.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.rm-cmp-card .desc {
  font-size: 13px;
  color: var(--vp-c-text-3);
  margin: 0 0 10px;
}
.rm-cmp-card ul {
  margin: 0;
  padding-left: 18px;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
  line-height: 1.7;
}
.rm-cta {
  border: 1px solid rgba(184, 74, 57, 0.28);
  border-radius: 14px;
  padding: 24px;
  text-align: center;
  margin: 28px 0 12px;
  background: var(--vp-c-tip-soft);
}
.rm-cta h3 {
  margin: 0 0 8px;
  font-family: var(--jd-font-serif);
  font-size: 19px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.rm-cta p {
  margin: 0 0 16px;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.rm-cta a.rm-btn {
  display: inline-block;
  padding: 10px 24px;
  background: var(--vp-c-brand-1);
  color: #F9F7F2;
  border-radius: 999px;
  text-decoration: none;
  border-bottom: none;
  font-weight: 600;
  font-size: 14px;
}
</style>

## 一、AI 研究 4 阶段能力跃迁全景图

绝大多数企业卡在「买了工具但人效没涨」，是因为把阶段 1 当成了终点。下面这张图清晰标出了从 <strong>个人聊天（1.3x 效率）</strong> 到 <strong>多 Agent 与业务系统重构（10x+ 杠杆）</strong> 的真实爬坡路径——注意阶段 2 到阶段 3 之间的 <strong>「赋能拐点」</strong>。

<figure class="jd-concept-figure">
  <a class="jd-concept-media" href="https://cdn.junday.net/concepts/ai-4-stage-roadmap.webp" target="_blank" rel="noopener noreferrer" aria-label="查看高清原图：AI 实战 4 阶段能力跃迁路线">
    <img src="https://cdn.junday.net/concepts/ai-4-stage-roadmap.webp" alt="AI 实战 4 阶段能力跃迁路线：一图看懂核心逻辑" width="1536" height="1024" loading="lazy" decoding="async" />
  </a>
  <figcaption>
    <span class="jd-fig-copy"><span class="jd-fig-dot" aria-hidden="true"></span><strong>一图看懂 · AI 实战 4 阶段能力跃迁路线</strong> — 从结构化对话到工具提效、Skill+MCP 封装接通业务，最终迈向多 Agent 自动作战。</span>
    <a class="jd-fig-zoom" href="https://cdn.junday.net/concepts/ai-4-stage-roadmap.webp" target="_blank" rel="noopener noreferrer">看大图 ↗</a>
  </figcaption>
</figure>

<div class="rm-svg-wrap">
  <svg viewBox="0 0 860 326" role="img" aria-label="AI 研究 4 阶段 6 步能力跃迁全景图" style="width:100%;height:auto;display:block;font-family:var(--jd-font-sans),sans-serif;">
    <text x="430" y="22" text-anchor="middle" fill="var(--vp-c-text-3)" font-size="11" font-weight="700" letter-spacing="2.2" font-family="var(--jd-font-mono),monospace">AI TRAINING · 4-STAGE CAPABILITY LEAP (2026.12)</text>
    <line x1="48" y1="258" x2="832" y2="258" stroke="var(--vp-c-divider)" stroke-width="1.2" />
    <line x1="48" y1="258" x2="48" y2="46" stroke="var(--vp-c-divider)" stroke-width="1.2" />
    <text x="40" y="54" text-anchor="end" fill="var(--vp-c-text-3)" font-size="10.5" font-family="var(--jd-font-mono),monospace">10x+</text>
    <text x="40" y="124" text-anchor="end" fill="var(--vp-c-text-3)" font-size="10.5" font-family="var(--jd-font-mono),monospace">5x</text>
    <text x="40" y="192" text-anchor="end" fill="var(--vp-c-text-3)" font-size="10.5" font-family="var(--jd-font-mono),monospace">2x</text>
    <text x="40" y="256" text-anchor="end" fill="var(--vp-c-text-3)" font-size="10.5" font-family="var(--jd-font-mono),monospace">1x</text>
    <path d="M72 232 C170 226, 230 198, 290 184 C360 168, 410 130, 480 116 C570 98, 660 72, 792 58" fill="none" stroke="#B84A39" stroke-width="2.4" stroke-dasharray="6 4" opacity="0.65" />
    <line x1="442" y1="42" x2="442" y2="262" stroke="#2F6F5B" stroke-width="1.4" stroke-dasharray="4 4" />
    <rect x="372" y="34" width="140" height="22" rx="11" fill="rgba(47,111,91,0.14)" stroke="#2F6F5B" stroke-width="1" />
    <text x="442" y="49" text-anchor="middle" fill="#2F6F5B" font-size="10.5" font-weight="700" font-family="var(--jd-font-mono),monospace">★ 赋能优于编排拐点</text>
    <rect x="66" y="182" width="174" height="68" rx="10" fill="var(--vp-c-bg-soft)" stroke="#B84A39" stroke-width="1.3" />
    <text x="80" y="202" fill="#B84A39" font-size="10.5" font-weight="700" font-family="var(--jd-font-mono),monospace">STAGE 01 · STEP 1</text>
    <text x="80" y="222" fill="var(--vp-c-text-1)" font-size="14.5" font-weight="700">对话与提示词基础</text>
    <text x="80" y="240" fill="var(--vp-c-text-2)" font-size="11.5">结构化提问 · 角色模板</text>
    <rect x="254" y="142" width="174" height="108" rx="10" fill="var(--vp-c-bg-soft)" stroke="#C88A2E" stroke-width="1.3" />
    <text x="268" y="162" fill="#C88A2E" font-size="10.5" font-weight="700" font-family="var(--jd-font-mono),monospace">STAGE 02 · STEP 2</text>
    <text x="268" y="182" fill="var(--vp-c-text-1)" font-size="14.5" font-weight="700">模型选型与工具提效</text>
    <text x="268" y="202" fill="var(--vp-c-text-2)" font-size="11.5">文字/视觉/视频/Agent</text>
    <text x="268" y="220" fill="var(--vp-c-text-2)" font-size="11.5">混合路由降本 60–85%</text>
    <text x="268" y="238" fill="#C88A2E" font-size="11" font-weight="600">交付：团队最优工具栈</text>
    <rect x="456" y="96" width="176" height="154" rx="10" fill="rgba(47,111,91,0.09)" stroke="#2F6F5B" stroke-width="1.4" />
    <text x="470" y="116" fill="#2F6F5B" font-size="10.5" font-weight="700" font-family="var(--jd-font-mono),monospace">STAGE 03 · STEP 3–4</text>
    <text x="470" y="136" fill="var(--vp-c-text-1)" font-size="14.5" font-weight="700">声明式赋能与接数据</text>
    <text x="470" y="158" fill="var(--vp-c-text-2)" font-size="11.5">• 写 Agent Skills 固经验</text>
    <text x="470" y="176" fill="var(--vp-c-text-2)" font-size="11.5">• 接 MCP 协议连业务系统</text>
    <text x="470" y="194" fill="var(--vp-c-text-2)" font-size="11.5">• 建 RAG 企业知识库</text>
    <text x="470" y="218" fill="#2F6F5B" font-size="11" font-weight="700">交付：组织级可复用资产</text>
    <text x="470" y="236" fill="var(--vp-c-text-3)" font-size="10.5">（人走经验不走）</text>
    <rect x="646" y="62" width="184" height="188" rx="10" fill="rgba(184,74,57,0.10)" stroke="#B84A39" stroke-width="1.6" />
    <text x="660" y="82" fill="#B84A39" font-size="10.5" font-weight="700" font-family="var(--jd-font-mono),monospace">STAGE 04 · STEP 5–6</text>
    <text x="660" y="102" fill="var(--vp-c-text-1)" font-size="14.5" font-weight="700">多 Agent 与系统重构</text>
    <text x="660" y="124" fill="var(--vp-c-text-2)" font-size="11.5">• 多 Agent 并发编排</text>
    <text x="660" y="142" fill="var(--vp-c-text-2)" font-size="11.5">• Gemini Decision 1 分流</text>
    <text x="660" y="160" fill="var(--vp-c-text-2)" font-size="11.5">• Agent Harness 生产护栏</text>
    <text x="660" y="178" fill="var(--vp-c-text-2)" font-size="11.5">• 嵌入选品与内容科学</text>
    <text x="660" y="206" fill="#B84A39" font-size="11.5" font-weight="700">交付：AI 驱动业务飞轮</text>
    <text x="660" y="226" fill="var(--vp-c-text-3)" font-size="10.5">选品 × 内容 × AI 三环闭环</text>
    <rect x="48" y="274" width="782" height="36" rx="8" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" />
    <text x="439" y="296" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="12">建议学习投入：阶段 1–2 约 5 小时（立刻降本） · 阶段 3 约 5 小时（沉淀资产） · 阶段 4 约 8 小时（重构流程）</text>
  </svg>
</div>

---

## 二、你是谁，决定从哪一步切入

不需要从头到尾死磕，按你当前所处位置直接跳入最高 ROI 的一步：

<div class="rm-persona-grid">
  <div class="rm-persona">
    <div class="rm-persona-tag">ENTRY A · 0→1 起步</div>
    <h4>消费品老板 / 刚接触 AI</h4>
    <p>从 <strong>第 1 步（学会对话）</strong> 开始，花 2 小时建立 2026.12 底层认知，顺手抄走商业决策提示词，本周就能在日常沟通与研报里回本。</p>
  </div>
  <div class="rm-persona gold">
    <div class="rm-persona-tag">ENTRY B · 效率突破</div>
    <h4>已在用对话 AI 的操盘手</h4>
    <p>直奔 <strong>第 2 步（模型与工具组合）</strong> 砍掉 60%–85% 冗余成本，随后立刻进入 <strong>第 3 步（写 Skill）</strong>，把老员工隐性经验写成团队资产。</p>
  </div>
  <div class="rm-persona moss">
    <div class="rm-persona-tag">ENTRY C · 体系重构</div>
    <h4>业务负责人 / 一人公司</h4>
    <p>直接切入 <strong>第 4–5 步（接 MCP + 搭多 Agent）</strong> 与 <strong>第 6 步（系统构建）</strong>，用 Claude Code / Codex / Antigravity / Orca 重构产研与内容流。</p>
  </div>
</div>

---

## 三、4 阶段 × 6 步详细实战路径

<div class="rm-stage" id="学会对话">
  <div class="rm-stage-head">
    <div class="rm-num">01</div>
    <div>
      <h3 class="rm-title">学会对话 <span class="rm-pill">阶段一 · 对话基础</span></h3>
      <p class="rm-sub">建立 2026 年底模型能力边界认知，掌握结构化提问与角色系统提示词</p>
    </div>
  </div>
  <div class="rm-goal"><strong>本步验收标准：</strong>30 分钟内能用 AI 产出一份有据可查的竞品拆解或商务方案初稿，不再被「AI 味废话」困扰。</div>
  <div class="rm-grid">
    <div class="rm-mod">
      <h4><a href="/guide/what-is-ai">什么是 AI</a></h4>
      <p>5 分钟看清 LLM、决策模型与多模态版图，以及概率预测与幻觉边界。</p>
      <span class="rm-tag">第 1 课 · 认知底座</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/guide/why-ai-matters">为什么企业需要关注 AI</a></h4>
      <p>用消费品电商与内容团队的真实人效账，算清为什么必须立刻动手。</p>
      <span class="rm-tag">第 2 课 · ROI 账本</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/guide/getting-started">如何开始 AI 转型</a></h4>
      <p>老板 7 天亲测 → 场景打分公式 → 单部门 4 周试点 Checklist 与预算表。</p>
      <span class="rm-tag">第 3 课 · 90 天清单</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/concepts/llm">大语言模型核心概念</a></h4>
      <p>Token、百万上下文窗口、Temperature 与缓存命中——老板必懂的底层词。</p>
      <span class="rm-tag">核心概念</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/concepts/prompt-engineering">提示工程原理</a></h4>
      <p>角色、上下文、约束与示例：把模糊愿望翻译成 AI 稳定执行的指令。</p>
      <span class="rm-tag">核心技能</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/prompts/index">提示词模板库</a></h4>
      <p>8 大商业决策系统提示词 + 20 个高频业务角色 + 10 项权威技巧直接抄。</p>
      <span class="rm-tag">直接抄作业</span>
    </div>
  </div>
</div>
<div class="rm-arrow">↓</div>
<div class="rm-stage tone-gold" id="用现成能力">
  <div class="rm-stage-head">
    <div class="rm-num">02</div>
    <div>
      <h3 class="rm-title">用现成能力 <span class="rm-pill">阶段二 · 工具与模型提效</span></h3>
      <p class="rm-sub">按角色配齐 2026.12 最优模型与多模态工具栈，用混合路由砍掉 60%–85% 账单</p>
    </div>
  </div>
  <div class="rm-goal"><strong>本步验收标准：</strong>为团队配好「文字 + 视觉 + 视频 + 决策分流」主力组合，单张商品图压至几毛钱，明确每笔订阅的 ROI。</div>
  <div class="rm-grid">
    <div class="rm-mod">
      <h4><a href="/models/comparison">2026.12 模型全景对比与选型</a></h4>
      <p>海外旗舰 / 国产四大模型 / 零输出费决策模型价格矩阵 + 4 类角色抄作业表。</p>
      <span class="rm-tag">必读决策表</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/models/index">模型选择指南总览</a></h4>
      <p>按任务速选、混合路由降本架构图，涵盖文字、图片、视频、音频四条产线。</p>
      <span class="rm-tag">选型入口</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/tools/index">AI 工具实测总览</a></h4>
      <p>文字、作图、视频、客服全线工具横评：国内能否直连、实测口碑一览。</p>
      <span class="rm-tag">工具实测</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/models/image">图片生成模型实测</a></h4>
      <p>Nano Banana 3 分层精修、Midjourney V9 原生 4K 与即梦 Seedream 5.5 实战。</p>
      <span class="rm-tag">视觉产线</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/models/video">视频生成模型实测</a></h4>
      <p>即梦 Seedance 2.6（50 素材锁品）、可灵 4.5（45 秒 + 480p 草稿测款）与 Veo 3.1 商用边界。</p>
      <span class="rm-tag">视频产线</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/tools/coding-agents">执行型 Agent 实战</a></h4>
      <p>Claude Code（代理隔离）、Codex 0.179（云端沙箱）、Google Antigravity 企业版与 Orca v1.4.314 横评。</p>
      <span class="rm-tag">2026-12-20 同步</span>
    </div>
  </div>
</div>

<div class="rm-insight">
  <div class="rm-insight-kicker">KEY INSIGHT · 反直觉的分水岭</div>
  <div class="rm-insight-main">大多数团队以为下一步该去拖复杂工作流——其实顺序反了。<br/>先 <em>写 Skill</em> 与 <em>接 MCP</em>（赋能），再做 <em>编排</em>。<em>赋能比编排更有杠杆。</em></div>
  <div class="rm-insight-sub">写 Skill 就是把老员工脑子里「会做但没写下来的判断标准」写成结构化手册；接 MCP 就是把公司数据安全地递到 AI 手边。声明「我有什么能力与数据」边界清晰、零报错；而过早做重度编排，往往把时间耗死在穷举异常分支上。</div>
</div>
<div class="rm-compare">
  <div class="rm-cmp-card left">
    <h4>赋能（声明式）← 先做这步</h4>
    <p class="desc">告诉 AI「标准是什么、数据在哪」</p>
    <ul>
      <li>写 Skill = 把隐性经验写成可复用手册</li>
      <li>接 MCP = 用标准协议开放业务数据接口</li>
      <li>确定性高、跨平台复用、立竿见影</li>
    </ul>
  </div>
  <div class="rm-cmp-card right">
    <h4>编排（命令式）← 赋能之后再上</h4>
    <p class="desc">替 AI 规定每一步怎么跑、怎么兜底</p>
    <ul>
      <li>需要处理并发、状态管理与失败回滚</li>
      <li>必须先跑通单点业务，才知道坑在哪里</li>
      <li>简单编排正快速被新一代自主 Agent 吸收</li>
    </ul>
  </div>
</div>

<div class="rm-arrow">↓</div>
<div class="rm-stage tone-moss" id="写自己的-skill">
  <div class="rm-stage-head">
    <div class="rm-num">03</div>
    <div>
      <h3 class="rm-title">写自己的 Skill <span class="rm-pill">阶段三 · 声明式赋能</span></h3>
      <p class="rm-sub">把消费品选品标准、爆款拆解口诀与品牌文风，封装成跨平台复用的 Agent Skills</p>
    </div>
  </div>
  <div class="rm-goal"><strong>本步验收标准：</strong>把团队最高频的 2–3 项核心 SOP（如主图质检、爆款拆解、品牌长文）写成标准 Skill，新人调用也能稳定出 85 分初稿。</div>
  <div class="rm-grid">
    <div class="rm-mod">
      <h4><a href="/agent-skills/what">什么是 Agent Skills</a></h4>
      <p>跨平台的统一能力封装标准：本质是给 AI 写一份带红线的岗位工作手册。</p>
      <span class="rm-tag">概念底座</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/agent-skills/design">如何设计高质量 Skills</a></h4>
      <p>6 条设计铁律 + 5 种实战模式，避免写出 AI 读不懂、执行漂移的废文档。</p>
      <span class="rm-tag">设计规范</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/agent-skills/build">手把手搭建 Skill</a></h4>
      <p>扣子零代码 / Dify / Claude Code 本地 Skill 目录三套落地方式任选。</p>
      <span class="rm-tag">实操教程</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/agent-skills/cases">行业实战案例</a></h4>
      <p>电商、客服、内容营销与财务四大真实业务场景的 Skill 拆解。</p>
      <span class="rm-tag">案例参考</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/agent-skills/recommended">热门 Skills 推荐</a></h4>
      <p>按营销、电商、数据分析、研发场景精选可立即复用的开源 Skill。</p>
      <span class="rm-tag">现成清单</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/rag/index">RAG 企业知识库</a></h4>
      <p>把产品手册、售后规范与历史爆款库喂给 AI，彻底根治凭空幻觉。</p>
      <span class="rm-tag">数据赋能</span>
    </div>
  </div>
</div>
<div class="rm-arrow">↓</div>
<div class="rm-stage tone-moss" id="接-mcp">
  <div class="rm-stage-head">
    <div class="rm-num">04</div>
    <div>
      <h3 class="rm-title">接 MCP <span class="rm-pill">阶段三 · 协议层接数据</span></h3>
      <p class="rm-sub">用 Model Context Protocol 统一接口，把 AI 接入企业表格、数据库与 SaaS 系统</p>
    </div>
  </div>
  <div class="rm-goal"><strong>本步验收标准：</strong>至少打通 1 个高频外部数据源（如飞书/钉钉文档、订单库或素材库），让 AI 从「只会复制粘贴」升级为「直接读写查数」。</div>
  <div class="rm-grid">
    <div class="rm-mod">
      <h4><a href="/mcp/index">什么是 MCP（含 Skills over MCP）</a></h4>
      <p>已由 Linux 基金会 AAIF 统一托管（与 SKILL.md、AGENTS.md 三合一），接口自带说明书即插即用。</p>
      <span class="rm-tag">2026-12-20 升级</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/mcp/setup">四平台快速上手</a></h4>
      <p>Claude Desktop / Cursor / Dify / 阿里云百炼图文配置清单。</p>
      <span class="rm-tag">配置实操</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/mcp/ecosystem">MCP 生态选型</a></h4>
      <p>全球 5,800+ 与国内 15 万+ MCP Server 中，按业务快速挑出高可用服务。</p>
      <span class="rm-tag">生态地图</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/mcp/build">自建 MCP 服务器</a></h4>
      <p>Python / TypeScript / Dify 三套方案，把自有 ERP 与数据库封装成安全接口。</p>
      <span class="rm-tag">自建教程</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/mcp/security">安全与权限红线</a></h4>
      <p>最小权限、只读隔离与防注入 5 大风控检查项，接入生产数据前必看。</p>
      <span class="rm-tag">安全必读</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/rag/build">动手搭建知识库</a></h4>
      <p>阿里百炼 / Dify / RAGFlow 三大平台实操，配合 MCP 形成完整数据底座。</p>
      <span class="rm-tag">实操落地</span>
    </div>
  </div>
</div>
<div class="rm-arrow">↓</div>
<div class="rm-stage" id="搭-agent">
  <div class="rm-stage-head">
    <div class="rm-num">05</div>
    <div>
      <h3 class="rm-title">搭 Agent 与多 Agent 编排 <span class="rm-pill">阶段四 · 多 Agent 体系</span></h3>
      <p class="rm-sub">多 Agent 并发协同 + Gemini Decision 1 零输出费分流 + Agent Harness 生产护栏</p>
    </div>
  </div>
  <div class="rm-goal"><strong>本步验收标准：</strong>跑通 1 条可无人值守或半自动运转的业务产线（如每日竞品监控、批量内容初拆、工单自动分流），具备可量化质检机制。</div>
  <div class="rm-grid">
    <div class="rm-mod">
      <h4><a href="/concepts/agents">AI Agent 是什么</a></h4>
      <p>拆解感知、规划、工具调用与记忆循环：看清 Agent 与聊天机器人的本质区别。</p>
      <span class="rm-tag">核心概念</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/agent-guide/index">Agent 搭建实战</a></h4>
      <p>从第一个可用 Agent 到上生产：Coze / Dify / n8n 三套路径完整走通。</p>
      <span class="rm-tag">从 0 到 1</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/agent-guide/testing">评测驱动开发（EDD）与评估</a></h4>
      <p>告别凭感觉盲改 Prompt：Trace 轨迹归因 → 回归测试集 → 混合裁判与模型降级验证。</p>
      <span class="rm-tag">质量保证</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/agent-harness/index">Agent Harness 架构</a></h4>
      <p>5 种经典编排模式与 11 个核心护栏组件，确保 Agent 在复杂业务中不失控。</p>
      <span class="rm-tag">生产架构</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/workflow/index">工作流自动化</a></h4>
      <p>固定确定性流程交给工作流，模糊判断交给 Agent：8 大企业高频自动化场景。</p>
      <span class="rm-tag">流程编排</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/workflow/recipes">即用自动化配方</a></h4>
      <p>日报汇总、客户跟进、竞品监控与内容衍生 6 套直接可套用的工作流模板。</p>
      <span class="rm-tag">现成配方</span>
    </div>
  </div>
</div>
<div class="rm-arrow">↓</div>
<div class="rm-stage" id="系统构建">
  <div class="rm-stage-head">
    <div class="rm-num">06</div>
    <div>
      <h3 class="rm-title">系统构建与业务重构 <span class="rm-pill">阶段四 · 消费品与组织落地</span></h3>
      <p class="rm-sub">把 AI 正式嵌进选品、内容营销、电商全链路与组织管理，兑现长期复利</p>
    </div>
  </div>
  <div class="rm-goal"><strong>本步验收标准：</strong>AI 不再是某个员工的个人小技巧，而是成为公司选品、视觉、内容与客服主干流程的标准基础设施。</div>
  <div class="rm-grid">
    <div class="rm-mod">
      <h4><a href="/ai-landing/index">企业落地 AI 实战</a></h4>
      <p>Agent、大模型、提效、案例、避坑与 FDE 工程六篇打通，老板必读战略篇。</p>
      <span class="rm-tag">战略落地</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/ai-landing/pitfalls">避坑指南：避开 95% 失败率</a></h4>
      <p>拆解企业 AI 投入打水漂的 8 大管理坑 + 2 大工程新坑（不做 EDD / 上下文腐烂）与止损检查表。</p>
      <span class="rm-tag">防烧钱</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/ecommerce/index">电商 AI 全链路实战</a></h4>
      <p>出图成本降 99%、生图实操框架、爆款裂变获客与智能体替代 SOP。</p>
      <span class="rm-tag">消费品主战场</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/ecommerce/management">组织管理与智能体</a></h4>
      <p>当智能体接管标准 SOP，绩效考核、岗位分工与老板精力该怎么重构。</p>
      <span class="rm-tag">组织升级</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/product-selection">联动：消费品选品量化体检 ↗</a></h4>
      <p>23 维基本面图谱 × V2.0 方程：先用算法确保选对高胜率品类，再用 AI 放大。</p>
      <span class="rm-tag">能力 01 联动</span>
    </div>
    <div class="rm-mod">
      <h4><a href="/content-science">联动：内容营销科学 14 要素 ↗</a></h4>
      <p>把 AI 算力直接注入 14 要素拆解与批量测新流水线，规模化复现爆款内容。</p>
      <span class="rm-tag">能力 02 联动</span>
    </div>
  </div>
</div>

---

## 四、吴恩达 Agentic Workflows 4 大核心设计模式怎么落到这 4 阶段？

很多操盘手听过「Agentic Workflows（智能体工作流）」，却不知道什么时候该用哪种模式。**吴恩达（Andrew Ng / DeepLearning.AI）** 在一线工程实践中将其归纳为 **4 大核心设计模式**——按下面这张表对照你在本路线中的所处阶段逐级开启，既不会过早复杂化，又能立刻拿走最大质量跃升：

| 设计模式 | 大白话原理 | 对应学习阶段 | 消费品 / 品牌最高 ROI 用法 |
| --- | --- | --- | --- |
| **1. Reflection（自我反思）** | 让 AI 写完初稿后，换「挑刺审稿人」角色自查缺陷再改一版 | **阶段一 / 二即可上手** | 用性价比模型写完小红书笔记或详情页，再跑一轮广告法/去 AI 味反思改写——**往往上一代或轻量模型加反思就能打赢裸跑旗舰模型** |
| **2. Tool Use（工具调用）** | 让 AI 不再闭卷盲答，动态调用代码解释器、检索或业务接口 | **阶段三（Skill + MCP）** | 算账强制调用 Python 代码解释器、查库存/物流走只读 MCP、查成分条款走知识库检索 |
| **3. Planning（自主规划）** | 面对多步非标目标，先拆任务清单再动态调整执行路径 | **阶段三 / 四（执行型 Agent）** | 复杂竞品全景尽调、跨多文件搭建活动落地页（Claude Code / Codex Plan 模式） |
| **4. Multi-Agent Collaboration（多角色协同）** | 拆成多个专精角色分工协作（如策划 + 写手 + 合规审核员） | **阶段四（最后再上）** | 仅当单 Agent 工具超过 10 个或职责互相打架时启用，配合隔离工作区并行交付 |

> **OpenAI 实践铁律补充**：永远先从 **确定性工作流** 或 **单 Agent + 2–4 个精准工具** 起步；先用 `Reflection` 与 `Tool Use` 吃掉 80% 业务红利，不要一上来就迷信多 Agent 架构。

### 2026-12-20 周度学习与落地新增三条硬共识（一线权威信源校准）

1. **别把 AI 当「代写作业机」，要练成「带着手把手闯关的教练」（吴恩达 *The Batch*，2026-12-11）**：
   - 吴恩达在《*We Need Better Ways to Use AI to Learn*》里一针见血地指出：如果员工每次都让 AI 直接吐最终答案，团队表面出稿快了，真实业务判断力却会悄悄退化，一旦 AI 编造数据根本看不出来。
   - **老板落地动作（练习驱动，行话叫 Practice Build）**：带新人学选品、算账、写脚本时，先让人写出 3 条核心假设，再让 AI 挑刺、出模拟考题、逼着本人改一版——**AI 负责陪练和批卷，核心判断肌肉必须长在团队自己身上**。
2. **三项底层标准彻底合流，学一套通吃所有大厂（Linux 基金会 AAIF，2026-12-18）**：
   - 过去老板最怕「今天学了 A 家的技能格式，明天换 B 家全作废」。现在 **技能说明书（`SKILL.md`）**、**外部系统插头（MCP）** 与 **项目总规矩（`AGENTS.md`）** 已全部归入 Linux 基金会旗下的中立组织 **AAIF（Agentic AI Foundation）**，而且 **Skills over MCP（接口自带操作说明书）** 正式转正——详见 [MCP 实战教程](/mcp/index) 与 [Agent Skills 教程](/agent-skills/index)。
3. **长任务必须「边干边压缩 + 中途设抽检门」（吴恩达 *Agent Harness Engineering* & OpenAI *Staying in the loop*，2026-12）**：
   - OpenAI 最新人机监督实证揭示：长时间自己跑的 AI 最吓人的不是中途报错停机，而是**一开始前提就理解偏了，最后却极其勤奋地跑出一份排版精美、逻辑看似天衣无缝的错误报告**。
   - **落地动作**：把阶段四的重心放在搭建极简 [Agent Harness 护栏](/agent-harness/index) 上——让工具在后台自动把冗长历史压薄、并在「定前提 / 选方向」的中间节点强制弹一次人工抽检门（行话叫 HITL Checkpoints），绝不等跑完 3 小时才看终稿。

---

## 五、配套常备速查资料

学习与落地过程中遇到术语、趋势或合规疑问，随时查阅以下常备库：

| 配套资源 | 核心用途 | 建议频率 |
|----------|----------|----------|
| [AI 100 概念](/ai100/index) | 老板与业务团队必懂的 100 个 AI 商业与技术术语 | 遇生词随时查 |
| [AI 编程 100 概念](/aicode100/index) | 与产研团队对齐 Vibe Coding 与工程交付语言 | 搭 Agent 前速览 |
| [AI 日报](/digest/) | 每日持续更新的一线模型与商业动态 | 每天 3 分钟扫读 |
| [信息源推荐](/sources) | 筛掉噪音，只保留值得长期跟踪的一手信源 | 一次性订阅 |
| [常见问题 FAQ](/faq) | 版权、隐私、投入产出比与团队落地高频答疑 | 决策前速查 |

<div class="rm-cta">
  <h3>准备从第 1 步开始，还是直接查模型抄作业？</h3>
  <p>0 基础建议花 5 分钟读完「什么是 AI」；已经在用 AI 的操盘手可直接查 2026.12 模型选型矩阵。</p>
  <a class="rm-btn" href="/guide/what-is-ai">从第 1 课开始 →</a>
</div>

---

## 下一步推荐阅读

- **零基础首站**：[什么是 AI：消费品与商业操盘手的底层认知课](/guide/what-is-ai)
- **立刻省钱提效**：[2026.12 模型全景对比与 4 类角色抄作业方案](/models/comparison)
- **直接拿提示词**：[提示词模板库总览](/prompts/index)
- **返回板块入口**：[板块 01 · AI 研究（指南首页）](/guide/) · [企业最小盈利模型](/min-profit-model)

> **延伸权威信源（2026-12-20 校准）**：Andrew Ng / DeepLearning.AI *The Batch*（2026-12-11 / 12-18）& *Agent Harness Engineering*；Anthropic Engineering *Skills over MCP GA* & *Building Effective Agents*；OpenAI *Staying in the loop* & *A Practical Guide to Building Agents*；Linux Foundation *Agentic AI Foundation (AAIF)*。

<!-- BACKLINKS:START -->
<section class="jd-backlinks" aria-label="概念双向链接网">
<div class="jd-backlinks-head">
<span class="jd-backlinks-kicker">CONCEPT GRAPH · 双向链接网</span>
<h3 class="jd-backlinks-title">概念延伸与反向引用</h3>
</div>
<div class="jd-backlinks-grid">
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">本文提到的核心概念 <span class="jd-backlinks-count">10</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/product-selection" rel="external" target="_self"><span class="jd-backlink-pillar">选品与爆品</span><span class="jd-backlink-name">选品量化体检引擎（30秒互动算账台）</span></a>
<a class="jd-backlink-chip" href="/content-science" rel="external" target="_self"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">内容营销科学交互总控台</span></a>
<a class="jd-backlink-chip" href="/min-profit-model" rel="external" target="_self"><span class="jd-backlink-pillar">战略研究</span><span class="jd-backlink-name">企业最小盈利模型（一句话互动自测器）</span></a>
<a class="jd-backlink-chip" href="/guide/what-is-ai"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">什么是 AI：消费品与商业操盘手的底层认知课</span></a>
<a class="jd-backlink-chip" href="/guide/why-ai-matters"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">为什么企业必须立刻用好 AI：老板视角的 ROI 与效率账</span></a>
<a class="jd-backlink-chip" href="/guide/getting-started"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">如何开始 AI 转型：90 天从老板亲测到全员落地的实操清单</span></a>
<a class="jd-backlink-chip" href="/prompts/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">提示词模板库：从商业角色系统提示词到 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/models/comparison"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">2026 年 12 月模型对比与选型方案：全景价目表与 4 类角色抄作业</span></a>
<a class="jd-backlink-chip" href="/models/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">模型选择指南（2026.12）：混合路由与全模态速选</span></a>
<a class="jd-backlink-chip" href="/tools/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">AI 工具实测对比（2026 年 12 月）</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">5</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/ai-org/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">AI 组织与工具哲学总纲 · 看懂最牛的 AI 工具，就看懂了未来公司的管理</span></a>
<a class="jd-backlink-chip" href="/ai-org/manager-playbook"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">AI 时代管理者与员工新岗位说明书：KPI 怎么改、怎么招人、怎么防翻车？</span></a>
<a class="jd-backlink-chip" href="/guide/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">AI 商业指南总览（01 · AI 研究）</span></a>
<a class="jd-backlink-chip" href="/guide/getting-started"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">如何开始 AI 转型：90 天从老板亲测到全员落地的实操清单</span></a>
<a class="jd-backlink-chip" href="/guide/what-is-ai"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">什么是 AI：消费品与商业操盘手的底层认知课</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
