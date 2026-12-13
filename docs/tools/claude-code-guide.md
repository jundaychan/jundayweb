# Claude Code 完全上手指南：最强工程型编程 Agent

> **板块 01 · AI 研究 · 工具与实测** · 最后更新：2026 年 12 月 · **一句话核心价值**：由 **Claude Fable 5.2** 驱动的 Claude Code 是当前软件工程与复杂任务交付的公认标杆——它能读懂整个项目目录、跨文件精准改造、执行测试，并通过 **Agent Teams + Skills + MCP** 让你像总监一样指挥研发流水线。

<img src="/images/guides/logo-anthropic.svg" alt="Anthropic" style="height:26px;margin:8px 0" /><br><sub>Claude Code 由 Anthropic 出品（上方为其官方标识，仅用于指代该产品）</sub>

## 适用场景与前置条件

- **适用人群**：愿意在终端敲 3 行安装命令、追求最高代码与长文档修改质量的创始人、独立开发者与运营技术骨干。
- **不适合人群**：完全不想碰命令行、只想批量处理本地 PPT/Word/Excel 的老板，请直接改用 [腾讯 WorkBuddy 指南](/tools/workbuddy-guide)；首次接触编程 Agent 想先用图形界面，可先看 [Codex 指南](/tools/codex-guide)。
- **成本与前置**：官方订阅 Claude Pro **$20/月**（重度使用可选 Max $100 / Ultra $200）或走合规中转按量付费；电脑需安装基础运行环境 **Node.js**。

::: details 终端与核心术语速查表（点开）
| 术语 | 大白话含义 |
| --- | --- |
| **终端（Terminal / PowerShell）** | 电脑里输入命令的窗口：Windows 搜索 `PowerShell`，Mac 按 `Command + 空格` 输入「终端」 |
| **Node.js / npm** | 安装 Claude Code 所需的基础软件与自带包管理器 |
| **Plan 模式** | 先列执行计划，你批准后再改文件 |
| **`/clear` 与 `/compact`** | 输入框内快捷指令：`/clear` 清空开启新任务，`/compact` 压缩当前对话保留关键结论 |
| **`CLAUDE.md`** | 放在项目根目录的入职说明书，写清规范与禁区，每次启动自动加载 |
| **Agent Teams** | 多角色子 Agent 协作机制，可并行拆分编码、测试与审核任务 |
:::

---

## 一、四步安装与启动

![Claude Code 安装四步](/images/guides/claude-code-install.svg)

