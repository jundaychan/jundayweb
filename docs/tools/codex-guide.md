# Codex 完全上手指南：让 AI 替你写代码与跑任务

> **板块 01 · AI 研究 · 工具与实测** · 最后更新：2026 年 12 月 · **一句话核心价值**：由 **GPT-6.3 Astra**（支持最长 24 小时 Persistent 自主长链路推理）驱动的 OpenAI Codex，是一个住在电脑里的执行型程序员——不用会写代码，用中文讲清需求和验收标准，它自己写文件、跑测试、修 Bug 直到交付。

<img src="/images/guides/logo-openai.svg" alt="OpenAI" style="height:34px;margin:6px 0" /><br><sub>Codex 由 OpenAI 出品（上方为其官方标识，仅用于指代该产品）</sub>

## 适用场景与前置条件

- **适用人群**：不懂代码但想快速做内部小工具、活动落地页、数据清洗脚本和定时报表的消费品创始人与运营；也适合需要把复杂模块整包外包给 AI 自主跑完的开发者。
- **核心门槛与成本速览**：

| 你关心的问题 | 结论 |
| --- | --- |
| **需要会编程吗？** | 不需要，全程中文对话指挥，但需要你能清晰描述需求与验收标准 |
| **需要花多少钱？** | 官方 ChatGPT Plus **$20/月起**（需海外卡与合规网络）；国内中转按用量付费，轻度使用通常在几十至一两百元/月量级 |
| **数据安全吗？** | 它能读写授权目录文件，**务必单独建专用项目文件夹**，勿把账本、客户名单放进去 |
| **改坏了怎么办？** | 默认关键动作前会征求同意；配合界面历史版本或 Git 存档可一键回退 |
| **上手需要多久？** | 跟着本文操作，**30 分钟** 即可跑出第一个可用小工具 |

::: details 术语大白话速查表（新手展开）
| 术语 | 大白话含义 |
| --- | --- |
| **AI Agent（智能体）** | 不只聊天给建议，能自己动手改文件、跑命令的执行型 AI |
| **API Key（密钥）** | 调用服务的凭证，相当于带扣费权限的钥匙，绝不可外泄 |
| **中转服务** | 解决海外直连与支付门槛的代理接入渠道，通常支持人民币按量充值 |
| **线程（Thread）** | 一个独立任务聊天窗口，遵循「一个窗口只做一件事」 |
| **Plan 模式** | 先让 AI 列施工方案，你确认点头后再允许它动手改文件 |
| **Skill（技能）** | 把一套固定 SOP 打包，下次一句话直接复用 |
| **Git / 存档** | 类似游戏存档，改坏了随时读档回退 |
:::

---

## 一、获取方式与安装三步

![获取 Codex 的三种方式](/images/guides/codex-access.svg)

| 接入方式 | 费用与支付 | 适合人群 |
| --- | --- | --- |
| **① 官方订阅** | $20/月起（Plus）或更高档位，需海外信用卡与合规网络 | 有跨境网络与外币卡的团队 |
| **② 国内中转渠道** | 通常支持微信/支付宝按量充值，无需翻墙 | 想省心试水、无海外支付手段的老板 |
| **③ 渠道切换工具（如 cc-switch）** | 辅助在多渠道间切换配置 | 进阶多模型用户，新手先忽略 |

::: warning 接入渠道避坑提醒
选择国内中转时，优先考察口碑稳定、能开发票、有在线客服的服务商，切忌贪便宜使用来路不明的小站；**严禁向任何中转渠道传入核心财务账本、客户隐私或商业机密**。渠道更迭极快，本文不绑定单一服务商；拿不准可参考 [关于 Junday](/about) 交流把关。
:::

### 三步启动
1. **下载客户端**：安装 macOS 或 Windows 版 Codex 桌面客户端，一路默认下一步即可。
2. **登录或配置渠道**：官方账号直接登录；中转渠道按服务商文档填入接入地址与 API Key。
3. **授权空测试文件夹**：首次使用先新建一个 `codex-demo` 空文件夹授权给它，跑通后再接触真实项目。

---

## 二、用好 Codex 的三条核心工作法

![Codex 的两层结构：项目与线程](/images/guides/codex-threads.svg)

