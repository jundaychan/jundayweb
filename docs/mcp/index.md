# MCP 实战教程：AI 世界的通用 USB-C 接口

> **板块 01 · AI 研究 · 协议与安全** · 最后更新：2026-12-20（周度权威信源校准） · **一句话核心价值**：**MCP（Model Context Protocol）** 是连接 AI 与外部业务系统的通用开放标准——以前给每个 AI 平台对接订单库、ERP 或飞书都要重写一遍胶水代码，有了 MCP，**做一次接口，所有主流 AI 与 Agent 通用**；而随着 **2026-12-18 Skills over MCP 全面转正（GA）**，MCP 更是进化成了「送货上门还自带官方说明书的外部工具箱」。

<figure class="jd-concept-figure">
  <a class="jd-concept-media" href="https://cdn.junday.net/concepts/ai-mcp-protocol.webp" target="_blank" rel="noopener noreferrer" aria-label="查看高清原图：MCP 协议：AI 世界的 Type-C 万能插头">
    <img src="https://cdn.junday.net/concepts/ai-mcp-protocol.webp" alt="MCP 协议：AI 世界的 Type-C 万能插头：一图看懂核心逻辑" width="1536" height="1024" loading="lazy" decoding="async" />
  </a>
  <figcaption>
    <span class="jd-fig-copy"><span class="jd-fig-dot" aria-hidden="true"></span><strong>一图看懂 · MCP 协议：AI 世界的 Type-C 万能插头</strong> — 用统一标准协议终结重复对接，让任意大模型与 Agent 无缝连接企业各类数据与工具。</span>
    <a class="jd-fig-zoom" href="https://cdn.junday.net/concepts/ai-mcp-protocol.webp" target="_blank" rel="noopener noreferrer">看大图 ↗</a>
  </figcaption>
</figure>

## 适用场景与前置条件

- **适用场景**：需要让 AI 直接查公司商品数据库、读本地/云端文档、抓取竞品页面、读写飞书/钉钉/企微或调用内部 ERP，同时不想被某一家大模型厂商锁死。
- **2026-12-20 生态大统一现状**：**MCP**、[Agent Skills（`SKILL.md`）](/agent-skills/index) 与项目总规矩 **`AGENTS.md`** 已共同归入 Linux 基金会旗下的中立组织 **AAIF（Agentic AI Foundation）**（由 Anthropic、OpenAI、Google、AWS、Microsoft 共建），彻底告别厂商锁定——**Claude Code、Codex、Google Antigravity、Orca、Cursor、Dify、扣子、腾讯 WorkBuddy、阿里云百炼** 全部原生支持，国内 MCP 广场收录服务已超 15 万个。

---

## 一、有没有 MCP 的工程成本差距

```text
没有 MCP（M 个 AI × N 个系统 = M×N 套重复对接代码）：
  Claude 查订单库 → 写一套代码
  Codex  查订单库 → 再写一套代码
  Dify   查订单库 → 又写一套代码

有了 MCP（M + N 一次封装、全平台复用）：
  订单库封装 1 个 MCP Server → Claude / Codex / Antigravity / Dify / WorkBuddy 全部即插即用
```

- **MCP vs Skill 的分工（Simon Willison 大白话界定）**：独立工程专家 Simon Willison 用一个一秒听懂的比喻划清了两者边界——
  - **[Agent Skills](/agent-skills/index) 是书架上的「菜谱卡」**：平时只把几行目录标题摆在桌面上省 Token，只有真正要做这道菜时才翻开卡片按步骤执行；
  - **MCP 是带保安亭的「外部供货商」**：把账号密码、API 密钥和访问审计日志统统锁在保安亭（大模型上下文之外），只给 AI 递安全合规的业务数据与操作接口。

---

## 二、2026-12-20 重大升级：Skills over MCP 全面转正（GA）与参数级权限门禁

> **一手权威信源**：Anthropic Engineering（2026-12-18 *Skills over MCP GA*）、Linux Foundation *AAIF*、Claude Code `v2.1.346`–`v2.1.353` 与 Simon Willison 工程笔记。

