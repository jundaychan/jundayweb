# 如何设计好的 Agent Skills

> **板块 01 · AI 研究 · 声明式赋能** · 最后更新：2026 年 12 月 · **一句话核心价值**：Anthropic 在工程实践中发现「花在工具/Skill 设计上的时间比调提示词更有回报」——遵循 **渐进式披露按需加载 + 6 条防错铁律 + 5 种高频设计模式 + 3 级审批护栏**，即可把 Agent 的稳定执行率从 60% 拉升到 95% 以上。

## 适用场景与前置条件

- **适用场景**：你已经试着给 Agent 配了工具或写了 Skill 文档，但经常出现「该调不调、乱调工具、参数填错、上下文撑爆或越权操作」等线上顽疾。
- **前置条件**：已明确目标业务流程（参见 [什么是 Agent Skills](/agent-skills/what)）。

---

## 一、高稳定 Skill 设计 6 条铁律

结合 Anthropic《Building Effective Agents》与 OpenAI 生产实践，核心避坑法则浓缩为 6 条：

| 铁律 | 核心动作 | 反面教材 vs 正面示范 |
| --- | --- | --- |
| **1. 描述当入职手册写** | 写明何时用、何时禁用、必填字段与返回上限 | ❌ `搜索订单` → ✅ `按商品名或日期搜历史已完成订单，最多返 20 条；进行中订单改用 get_active_orders` |
| **2. 宁少勿多（5–10 个最优）** | 单个 Agent 挂载工具超过 20 个且功能重叠时，准确率骤降（Vercel 砍掉 80% 工具后反升） | 按岗位拆 Agent，而非把全公司 50 个接口全挂给一个全能机器人 |
| **3. 合并同类动作** | 用 1 个 Skill + `action` 枚举替代 3 个碎工具 | ❌ `create_pr / review_pr / merge_pr` → ✅ `github_pr(action="create\|review\|merge")` |
| **4. 防呆设计（Poka-yoke）** | 用枚举限制可选值、强制必填字段、系统自动注入已知上下文 | 状态码强制枚举 `pending / shipped / completed`；登录态 `user_id` 由后端注入，别让 AI 猜 |
| **5. 返回高信号精炼数据** | 只返回决策所需的 4–6 个核心字段，勿丢 50 个字段的原始大 JSON | 只返 `order_id / status / tracking / eta`，省 Token 又防注意力分散 |
| **6. 命名空间分组** | 统一 `业务域_动作` 前缀，让模型一眼分清职责边界 | `order_query / order_refund`、`crm_lookup / crm_update` |
| **7. 渐进式披露（防膨胀）** | 把超长范文库与校验逻辑拆到 `references/` 和 `scripts/` 按需读取，主 `SKILL.md` 精炼在 1–2 页内；**忌写满屏 `CRITICAL/MUST` 咆哮式警告** | ❌ 5,000 字巨型全局提示词 → ✅ 精炼主流程 + 按需加载范例与确定性校验脚本 |

---

## 二、消费品与企业高频 5 种 Skill 设计模式

| 设计模式 | 适用痛点 | 消费品业务实战例子 |
| --- | --- | --- |
| **① 工具包装（Tool Wrapper）** | 把外部 API 加上行业常识包装给 AI | 「查物流 Skill」：输入单号自动识别快递公司，返回异常停留预警 |
| **② 生成器（Generator）** | 按固定框架批量输出格式统一的内容 | 「新品卖点生成器」：固定输出 20 字标题 + 3 条核心卖点 + 适用场景 + 行动号召 |
| **③ 审核员（Reviewer）** | 按红线清单做上线前自动质检 | 「广告法合规审核 Skill」：对照极限词与护肤功效红线逐条标出风险与替换词 |
| **④ 采访者（Inversion）** | 需求模糊时强制 AI 先问清再干活 | 「大促策划 Skill」：先追问品类、客单价、库存与目标毛利，收齐后再出方案 |
| **⑤ 流水线（Pipeline）** | 多步骤有依赖且每步必须验收 | 「选品调研流水线」：抓竞品差评 → 校验样本量 → 提取痛点 → 对比自家成本 → 出选品报告 |

---

## 三、异常处理与风险审批分级

### 4 类调用失败的处理策略
| 失败类型 | 常见原因 | 工程处理 |
| --- | --- | --- |
| **临时抖动** | 接口超时、限流 | 退避自动重试 2–3 次 |
| **参数可自愈** | 格式不对、缺必填项 | 把清晰报错原样返给 Agent（标 `is_error: true`），让它自行修正重试 |
| **信息或权限不足** | 缺订单号、需跨部门授权 | 立刻暂停并向用户追问 |
| **系统宕机** | 内部服务不可用 | 落审计日志、告警运维并平滑转人工 |

### 三级权限审批红线
| 风险级别 | 典型操作 | 审批策略 |
| --- | --- | --- |
| **低风险（只读）** | 查订单、查库存、搜知识库、算毛利 | Agent 自主静默执行 |
| **中风险（内部写）** | 建内部工单、更新标签、发群播报 | 执行后同步通知负责人留痕 |
| **高风险（资金/对外）** | **退款、改价格、删数据、对外发帖/发邮件** | **强制人工确认放行（Human-in-the-loop）** |

::: warning 管理底线
任何能直接造成资金损失、客诉危机或数据不可逆丢失的 Skill，绝不允许无审批全自动执行。这不是模型够不够聪明的问题，而是企业风控常识。
:::

---

## 下一步去哪

- 按设计铁律动手搭第一个 Skill：[手把手搭建教程](/agent-skills/build)
- 直接抄现成消费品/企业蓝图：[Agent Skills 实战案例](/agent-skills/cases)
- 补齐生产级工程护栏：[Agent Harness 核心组件](/agent-harness/what)

> **延伸权威信源**：Anthropic Engineering *Building Effective Agents*, *Writing Tools for Agents* & *Agent Skills Progressive Disclosure*。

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
<a class="jd-backlink-chip" href="/agent-skills/what"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">什么是 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/agent-skills/build"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">手把手搭建 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/agent-skills/cases"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Skills 实战案例：消费品与企业 4 套蓝图</span></a>
<a class="jd-backlink-chip" href="/agent-harness/what"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Harness 的 11 个核心组件与长程防失忆架构</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">9</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-harness/how"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">怎么搭建 Agent Harness：5 种认证模式、通用原语与选型</span></a>
<a class="jd-backlink-chip" href="/agent-skills/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Skills 实战教程</span></a>
<a class="jd-backlink-chip" href="/agent-skills/what"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">什么是 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/mcp/build"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">搭建自己的 MCP 服务器：30 分钟接入公司内部系统</span></a>
<a class="jd-backlink-chip" href="/prompts/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">提示词模板库：从商业角色系统提示词到 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/prompts/business"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">商业决策角色系统提示词（8 套完整高管大脑）</span></a>
<a class="jd-backlink-chip" href="/prompts/techniques"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">提示词工程 10 大技巧（2026.12 商业实操版）</span></a>
<a class="jd-backlink-chip" href="/roadmap"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">学习路线：板块 01 · AI 研究 4 阶段 6 步能力跃迁</span></a>
<a class="jd-backlink-chip" href="/tools/writing"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">文字 AI 工具实测（2026 年 12 月）</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
