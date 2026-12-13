# 会动手的 AI：执行型 Agent 与多 Agent 编排工具指南（2026 年 12 月最新）

> **最后更新：2026 年 12 月** · 2026 年底的 AI 落地早已告别“在聊天框复制粘贴”。**执行型 Agent** 能直接读你的项目、改文件、写代码、跑测试、做 PPT、接 MCP 调外部系统；而**多 Agent 并发编排**让你一个人像项目总监一样，同时指挥多个 Agent 并行交付。

## 一、2026.12 主流执行型 Agent 全景表

| 工具 | 出品方 / 生态 | 底层旗舰模型 | 核心定位 | 国内直连 | 适合人群 |
|------|-------------|-------------|---------|---------|---------|
| **腾讯 WorkBuddy** | 腾讯云 | 混元 / 多模型接入 | 桌面办公数字同事（PPT/Word/Excel、本地文件批处理、企微/飞书/钉钉联动） | ✅ | 非技术老板、运营与行政团队 |
| **Claude Code** | Anthropic | **Claude Fable 5.2** | 终端与 IDE 编程 Agent 标杆，支持 **Agent Teams** 多角色协作与标准 Skills/MCP | ❌ 需翻墙 | 研发团队、独立开发者、一人公司 |
| **OpenAI Codex** | OpenAI | **GPT-6.3 Astra** | 云端 + 本地终端编程 Agent，支持 Persistent 长链路自主规划与定时任务 | ❌ 需翻墙 | 编程新手到专业开发者、自动化任务 |
| **Google Antigravity** | Google | **Gemini 4（Neon / Carbon）** | 新一代 Agentic 开发环境，深度集成 Gemini 4、Nano Banana 3、浏览器验证与多任务并发 | ❌ 需翻墙 | 全栈开发、视觉+代码一体交付、Google AI Pro/Ultra 用户 |
| **Orca / OpenHands** | 多 Agent 编排生态 | 支持跨厂商混搭（Claude / Codex / Gemini 等） | **多 Agent 并发编排与多工作树协同**：拆分任务 DAG，让多个 Agent 在隔离 Worktree 并行改仓、互相 Review | 视底层模型 | 进阶一人公司、高效产研团队 |

::: tip 一句话选型
- **不懂代码、只想让 AI 动手处理本地办公文档** → **腾讯 WorkBuddy**（国内直连，门槛最低）；
- **写代码、做独立站/内部工具、自动化业务流** → **Claude Code**（工程主力）/ **Codex**（长链路自主）/ **Google Antigravity**（性价比与全栈多模态强）；
- **要同时并行跑 3–5 个模块或让不同模型互相交叉审查** → 上 **Orca / OpenHands** 多 Agent 编排。
:::

---

## 二、核心工具速览

### 1. 腾讯 WorkBuddy：国内直连的“桌面办公数字同事”
- 批量把几十份 PDF/报表整理成 Excel 汇总，一句话产出 PPT/Word；
- 支持接入企业微信、飞书、钉钉、QQ 与 MCP 协议，人在外面用手机就能远程派活。
- 📖 完整实操：[腾讯 WorkBuddy 完全上手指南](/tools/workbuddy-guide)

### 2. Claude Code（驱动自 Claude Fable 5.2）
- 理解整个代码库与业务文档，跨多文件修改、执行终端测试、管理 Git，并支持 **Agent Teams** 拆分子任务并行推进；
- 核心心法：**先 Plan 再动手**、用 `CLAUDE.md` 写清项目规矩、把高频 SOP 封装成 **Agent Skills**、通过 **MCP** 连接内部系统。
- 📖 完整实操：[Claude Code 完全上手指南](/tools/claude-code-guide)

### 3. OpenAI Codex（驱动自 GPT-6.3 Astra）
- 结合 **GPT-6.3 Astra** 最长 24 小时 Persistent 长链路自主推理能力，适合“把一份明确的需求与验收标准扔给它，让它在沙盒里自己写完、跑通测试再交卷”；
- 支持线程并发、Skills 扩展与定时任务。
- 📖 完整实操：[Codex 完全上手指南](/tools/codex-guide)

### 4. Google Antigravity（驱动自 Gemini 4 系列）
- Google 推出的新一代 Agent-First 开发环境，原生内置 **Gemini 4 Neon / Carbon**、图片生成（Nano Banana 3）、子 Agent 调度与浏览器自动化验收；
- 配合 **Google AI Pro（$19.99/月）** 即可享受充裕额度，重度团队可升级 **Google AI Ultra（5x $99.99 / 20x $199.99/月）** 解锁 Carbon 旗舰与最高并发配额。

### 5. 多 Agent 并发编排（Orca / OpenHands）
2026 年底最高杠杆的工作方式不再是“盯一个 Agent 干完再派下一个”，而是：
1. **按模块拆任务**（例如 Agent A 写后端接口，Agent B 改前端页面，Agent C 写测试与审核文档）；
2. **隔离工作区并行跑**（各自独立 Git Worktree，互不污染）；
3. **跨模型交叉质检**（用 Claude Fable 5.2 写代码，用 GPT-6.3 Astra 或 Gemini 4 Carbon 做独立 Review，并用 **Gemini Decision 1** 做批量合规/质量初筛）。

---

## 三、安全底线（必读）

::: warning 授权最小化原则
执行型 Agent 能直接读写本地文件、执行终端命令、甚至推送代码与调用外部 API。请牢记三条底线：
1. **目录隔离**：只授权当前项目文件夹，绝不把整块硬盘或存有密码/财务明文的目录直接开放；
2. **Git 版本保护**：所有修改必须在 Git 仓库与独立分支中进行，随时可一键回滚；
3. **敏感动作人工确认**：发外部邮件、退款、删库、推送生产环境等高风险操作，必须保留人工审批卡点（参见 [Agent Harness](/agent-harness/index) 与 [MCP 安全须知](/mcp/security)）。
:::