<figure class="jd-concept-figure">
  <a class="jd-concept-media" href="https://cdn.junday.net/concepts/ai-aaif-skills-over-mcp.webp" target="_blank" rel="noopener noreferrer" aria-label="查看高清原图：带说明书的工具箱：MCP 与 Skill 合体">
    <img src="https://cdn.junday.net/concepts/ai-aaif-skills-over-mcp.webp" alt="带说明书的工具箱：MCP 与 Skill 合体：一图看懂核心逻辑" width="1536" height="1024" loading="lazy" decoding="async" />
  </a>
  <figcaption>
    <span class="jd-fig-copy"><span class="jd-fig-dot" aria-hidden="true"></span><strong>一图看懂 · 带说明书的工具箱：MCP 与 Skill 合体</strong> — AAIF 统一托管下，Skill 管步骤菜谱、MCP 管安全供货，合体后的 Skills over MCP 让 AI 接通工具立刻知道怎么干活。</span>
    <a class="jd-fig-zoom" href="https://cdn.junday.net/concepts/ai-aaif-skills-over-mcp.webp" target="_blank" rel="noopener noreferrer">看大图 ↗</a>
  </figcaption>
</figure>

1. **Skills over MCP（接口自带说明书，2026-12-18 全面转正 GA）**：
   - **以前有什么痛点**：公司好不容易把 ERP 或飞书接成了 MCP 接口，结果员工每次还得另外给 AI 写一大段提示词，教它「查库存要先调 A 接口、再按 SKU 过滤、绝对不能碰 B 字段」。
   - **现在怎么解决**：MCP Server 在提供外部工具的同时，可以同步下发按需加载的标准流程（Skills，Claude Pro/Max/Ultra 已默认开启）——说人话就是<strong>「供货商送货上门时，箱子里直接附带官方操作说明书」</strong>，AI 只要接上这个 MCP，就自动学会怎么合规、不出错地操作这套系统，跨团队、跨电脑零配置复用。
2. **「给权限不给钥匙」升级为企业级标配（参数级 MCP 门禁 + 安全代理）**：
   - 过去老板最怕给 AI 接上内部系统后，它一抽风把不该删的订单全改了。以 **Claude Code（`v2.1.346`–`v2.1.353`，2026-12-18）** 为例，已上线两道硬核门锁：
     - **参数级 MCP 权限门禁**：不再只是粗暴地「允许或禁止整个工具」，而是能精确到具体参数做规则控制（比如只放行 `repo:acme*` 测试库自动操作，碰到核心生产库强制 `ask` 弹窗审批或直接 `deny` 拦截）；
     - **自托管安全代理（Self-Hosted Agent Proxy Beta）**：企业内网的真实账号密钥留在代理服务器里，绝不把明文放进 AI 沙箱——**给 AI 干活的权限，但绝不把保险箱钥匙交到 AI 手里**（更多执行安全细则见 [MCP 安全须知](/mcp/security) 与 [执行型 Agent 指南](/tools/coding-agents)）。
3. **对话内联交互看板（MCP Apps）**：如 [Orca v1.4.308](/ai-org/orca-agent-fleet) 已支持在聊天工具调用里直接弹出可点击、可全屏的交互式 MCP Apps，让运营和老板不再对着纯文本表格猜数据。

---

## 三、国内主流 MCP 平台速览

| 平台 | 规模与特点 | 最适合 |
| --- | --- | --- |
| **百度 MCP World** | 56,700+ 服务器，企业级分类齐全 | 寻找垂直商业服务 |
| **阿里 ModelScope / 阿里云百炼** | 9,200+ 广场调试 + 百炼全托管沙箱，5 分钟免运维接入 | 淘宝/天猫生态及零运维团队 |
| **腾讯云 MCP** | 1,000+ 服务器，原生打通微信小程序与企微生态 | 私域与微信生态品牌 |
| **MCP Planet** | 54,500+ 中立目录，附中文接入教程 | 快速检索与入门学习 |
| **科大讯飞星辰** | 16,300+ 服务器，侧重语音与多模态交互 | 语音客服与外呼场景 |

---

## 四、系列导览

