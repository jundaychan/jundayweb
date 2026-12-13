# 消费品与企业常用 6 大工作流配方

> **板块 01 · AI 研究 · 流程与自动化** · 最后更新：2026 年 12 月 · **一句话核心价值**：别再空想自动化——下面 6 套经过验证的工作流配方（销售日报、客户跟进、社媒种草流水线、竞品调价监测、工单分流、团队周报）直接附带节点链路与提示词，照着拼 1 小时就能跑出真实省时收益。

## 6 套配方快速选型表

| 配方 | 适用岗位 | 每月预估省时 | 关键风控卡点 |
| --- | --- | --- | --- |
| **1. 每日销售异常日报** | 创始人 / 电商负责人 | 15–30 小时 | SQL 只读账号 |
| **2. 客户 / 经销商跟进提醒** | 销售 / 私域运营 | 10–15 小时 | 避免重复刷屏告警 |
| **3. 社媒种草内容流水线** | 内容营销 / 品牌运营 | 20–40 小时 | **必须人工终审广告法合规** |
| **4. 竞品价格与评论监控** | 选品 / 市场分析 | 8–12 小时 | **仅在有实质变化时才通知** |
| **5. 邮件 / 客服工单分流** | 客服与售后主管 | 30+ 小时 | 投诉与退款强制直转人工 |
| **6. 跨系统周报自动汇总** | 团队管理者 | 6–10 小时 | 关键经营数字需核对源表 |

---

## 配方 1：每日销售异常日报
**链路**：`08:00 定时触发 → 查询昨日订单/广告费/退货率 → AI 分析异动（DeepSeek-V4.1-Flash）→ 推飞书/钉钉群`
```text
你是消费品经营分析师，请基于昨日数据在 200 字内输出：
1. 对比前日及上周同期的核心涨跌；
2. 标出异常波动的 SKU 或渠道（如退货率骤升、ROI 跌破警戒线）；
3. 给出 1 条今天上午最该排查的具体动作。
数据：{{data}}
```

## 配方 2：经销商 / 高客单客户漏跟进提醒
**链路**：`09:00 定时触发 → 筛查 CRM 超 3 天未联系记录 → AI 结合上次沟通记录生成切入话术 → 推负责人并建待办`
```text
客户：{{name}}（阶段：{{stage}}，距上次联系已 {{days_ago}} 天）
上次记录：{{last_note}}
请用 50 字内给出 1 个自然不生硬的回访切入话题及避雷提醒。
```

## 配方 3：新品社媒种草流水线（带 Reflection 反思与合规审核卡点）
**链路**：`新品资料表新增记录 → 豆包 2.1 生成 3 套小红书/抖音初稿 → Reflection 节点（切换挑刺审稿人去 AI 味 + 广告法极限词自查改写）→ 推入「待运营终审」列表 → 人工确认后排期`
```text
基于以下新品信息，写 1 篇真实朋友推荐口吻的小红书种草笔记（300 字左右）：
产品：{{product_name}} · 核心卖点：{{selling_points}} · 人群：{{target_audience}} · 价格：{{price}}
要求：带具体使用场景、规避「最好/第一/根治」等广告法极限词、结尾附 5 个精准长尾标签。
```
::: warning 发布红线
对外社媒内容严禁跳过人工审核直接自动发布，防止编造功效、触碰平台限流词或偏离品牌语气。
:::

## 配方 4：竞品价盘与差评异动监控
**链路**：`每日定时抓取竞品页 → HTML Extract 提价格/活动 → Compare 节点对比昨日快照 → 仅当变动 > 5% 或上新时触发 AI 洞察 → 推选品群`
- **关键技巧**：务必加一个 `Compare` 过滤节点——没变化就静默结束，否则天天推「今日无变化」三天就会被全员静音。

## 配方 5：多渠道工单 / 邮件智能分流
**链路**：`新消息/新邮件到达 → Gemini Decision 1 或 DeepSeek-V4.1-Flash 分类 → 条件路由`
- `常规咨询` → 查 RAG 知识库草拟回复供客服一键发送；
- `质量投诉 / 退款` → 标红紧急，秒推售后主管；
- `渠道合作 / 达人建联` → 自动转发商务群；
- `广告推销` → 静默归档。

## 配方 6：团队多源周报自动汇编
**链路**：`周五 17:00 触发 → 拉取项目表 + 销售汇总 + 客服工单统计 → AI 提炼 300 字结构化周报（本周成果 / 暴露问题 / 下周 Top 3 重点）→ 写入飞书文档并邮件抄送`

---

## 什么时候该从工作流升级到 Agent？

```text
3–5 步线性流程 → 坚持用工作流（稳、省钱、零意外）
      ↓
超过 10 个节点、分支组合爆炸 → 仅把“需要动态判断”的环节换成 Agent
      ↓
多条复杂工作流协同 → 引入 Agent Harness 统一做状态、权限与预算治理
```

---

## 下一步去哪

- 动手搭第一个会自主选工具的 Agent：[搭建你的第一个 Agent](/agent-guide/first-agent)
- 了解 5 种官方认证的编排升级模式：[怎么搭建 Agent Harness](/agent-harness/how)

<!-- BACKLINKS:START -->
<section class="jd-backlinks" aria-label="概念双向链接网">
<div class="jd-backlinks-head">
<span class="jd-backlinks-kicker">CONCEPT GRAPH · 双向链接网</span>
<h3 class="jd-backlinks-title">概念延伸与反向引用</h3>
</div>
<div class="jd-backlinks-grid">
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">本文提到的核心概念 <span class="jd-backlinks-count">2</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-guide/first-agent"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">搭建你的第一个 Agent：1 小时跑通最小闭环</span></a>
<a class="jd-backlink-chip" href="/agent-harness/how"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">怎么搭建 Agent Harness：5 种认证模式、通用原语与选型</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">5</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-skills/recommended"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">热门 Skills 与开源模板推荐（2026 年 12 月）</span></a>
<a class="jd-backlink-chip" href="/roadmap"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">学习路线：板块 01 · AI 研究 4 阶段 6 步能力跃迁</span></a>
<a class="jd-backlink-chip" href="/tools/service"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">AI 客服工具实测（2026 年 12 月）</span></a>
<a class="jd-backlink-chip" href="/workflow/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">工作流自动化：把重复业务交给确定性流水线</span></a>
<a class="jd-backlink-chip" href="/workflow/platforms"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">工作流平台实操指南：n8n / Dify / 飞书 / 钉钉</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
