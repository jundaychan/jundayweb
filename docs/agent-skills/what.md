# 什么是 Agent Skills

> **板块 01 · AI 研究 · 声明式赋能** · 最后更新：2026 年 12 月 · **一句话核心价值**：Agent Skills 是赋予大模型的「模块化按需加载手艺」——既有接入外部系统的工具动作（查订单、发通知、跑脚本），也包含封装团队 SOP 的 `SKILL.md` 技能包，让 AI 在不撑爆上下文的前提下按品牌标准直接交付。

## 适用场景与前置条件

- **适用场景**：希望 AI 不再只回答「建议你用 Excel 做透视表」，而是能直接读取销售表、按公司口径算出毛利、并输出格式化周报。
- **前置条件**：无需会写代码；先梳理清楚你最常重复做的 **1 件具体任务**（输入是什么、步骤是什么、合格标准是什么）。

---

## 一、有 Skill 与没有 Skill 的本质区别

| 消费品日常需求 | 没有 Skills（纯聊天） | 装了 Skills（会干活） |
| --- | --- | --- |
| 「查一下订单 A12345 到哪了」 | 「请登录店铺后台查看物流」 | 自动调用物流接口，回复「顺丰 SF789，明日送达」 |
| 「按品牌调性写 5 条新品小红书笔记」 | 泛泛输出带浓重 AI 味的通用文案 | 自动加载品牌禁词表与历史爆款结构，直出合规初稿 |
| 「汇总上周 300 条差评找产品硬伤」 | 「建议把评论分类后用统计软件分析」 | 自动运行评价归因脚本，输出 Top 5 痛点与改进建议 |

### 各平台术语统一对照
无论平台叫 **Skill**（扣子 / Claude Code / Codex / Antigravity）、**Tool**（Anthropic / Dify / LangChain）还是 **Function / Action**（OpenAI / Microsoft），本质完全一致：**明确声明 AI 拥有什么能力、什么时候该用、需要什么输入、产出什么结果。**

---

## 二、Skill 的工作原理与三要素

```text
① 注册能力声明（Skill 名称 + 触发描述 + 参数/SOP）
        ↓
② 用户提出业务需求（如「帮我核查这份新品详情页有没有违禁词」）
        ↓
③ Agent 自主判断是否触发对应 Skill，并抽取结构化参数
        ↓
④ 执行外部工具或按 SKILL.md 规范跑完流程 → 返回验收级结果
```

### 一个标准 Skill 必须写清三要素
以电商「查询订单状态」为例：

| 要素 | 示例写法 | 为什么重要 |
| --- | --- | --- |
| **名称** | `query_order_status` | Agent 内部唯一调用标识，建议带业务前缀 |
| **触发描述** | 「查询最近 30 天订单的支付与物流进度。当用户问快递在哪、发货没时调用；不用于处理退款申请。」 | **决定 AI 能否在正确时机触发**（Anthropic 建议至少写清适用与禁用边界） |
| **输入参数 / 规范** | `order_id`（必填字符串，如 `A12345`） | 约束参数格式，防止 AI 乱填字段 |

---

## 三、Skill 的 4 种类型与搭建门槛

| 能力类型 | 消费品团队高频举例 | 零代码 / 低代码选型 |
| --- | --- | --- |
| **查询类** | 查订单、查库存、查达人历史投放 ROI | 扣子 / Dify + MCP |
| **操作类** | 提交退换货单、推送飞书异常告警、批量改图名 | Dify / n8n / 执行型 Agent |
| **分析类** | 评论情感归因、SKU 毛利测算、竞品价盘监控 | `SKILL.md` + Python 脚本 |
| **生成类** | 品牌口吻种草笔记、主图提示词、招商大纲 | `SKILL.md`（零代码纯 Markdown） |

---

## 四、Skill 与 MCP 的关系（2026.12 行业共识）

截至 2026 年底，**OpenAI、Anthropic、Google、Microsoft、扣子、Dify** 等主流平台均已全面支持 **MCP（Model Context Protocol）**：
- **MCP 是硬件接口（USB-C）**：解决「怎么安全连上你的飞书、数据库、ERP、邮箱」。
- **Skill 是岗位手册（SOP）**：解决「连上数据之后，按什么商业逻辑分析、套什么模板交付」。
- **黄金搭档**：用 MCP 统一打通数据源，用 `SKILL.md` 沉淀品牌打法，换模型也不丢失团队资产。

---

## 避坑清单

1. **只写 4 个字的模糊描述**：把描述写成「查订单」极易导致 AI 漏触发或误触发，务必写明触发语境与禁区。
2. **把所有能力全塞进一个大 Skill**：一个 Skill 超过 3 个不相关职责后，稳定性会断崖下跌；应按单一职责拆分。

---

## 下一步去哪

- 掌握高稳定性 Skill 的设计铁律：[如何设计好的 Skills](/agent-skills/design)
- 直接动手做你的第一个 Skill：[手把手搭建教程](/agent-skills/build)
- 了解外部系统统一接口：[什么是 MCP](/mcp/index)

<!-- BACKLINKS:START -->
<section class="jd-backlinks" aria-label="概念双向链接网">
<div class="jd-backlinks-head">
<span class="jd-backlinks-kicker">CONCEPT GRAPH · 双向链接网</span>
<h3 class="jd-backlinks-title">概念延伸与反向引用</h3>
</div>
<div class="jd-backlinks-grid">
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">本文提到的核心概念 <span class="jd-backlinks-count">3</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-skills/design"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">如何设计好的 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/agent-skills/build"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">手把手搭建 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/mcp/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 实战教程：AI 世界的通用 USB-C 接口</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">3</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-skills/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Skills 实战教程</span></a>
<a class="jd-backlink-chip" href="/agent-skills/design"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">如何设计好的 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/roadmap"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">学习路线：板块 01 · AI 研究 4 阶段 6 步能力跃迁</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
