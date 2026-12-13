# 怎么搭建 Agent Harness：5 种认证模式、通用原语与选型

> **板块 01 · AI 研究 · 生产架构** · 最后更新：2026 年 12 月 · **一句话核心价值**：Anthropic 工程总结的第一原则是 **「只在确实能改善效果时才增加复杂度」**——90% 的商业需求只需用下面 5 种从简到繁的架构模式即可搞定，并遵循 **「通用基础原语胜过海量细碎定制工具」** 的极简哲学。

## 适用场景与模式速选树

```text
你的业务任务特征是什么？
├── 步骤固定清晰（写稿 → 查违禁词 → 排版）      → 模式 1：提示词链（最常用）
├── 来单类型混杂（FAQ / 投诉 / 合作）            → 模式 2：路由分发（最省钱）
├── 多维独立调研或交叉审核                       → 模式 3：并行处理（提速+防漏）
├── 需求开放、步骤需边干边拆（多文件研发/深研）    → 模式 4：编排-工人（高自治）
├── 交付质量要求极高（品牌主稿/核心代码）          → 模式 5：生成-评估循环（保上限）
└── 端到端交付完整复杂产品                        → 进阶：三 Agent 架构（规划+生成+独立验收）
```

---

## 一、5 种经过生产验证的架构模式

| 模式 | 核心机制 | 消费品/品牌实战案例 | 实测收益 |
| --- | --- | --- | --- |
| **1. 提示词链（Prompt Chaining）** | 把任务拆成 2–4 步串联，每步间加确定性校验关口 | 新品详页文案：提炼卖点 → 写分屏初稿 → 广告法违禁词校验 → 润色定稿 | 准确率较单次调用提升 30%–50% |
| **2. 路由分发（Routing）** | 先用极便宜决策模型分类，再按难度派给不同模型或人工 | 客服进线：`Gemini Decision 1` 毫秒判定意图 → FAQ 走 Flash，投诉秒转主管 | 综合 API 成本直降 60%–85% |
| **3. 并行处理（Parallelization）** | **分工并行**（多维度同时跑）或 **投票表决**（多模型交叉审） | 选品调研同时派 3 路并行扒「价格带 / 差评痛点 / 社媒声量」再合并；或 3 模型联审合规红线 | 端到端耗时砍半，漏审率趋近于零 |
| **4. 编排-工人（Orchestrator-Workers）** | 中央经理 Agent 动态拆分子任务，派给隔离工人执行并汇总 | 多 Agent 并发改官网：协调者拆 4 个不重叠目录，交给多 Worktree 工人并行交付 | 突破单线程瓶颈，适合非标复杂任务 |
| **5. 生成-评估循环（Evaluator-Optimizer）** | 生成 AI 写初稿，**独立评估 AI** 挑毛病打回重写直到达标 | 高客单品牌专栏 / 核心代码交付：写作模型与独立挑刺评审分离，拒绝自我盲目打高分 | 稳定拉齐资深总监交付水准 |

### 进阶：复杂交付的三 Agent 架构
当需要从零交付完整软件或全套商业方案时，采用 **规划 Agent（拆说明书）→ 生成 Agent（逐模块开发自测）→ 独立评估 Agent（按验收合约 + 真实浏览器操作验收，不达标打回）** 的三角制衡架构，把烂尾率压到最低。

---

## 二、Anthropic 工具设计铁律：通用基础原语胜过海量细碎定制工具

传统软件思维搭 Agent 时，团队总想为每个细分场景手写一个专用工具（比如单独写 `count_csv_rows`、`filter_refund_orders`、`rename_jpg_files`……最后攒出 60 个微工具）。**Anthropic Engineering 在 Claude Code 等旗舰产品的实战中验证了相反的规律：**

> **几个强大的「通用基础原语（General Primitives）」——例如受控沙箱内的 Bash 终端、文件读写、全文搜索（`grep`/`find`）+ 1 个只读 SQL 接口——远远胜过维护 50 个细碎定制工具！**