::: tip 省事捷径
如果你使用国内中转渠道，[claude-code-guide 中文指南](https://github.com/claude-code-chinese/claude-code-guide) 提供一键配置脚本，填入接入地址与 API Key 即可自动完成下方配置；手动安装同样只需 4 步。
:::

1. **安装 Node.js**：前往官网 `nodejs.org` 下载 LTS 安装包，双击默认一路下一步。
2. **安装 Claude Code**：打开终端，复制下面命令回车：
```bash
npm install -g @anthropic-ai/claude-code
```
3. **检查是否安装成功**：
```bash
claude --version
```
4. **配置接入并启动**：官方用户直接运行 `claude` 按提示完成登录；中转渠道用户按服务商说明配置环境变量后再运行 `claude`：
```bash
ANTHROPIC_BASE_URL=https://中转服务给你的地址/
ANTHROPIC_AUTH_TOKEN=你的API_key
```

::: warning 合规与安全提醒
Anthropic 官方对中国大陆及中资控股企业有严格访问限制；国内企业生产环境请做好合规评估或采用国产模型平替。若个人学习阶段使用中转服务，切勿传入核心商业机密，先小额充值测试，并严禁外泄 API Key。
:::

---

## 二、用好 Claude Code 的四条核心心法

![Claude Code 的正确姿势：先规划再动手](/images/guides/claude-code-flow.svg)

### 1. 先 Plan 再动手，把返工消灭在写代码之前
面对跨多个文件的改动（如给品牌独立站新增会员积分页或重构选品计算器），先进入 **Plan 模式**，要求它列出「改哪些文件、影响哪些模块、怎么验证」。确认无误再放行执行。

### 2. 管住上下文：善用 `/clear`、`/compact` 与 `@文件`

![管好上下文：/compact 压缩、/clear 重置](/images/guides/claude-code-context.svg)

对话越拖越长，就会触发 **Context Rot（上下文腐烂）**——AI 的指令遵循精度明显下降、账单飙升：
- **做完一个独立需求** → 立刻打 `/clear` 重置会话；
- **单次复杂任务对话过长** → 打 `/compact` 压缩历史，仅保留关键决策；
- **精准指路** → 用 `@文件路径` 直接把目标文件递给它，省去它满目录瞎找。

### 3. 写好项目根目录的 `CLAUDE.md`
在项目根目录建一份 1 页纸以内的 `CLAUDE.md`，写清楚：**项目目标、目录结构、代码/文案风格规范、禁止触碰的文件清单、每次修改后必须跑的检查命令**。一份清晰的 `CLAUDE.md` 能省掉 80% 的重复叮嘱。

### 4. 把高频 SOP 封装成 Skill，把外部系统交给 MCP
当你发现自己每周都在重复同样的指令（例如「按品牌视觉规范生成新品评测页面」或「拉取飞书表格生成周报」），立刻把它沉淀成 [Agent Skill](/agent-skills/build) 并挂载 [MCP 工具](/mcp/setup)。

---

## 三、消费品与独立开发者高频实操表

| 业务需求 | 一句话指令示范 | 验收方式 |
| --- | --- | --- |
| **修复官网移动端错位** | 「先检查 `@src/components/Pricing.vue` 在 375px 宽度下的布局溢出，列出修复方案后再改，改完跑一次构建校验。」 | 构建通过 + 手机视图无横向滚动条 |
| **批量清洗与标准化文档** | 「扫描 `docs/` 下所有 Markdown 文件，找出无效站内链接与加粗语法错误，先输出清单让我确认再批量修复。」 | 自动脚本校验 0 死链、0 语法错误 |
| **内部电商数据分析看板** | 「基于 `sales_sample.csv` 搭一个纯本地单页 HTML 看板，按 SKU 展示毛利率、退货率与广告投产比，支持筛选。」 | 双击 HTML 即可交互筛选，不上传外部服务器 |

---

## 四、避坑与安全清单

1. **新手务必保留确认模式，切忌宿主机裸开 YOLO Mode**：执行终端命令与删除文件前必须弹窗确认；需要长时无人值守跑任务时务必放进 Docker 容器或云端沙箱隔离运行（详见 [MCP 安全须知](/mcp/security)）。
2. **严格目录边界与 Git 保护**：仅在目标项目仓库里启动 `claude`，大改前先 `git commit` 留好退路。
3. **不要把 `CLAUDE.md` 写成万字长篇**：超过 200 行的说明书反而挤占有效上下文，只写高频规则与硬红线，长规范拆到按需加载的 Skill 里。

---

## 下一步去哪

- 横向选型（Claude Code vs Codex vs Google Antigravity vs Orca）：[执行型 Agent 总览](/tools/coding-agents)
- 深入学习如何给 Claude Code 写规范技能包：[Agent Skills 教程](/agent-skills/index)
- 给 Agent 加上生产级工程护栏：[Agent Harness 系列](/agent-harness/index)

---

> **参考致谢**：本文基于 [Claude Code 官方文档](https://code.claude.com/docs/en/overview)、[Anthropic 工程最佳实践](https://www.anthropic.com/product/claude-code) 与 [claude-code-guide 中文指南](https://github.com/claude-code-chinese/claude-code-guide) 精修整理，配图为本站原创示意图。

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
<a class="jd-backlink-chip" href="/tools/workbuddy-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">腾讯 WorkBuddy 完全上手指南：国内直连的办公数字同事</span></a>
<a class="jd-backlink-chip" href="/tools/codex-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Codex 完全上手指南：让 AI 替你写代码与跑任务</span></a>
<a class="jd-backlink-chip" href="/agent-skills/build"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">手把手搭建 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/mcp/setup"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 快速上手：10 分钟接通第一个外部系统</span></a>
<a class="jd-backlink-chip" href="/mcp/security"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 安全须知：防提示词注入、沙箱隔离与人工审批红线</span></a>
<a class="jd-backlink-chip" href="/tools/coding-agents"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">执行型 Agent 与多 Agent 编排指南（2026 年 12 月）</span></a>
<a class="jd-backlink-chip" href="/agent-skills/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Skills 实战教程</span></a>
<a class="jd-backlink-chip" href="/agent-harness/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Harness 实战系列：生产级智能体工程护栏</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">3</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/tools/codex-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Codex 完全上手指南：让 AI 替你写代码与跑任务</span></a>
<a class="jd-backlink-chip" href="/tools/coding-agents"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">执行型 Agent 与多 Agent 编排指南（2026 年 12 月）</span></a>
<a class="jd-backlink-chip" href="/tools/workbuddy-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">腾讯 WorkBuddy 完全上手指南：国内直连的办公数字同事</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
