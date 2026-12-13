# 工作流平台实操指南：n8n / Dify / 飞书 / 钉钉

> **板块 01 · AI 研究 · 流程与自动化** · 最后更新：2026 年 12 月 · **一句话核心价值**：选定团队已经在用的平台生态，照着下方 4 套最小闭环实操（每日销售日报、智能客服分流、客户跟进提醒、审批后自动摘要），半天内即可把第一条自动化流程跑起来。

## 平台能力速查表

| 维度 | n8n | Dify 工作流 | 飞书多维表格 | 钉钉宜搭 | 扣子（Coze） |
| --- | --- | --- | --- | --- | --- |
| **系统集成数** | 700+（最灵活） | 50+（原生双向 MCP） | 飞书全生态 | 钉钉与阿里云生态 | 100+（字节生态） |
| **内置知识库** | 需外接 | ✅ 强 | 轻量文档 | 配合百炼 | ✅ 强 |
| **私有化部署** | ✅ 开源免费 | ✅ 开源免费 | 云端（企业版含） | 云端（企业版含） | 云端免费起 |
| **上手门槛** | 中等 | 中等 | 极低（零代码） | 极低（低代码） | 极低（零代码） |

---

## 实操一：n8n — 每日 08:00 销售异常日报（开源跨平台首选）

**一键启动本地/服务器实例**：
```bash
docker run -d --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n n8nio/n8n
```

访问 `http://localhost:5678` 新建工作流，按顺序串联 4 个节点：
1. **Schedule Trigger**：设每天 `08:00` 触发。
2. **MySQL / PostgreSQL（使用只读账号）**：查询昨日订单量、成交额与平均客单价：
```sql
SELECT DATE(created_at) AS date, COUNT(*) AS order_count,
       SUM(amount) AS total_amount, AVG(amount) AS avg_amount
FROM orders
WHERE created_at >= CURDATE() - INTERVAL 1 DAY AND created_at < CURDATE();
```
3. **LLM 分析节点**（接入 **DeepSeek-V4.1-Flash** 或 **豆包 2.1 Turbo** 低成本模型）：
```text
用 200 字以内分析昨日销售数据：指出环比异常、高退货风险及 1 条今日运营动作建议。
订单数：{{$json.order_count}} · 销售额：{{$json.total_amount}} · 客单价：{{$json.avg_amount}}
```
4. **HTTP Request（POST 到飞书/钉钉群机器人 Webhook）**：
```json
{
  "msg_type": "text",
  "content": { "text": "📊 昨日销售异常日报\n\n{{$json.output}}" }
}
```
点击 `Execute Workflow` 手动试跑，确认群内收到卡片后打开定时开关。

---

## 实操二：Dify 工作流 — 智能客服分流（RAG + 路由首选）

适合已在 Dify 建好商品知识库的消费品团队：
```text
客户消息 → [分类节点（Decision 1 / DeepSeek-V4.1-Flash）] → [条件分支]
  ├── FAQ 常问 → [知识库检索 Top K=3] → [LLM 按资料作答] → 输出
  ├── 投诉/退款 → 直接输出「已为您优先转接专属人工主管」并推群告警
  └── 选购咨询 → [商品卖点检索] → [导购风格推荐] → 输出
```

**关键分类节点提示词**：
```text
仅返回一个分类标签（FAQ / 投诉 / 咨询 / 其他），不要输出多余解释：
- FAQ：物流、保质期、使用方法、常规退换政策
- 投诉：情绪不满、质量破损、要求赔付或举报
- 咨询：选色号、选尺码、适用肤质与搭配建议
客户消息：{{input}}
```

---

## 实操三：飞书多维表格 — 经销商 / VIP 客户漏跟进提醒（零代码）

1. 建表字段：`客户名称（文本）`、`负责人（人员）`、`最后跟进日期（日期）`、`状态（单选）`、`AI 摘要（AI 字段，自动提炼历史沟通要点）`、`需提醒（公式）`：
   `=IF(AND(状态="跟进中", TODAY()-最后跟进日期>3), "是", "否")`
2. 右上角「自动化 → 新建」：每天 `09:00` 触发 → 筛选 `需提醒 = "是"` → 给对应负责人发飞书卡片：
```text
⏰ 客户跟进提醒：{{客户名称}} 已超过 3 天未跟进，请今日联系并更新记录。
```

---

## 实操四：钉钉宜搭 — 合同审批通过后自动出要点摘要

在钉钉宜搭中配置审批流 → 挂载「审批通过后」触发器 → 接入 **通义千问 Qwen4-Max** 节点抽取「账期、交付节点、违约条款」3 项要点 → 自动推送钉钉群通知财务与采购备忘。

---

## 避坑清单

1. **连接数据库一律给只读账号**：哪怕是内部日报工作流，也绝不用带写权限的管理员账号配置 SQL 节点。
2. **加设失败告警**：n8n 与 Dify 都要开启 Error Workflow，一旦接口鉴权过期或数据库超时，立刻发消息通知维护人，避免静默断更一周没人发现。

---

## 下一步去哪

- 直接套用 6 套完整提示词与流程模板：[常用工作流配方](/workflow/recipes)
- 回到工作流总览：[工作流自动化概览](/workflow/index)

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
<a class="jd-backlink-chip" href="/workflow/recipes"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">消费品与企业常用 6 大工作流配方</span></a>
<a class="jd-backlink-chip" href="/workflow/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">工作流自动化：把重复业务交给确定性流水线</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">2</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-guide/first-agent"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">搭建你的第一个 Agent：1 小时跑通最小闭环</span></a>
<a class="jd-backlink-chip" href="/workflow/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">工作流自动化：把重复业务交给确定性流水线</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