| 维度 | 50 个细碎定制微工具 | 3–5 个通用基础原语（在沙箱内） |
| --- | --- | --- |
| **上下文开销** | 仅工具定义就占上万 Token，极易引发 Context Rot | 定义极短，上下文全留给真实业务问题 |
| **应对长尾需求** | 老板临时提个新筛选口径就得等研发加新接口 | 模型现场写 10 行 Python/SQL 动态组合解决 |
| **研发维护成本** | 业务一变，几十个胶水接口跟着报废 | 底层原语几乎零维护，业务规则全沉淀在轻量 [Agent Skills](/agent-skills/index) 中 |

**安全前提**：赋予通用原语（如 Bash/Python 执行）必须严格关在 **隔离沙箱（Docker / MicroVM / 专用目录）** 中，并对资金与外发写操作保留人工审批卡点。

---

## 三、2026.12 编排策略与技术栈选型

### 代码控制编排 vs AI 自主编排
- **生产环境优先代码控制编排**：用明确的代码逻辑管好路由、重试、审批与预算上限，**仅在真正需要柔性判断的环节把决策权交给模型**。

### 主流框架对比表
| 技术栈 | 核心优势 | 最适合团队 |
| --- | --- | --- |
| **原生模型 API + 轻量代码** | 零黑盒抽象、最好调试、迭代最快（Anthropic 首推起点） | 场景明确、研发精干的团队 |
| **OpenAI Agents SDK** | 原生集成 Session、Guardrails 安全护栏与全链路 Tracing | 以 GPT-6.3 Astra 为主力的研发 |
| **LangGraph** | 强状态图引擎，自带断点续传与时间旅行调试 | 超过 10 步的长链路复杂状态流 |
| **Microsoft Agent Framework** | 企业级权限与 Azure 云生态深度整合 | 微软技术栈中大型企业 |
| **Orca / OpenHands** | 多 Git Worktree 并发编排，支持跨厂商混搭 Claude / Codex / Gemini | 一人公司与高频产研内容并行交付 |

---

## 避坑清单

1. **忌一上来就引入重型黑盒框架**：80% 的业务用几十行原生代码 + 清晰状态机就能跑得更稳，上线后再按真实痛点补框架。
2. **忌给单个 Agent 堆砌 20+ 细碎微工具**：优先给通用基础原语 + 5–10 个高信号业务工具，复杂 SOP 交给按需加载的 [Agent Skills](/agent-skills/design)。
3. **忌写满屏咆哮式硬约束**：遵循 **Less is More / Unhobbling**，把防错精力放在清晰的环境反馈与自动化校验脚本，而不是把强模型捆成木乃伊。

---

## 下一步去哪

- 逐项了解生产级 Harness 的 11 个标准模块与长程防失忆机制：[Agent Harness 核心组件](/agent-harness/what)
- 把选好的架构落成可运行的第一个实例：[搭建第一个 Agent](/agent-guide/first-agent)

> **延伸权威信源**：Anthropic Engineering *Building Effective Agents* & *General Primitives vs Bespoke Tools*；OpenAI *A Practical Guide to Building Agents*。

<!-- BACKLINKS:START -->
<section class="jd-backlinks" aria-label="概念双向链接网">
<div class="jd-backlinks-head">
<span class="jd-backlinks-kicker">CONCEPT GRAPH · 双向链接网</span>
<h3 class="jd-backlinks-title">概念延伸与反向引用</h3>
</div>
<div class="jd-backlinks-grid">
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">本文提到的核心概念 <span class="jd-backlinks-count">4</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-skills/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Skills 实战教程</span></a>
<a class="jd-backlink-chip" href="/agent-skills/design"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">如何设计好的 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/agent-harness/what"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Harness 的 11 个核心组件与长程防失忆架构</span></a>
<a class="jd-backlink-chip" href="/agent-guide/first-agent"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">搭建你的第一个 Agent：1 小时跑通最小闭环</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">4</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-harness/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Harness 实战系列：生产级智能体工程护栏</span></a>
<a class="jd-backlink-chip" href="/agent-harness/why"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">为什么要懂 Agent Harness：为什么 90% 的 Agent 死在上线前</span></a>
<a class="jd-backlink-chip" href="/ai-landing/agents"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent 篇：企业如何用好 AI 智能体</span></a>
<a class="jd-backlink-chip" href="/workflow/recipes"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">消费品与企业常用 6 大工作流配方</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