| 篇目 | 核心解决什么问题 | 推荐阅读对象 |
| --- | --- | --- |
| [MCP 快速上手](/mcp/setup) | 10 分钟在 Claude Desktop / Cursor / Dify / 阿里百炼接通第一个 MCP | 全员必读 |
| [MCP 生态精选](/mcp/ecosystem) | 消费品电商、内容与通用办公现成可用的 MCP 清单与准入标准 | 业务与运营负责人 |
| [搭建自己的 MCP](/mcp/build) | 用 Python / TypeScript / Dify 把公司内部 ERP 与订单系统封装成 MCP | 技术与研发人员 |
| [MCP 安全须知](/mcp/security) | 防提示词注入、最小权限隔离与企业级审计红线 | 老板与 IT 负责人 |

---

## 下一步去哪

- 立刻动手接通第一个本地/云端 MCP：[MCP 快速上手](/mcp/setup)
- 回到能力层总架构：[Agent Skills 实战教程](/agent-skills/index) · [RAG 知识库](/rag/index)

<!-- BACKLINKS:START -->
<section class="jd-backlinks" aria-label="概念双向链接网">
<div class="jd-backlinks-head">
<span class="jd-backlinks-kicker">CONCEPT GRAPH · 双向链接网</span>
<h3 class="jd-backlinks-title">概念延伸与反向引用</h3>
</div>
<div class="jd-backlinks-grid">
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">本文提到的核心概念 <span class="jd-backlinks-count">8</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-skills/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Skills 实战教程</span></a>
<a class="jd-backlink-chip" href="/mcp/security"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 安全须知：防提示词注入、沙箱隔离与人工审批红线</span></a>
<a class="jd-backlink-chip" href="/tools/coding-agents"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">执行型 Agent 与多 Agent 编排指南（2026 年 12 月）</span></a>
<a class="jd-backlink-chip" href="/ai-org/orca-agent-fleet"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">拆解 Orca · 老板怎么从「自己干活」升级成管一支零冲突并行的 AI 团队？</span></a>
<a class="jd-backlink-chip" href="/mcp/setup"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 快速上手：10 分钟接通第一个外部系统</span></a>
<a class="jd-backlink-chip" href="/mcp/ecosystem"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 生态精选：消费品与企业现成可用清单</span></a>
<a class="jd-backlink-chip" href="/mcp/build"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">搭建自己的 MCP 服务器：30 分钟接入公司内部系统</span></a>
<a class="jd-backlink-chip" href="/rag/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">RAG 知识库：让 AI 基于你的真实业务数据回答</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">12</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-guide/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent 搭建实战指南：从 0 到生产级运行</span></a>
<a class="jd-backlink-chip" href="/agent-skills/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Skills 实战教程</span></a>
<a class="jd-backlink-chip" href="/agent-skills/recommended"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">热门 Skills 与开源模板推荐（2026 年 12 月）</span></a>
<a class="jd-backlink-chip" href="/agent-skills/what"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">什么是 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/ai-landing/agents"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent 篇：企业如何用好 AI 智能体</span></a>
<a class="jd-backlink-chip" href="/ai-landing/llm"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">大模型篇：选对组合、降级省钱与上下文工程</span></a>
<a class="jd-backlink-chip" href="/ai-org/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">AI 组织与工具哲学总纲 · 看懂最牛的 AI 工具，就看懂了未来公司的管理</span></a>
<a class="jd-backlink-chip" href="/ai-org/crossborder-ecom-playbook"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">跨境电商 AI 全链路实操与分钱手册：VOC、GEO、投流防坑与工作流版税</span></a>
<a class="jd-backlink-chip" href="/ai-org/factory-outer-inner-loop"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">拆解 Factory（Droids）：外环归人、内环归 AI，把公司经验变成可复用的「数字流水线」</span></a>
<a class="jd-backlink-chip" href="/ai-org/linear-context-and-review"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">拆解 Linear · 当干活快到几乎免费，管理的唯一瓶颈只剩「写清任务、喂对上下文、把好验收关」</span></a>
<a class="jd-backlink-chip" href="/ai-org/manager-playbook"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">AI 时代管理者与员工新岗位说明书：KPI 怎么改、怎么招人、怎么防翻车？</span></a>
<a class="jd-backlink-chip" href="/ai-org/orca-agent-fleet"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">拆解 Orca · 老板怎么从「自己干活」升级成管一支零冲突并行的 AI 团队？</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