### 1. 一个项目文件夹，多个短线程（绝不串台）
- **项目文件夹** 对应一个具体产品（如「品牌新品落地页」或「达人佣金对账工具」）。
- **线程（Thread）** 专管其中一件小事（如「把顶部导航改成移动端折叠」）。
- **黄金法则**：**一个聊天窗口只干一件事，验收完立刻开新线程**。把 10 个需求全堆在一条长对话里，AI 会逐步记混上下文、开始改坏旧功能。

### 2. 先 Plan 列计划，点头再动手
```text
讲清需求与验收标准 → 开启 Plan 模式让它列清单 → 你审核方向 → 点头执行 → 验收存档
```
在计划阶段推翻方向几乎零成本；等它改完 20 个文件再返工，既费钱又容易埋雷。

### 3. 善用定时任务与 Skill 复用

![Codex 定时任务：按点自动干活](/images/guides/codex-schedule.svg)

![Skills：把常用做法打包，一句话复用](/images/guides/codex-skills.svg)

- **定时任务**：适合每天早上自动拉取竞品价盘、汇总前一日广告投放数据表并生成异常提醒。
- **Skill（技能）**：把团队固定的命名规则、品牌配色与导出格式打包成一个 Skill，以后每次做新品页面只需一句话调用。

---

## 三、消费品团队 4 个立竿见影的实战场景

| 场景 | 正确提需求示范（具体可验收） |
| --- | --- |
| **品牌活动落地页** | 「在当前文件夹做一个白底暖灰配色的单页活动页：顶部放 Logo，中间放 3 个核心卖点卡片，底部留企微二维码，兼容手机 375px 宽度。」 |
| **多表对账与清洗脚本** | 「写一个 Python 脚本，读取 `raw/` 下所有抖音与淘宝导出的 CSV 订单表，按 SKU 汇总实付金额与退款率，输出为 `summary.xlsx`。」 |
| **选品评论批量预处理** | 「写个脚本把 `reviews.xlsx` 里少于 10 个字的默认好评过滤掉，把带图差评按时间倒序导出为 Markdown 方便我喂给大模型分析。」 |
| **日常素材批量规范化** | 「把 `assets/` 里的 PNG 商品图统一无损压缩到 500KB 以内，并按 `sku_序号.webp` 重命名输出到 `dist/`。」 |

---

## 四、避坑与安全清单

1. **需求必须具体、分步推进**：不要只说「做个高级的页面」，要给出配色、结构、样例数据与验收标准，每次只推进一个小模块。
2. **严格目录与沙箱隔离，拒绝无防护 YOLO Mode**：绝不把包含客户手机号、发票、合同原件的目录暴露给 Codex；需要无人值守长程运行优先使用云端隔离沙箱或容器环境。
3. **小额充值试水 + 每次改动先存档**：按量付费渠道先小额充值验证消耗速度；每次大改前先保留版本快照。

---

## 下一步去哪

| 你的当前诉求 | 推荐阅读 |
| --- | --- |
| 追求最强代码工程与团队多 Agent 协作 | [Claude Code 完全上手指南](/tools/claude-code-guide) |
| 不写代码、国内直连处理本地 Word/Excel/PPT | [腾讯 WorkBuddy 完全上手指南](/tools/workbuddy-guide) |
| 横向对比 Codex、Claude Code、Google Antigravity 与 Orca | [执行型 Agent 总览](/tools/coding-agents) |

---

> **参考致谢**：本文基础流程参考 [gpt-codex 中文教程（MaynorAI）](https://github.com/xianyu110/gpt-codex) 整理并结合 2026 年 12 月最新生态本土化重构，示意图为本站原创。产品价格与入口变化较快，请以官方最新说明为准。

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
<a class="jd-backlink-chip" href="/tools/claude-code-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Claude Code 完全上手指南：最强工程型编程 Agent</span></a>
<a class="jd-backlink-chip" href="/tools/workbuddy-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">腾讯 WorkBuddy 完全上手指南：国内直连的办公数字同事</span></a>
<a class="jd-backlink-chip" href="/tools/coding-agents"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">执行型 Agent 与多 Agent 编排指南（2026 年 12 月）</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">3</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/tools/claude-code-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Claude Code 完全上手指南：最强工程型编程 Agent</span></a>
<a class="jd-backlink-chip" href="/tools/coding-agents"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">执行型 Agent 与多 Agent 编排指南（2026 年 12 月）</span></a>
<a class="jd-backlink-chip" href="/tools/workbuddy-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">腾讯 WorkBuddy 完全上手指南：国内直连的办公数字同事</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
