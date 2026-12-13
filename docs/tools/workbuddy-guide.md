# 腾讯 WorkBuddy 完全上手指南：国内直连的办公数字同事

> **板块 01 · AI 研究 · 工具与实测** · 最后更新：2026 年 12 月 · **一句话核心价值**：腾讯云出品的桌面级执行型 AI——**国内直接装、不用翻墙、不用敲一行命令**，用大白话即可指挥它批量读取电脑文件夹、汇总报表、生成 PPT/Word/Excel，并支持用手机企业微信/飞书远程给办公室电脑派活。

## 适用场景与前置条件

- **适用人群**：完全不想碰命令行与编程、希望立刻把重复办公文档（对账表、招商 PPT、合同条款提取、会议纪要）交给 AI 干完的消费品创始人、品牌运营、采购与行政团队。
- **前置条件**：
  - 一台联网的 Windows 或 macOS 办公电脑（需手机远程派活时，该电脑必须保持开机且 WorkBuddy 处于运行状态）；
  - 接入企业微信/钉钉/飞书远程遥控时，需具备对应平台的 **应用管理员权限**；
  - 免费额度与计费规则以腾讯云官网最新说明为准，安装务必认准 **腾讯云官网**。

::: details 术语大白话速查表（点开）
| 术语 | 大白话含义 |
| --- | --- |
| **授权访问文件夹** | 你明确指定允许 WorkBuddy 读取和修改的本地文件夹范围 |
| **应用接入（集成）** | 把 WorkBuddy 绑定到你的企业微信、飞书或钉钉，实现发消息即派活 |
| **CorpID / AgentId / Secret** | 企业微信后台发给你的三把「连接凭证」，一一对应填进 WorkBuddy 即可 |
| **二次验证** | 登录时增加手机扫码/短信验证，防止账号被盗用远程操作办公电脑 |
:::

---

## 一、核心能力与三步安装

![WorkBuddy：从一句话到办公成果](/images/guides/workbuddy-flow.svg)

与只会给建议的聊天工具不同，WorkBuddy 直接打通 **听懂指令 → 读本地文件 → 拆步执行 → 产出可编辑文件** 的闭环：
1. **官网下载**：进入腾讯云官方网站搜索 WorkBuddy，按系统下载 Windows 或 macOS 安装包（勿从第三方下载站获取）。
2. **默认安装**：双击安装包一路下一步，无需配置任何开发环境。
3. **授权专用测试文件夹**：首次启动时仅授权一个新建的 `workbuddy-test` 文件夹，放几份非敏感样本跑通后再接入正式业务目录。

---

## 二、消费品团队 4 类高频办公实战表

![读一个文件夹，批量出成果](/images/guides/workbuddy-batch.svg)

| 高频痛点 | 一句话指令示范 | 交付结果 |
| --- | --- | --- |
| **月度多渠道销售汇总** | 「读取『2026-12 渠道日报』文件夹里所有 Excel，按抖音、天猫、小红书三渠道汇总成交额与退货率，生成一张带透视图的汇总表。」 | 自动合并几十份零散表格，输出可编辑 Excel |
| **新品招商 / 汇报 PPT** | 「根据文件夹里的产品卖点文档和定价表，生成一份 10 页经销商招商 PPT，每页保留核心数据与卖点摘要。」 | 直接生成结构完整、可二次美化的 PPT 文件 |
| **供应商合同条款排查** | 「批量读取『代工合同』文件夹下的 8 份 Word 合同，把交期违约金、起订量、账期和质检条款提取到一张对比表里。」 | 几分钟完成原本法务/采购半天的条款比对 |
| **出差手机远程派活** | 在企业微信发消息：「把『今日例会录音转写』整理成行动项清单，按负责人分组发到我邮箱。」 | 办公室电脑自动执行并回传结果 |

---

## 三、手机远程遥控配置（以企业微信为例）

建议先只打通 **1 个主力办公平台**（企业微信、飞书或钉钉任选其一），跑顺后再扩展：

1. **确认管理员权限**：确保你在企业微信后台拥有创建自建应用的权限。
2. **创建自建应用**：登录企业微信管理后台 → 应用管理 → 新建自建应用（如命名「AI 办公搭子」）。
3. **抄录三项连接凭证**：在「我的企业 → 企业信息」找到 **企业 ID（CorpID）**；在刚建的应用详情页找到 **AgentId** 与 **Secret**。
4. **填回 WorkBuddy**：打开 WorkBuddy 接入设置，将三项凭证一一对应粘贴保存。
5. **发消息测试**：在企业微信给该应用发一句「列出测试文件夹里的文件名」，确认电脑端响应成功。

> 各平台后台按钮位置可能随版本微调，完整界面截图可对照 [腾讯云官方图文指南](https://cloud.tencent.com/developer/article/2638410) 操作。

---

## 四、数据安全与避坑清单

::: warning 涉及客户与账本的 5 条红线
1. **先用样本试跑**：跑通指令效果前，绝不直接指向真实业务原件文件夹。
2. **最小目录授权**：绝不把整块磁盘、客户隐私库、财务明文账本开放给它。
3. **重要文件先备份**：涉及批量改写或重命名任务前，务必保留原件副本。
4. **绝密资料不上云**：AI 推理过程需经过云端模型处理，核心配方、未公开财报与绝密合同请按腾讯云隐私条款评估后再决定是否使用。
5. **强密码 + 二次验证**：绑定手机遥控的微信/企微/钉钉账号必须开启二次验证，并养成 **人工核对数字与条款** 的习惯，不可直接盲发对外文件。
:::

---

## 下一步去哪

| 你的进阶需求 | 推荐前往 |
| --- | --- |
| 想自己做小工具、活动页与自动化脚本 | [Codex 完全上手指南](/tools/codex-guide) |
| 追求最强代码工程与团队 Skill 沉淀 | [Claude Code 完全上手指南](/tools/claude-code-guide) |
| 查看全部执行型 Agent 与多 Agent 编排对比 | [执行型 Agent 总览](/tools/coding-agents) |

---

> **参考致谢**：本文基于 [腾讯云 WorkBuddy 使用指南](https://cloud.tencent.com/developer/article/2638410) 及官方公开资料精修整理，配图为本站原创示意图。产品功能与计费请以腾讯云官网最新说明为准。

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
<a class="jd-backlink-chip" href="/tools/codex-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Codex 完全上手指南：让 AI 替你写代码与跑任务</span></a>
<a class="jd-backlink-chip" href="/tools/claude-code-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Claude Code 完全上手指南：最强工程型编程 Agent</span></a>
<a class="jd-backlink-chip" href="/tools/coding-agents"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">执行型 Agent 与多 Agent 编排指南（2026 年 12 月）</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">3</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/tools/claude-code-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Claude Code 完全上手指南：最强工程型编程 Agent</span></a>
<a class="jd-backlink-chip" href="/tools/codex-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Codex 完全上手指南：让 AI 替你写代码与跑任务</span></a>
<a class="jd-backlink-chip" href="/tools/coding-agents"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">执行型 Agent 与多 Agent 编排指南（2026 年 12 月）</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
