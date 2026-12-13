# MCP 快速上手：10 分钟接通第一个外部系统

> **板块 01 · AI 研究 · 协议与安全** · 最后更新：2026 年 12 月 · **一句话核心价值**：无需自己写服务端代码，只要改一份 JSON 配置或在可视化后台填一个地址，10 分钟就能让 **Claude Desktop / Claude Code / Codex / Cursor / Dify / 阿里云百炼** 直接读写本地文件、抓取网页或查询数据库。

## 适用场景与前置条件

- **三个核心角色**：**MCP Host**（你用的 AI 软件，如 Claude/Cursor/Dify）通过内置 **MCP Client**（USB 插口）去连接 **MCP Server**（提供具体能力的 U 盘/打印机，如文件系统、数据库、飞书）。
- **前置条件**：本地接入模式需先安装 **Node.js（LTS 版）**；云端团队模式直接用 Dify 或阿里云百炼网页后台即可。

---

## 一、四类主流宿主配置速查

### 1. Claude Desktop / Claude Code / Codex（本地配置）
在 Claude Desktop 中进入「设置 → 开发者 → 编辑配置」（Mac 位于 `~/Library/Application Support/Claude/claude_desktop_config.json`，Windows 位于 `%APPDATA%\Claude\claude_desktop_config.json`），填入以下配置后**彻底退出并重启应用**：

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/你的用户名/workspace-demo"
      ]
    },
    "fetch": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-fetch"]
    },
    "memory": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-memory"]
    }
  }
}
```

- **验证方式**：重启后输入框出现工具/锤子图标，发一句「列出 `workspace-demo` 里有哪些文件」即可看到工具调用授权弹窗。
- **官方高频三件套**：`filesystem`（读写授权目录）、`fetch`（抓取竞品网页）、`memory`（跨对话长期记忆）。

### 2. Cursor（开发者全局或项目级配置）
在全局 `~/.cursor/mcp.json` 或当前仓库 `.cursor/mcp.json` 中使用完全一致的 `mcpServers` JSON 结构；涉及鉴权（如 GitHub）通过 `env` 传入环境变量，再用 `Cmd/Ctrl + Shift + P` 搜索 `MCP` 检查连接状态。

### 3. Dify（国内企业私有化首选 · 双向支持）
Dify 原生支持 **双向 MCP**：
- **作为消费者（用 MCP）**：后台「工具 → 添加工具 → MCP」填入远程 MCP 地址，自动发现并挂载给 Agent；
- **作为提供者（当 MCP）**：把你在 Dify 搭好的客服/选品工作流一键暴露成标准 MCP Server，供 Claude Code、Codex 或 WorkBuddy 调用。

### 4. 阿里云百炼（国内零运维 5 分钟上线）
登录 [阿里云百炼](https://bailian.console.aliyun.com/)，直接在 MCP 市场勾选现成服务并一键绑定到智能体，平台自带沙箱与免运维托管，适合不想折腾本地环境的业务团队。

---

## 二、传输模式选型：stdio vs Streamable HTTP

| 维度 | `stdio`（本地进程） | `Streamable HTTP`（远程服务） |
| --- | --- | --- |
| **运行位置** | 随本机 AI 客户端启停 | 独立部署在公司服务器或云端 |
| **响应速度** | 极快，零网络延迟 | 取决于内网/公网延迟 |
| **安全与鉴权** | 数据不出本机，默认较安全 | 必须配置 OAuth 2.1 / API Key 鉴权 |
| **最适合** | 个人处理本地文档与代码 | 消费品团队共享订单/库存/飞书数据源 |

---

## 三、排错与避坑清单

| 常见故障 | 排查动作 |
| --- | --- |
| **配置后看不到工具图标** | 1. 终端跑 `node -v` 确认已装 Node.js；2. 校验 JSON 无多余逗号；3. **彻底退出进程**后重启，不要只点最小化 |
| **Windows 路径报错** | 路径必须用双反斜杠，例如 `C:\\Users\\Name\\workspace-demo` |
| **权限越界隐患** | **严禁**把 `/` 或 `C:\\` 整盘目录传给 `filesystem`，只开放当前专用工作文件夹 |

---

## 下一步去哪

- 挑现成能用的消费品与办公 MCP：[MCP 生态精选](/mcp/ecosystem)
- 把公司内部 ERP 封装成 MCP：[搭建自己的 MCP 服务器](/mcp/build)
- 生产环境必读红线：[MCP 安全须知](/mcp/security)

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
<a class="jd-backlink-chip" href="/mcp/ecosystem"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 生态精选：消费品与企业现成可用清单</span></a>
<a class="jd-backlink-chip" href="/mcp/build"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">搭建自己的 MCP 服务器：30 分钟接入公司内部系统</span></a>
<a class="jd-backlink-chip" href="/mcp/security"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 安全须知：防提示词注入、沙箱隔离与人工审批红线</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">6</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-guide/first-agent"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">搭建你的第一个 Agent：1 小时跑通最小闭环</span></a>
<a class="jd-backlink-chip" href="/agent-skills/build"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">手把手搭建 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/mcp/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 实战教程：AI 世界的通用 USB-C 接口</span></a>
<a class="jd-backlink-chip" href="/mcp/ecosystem"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 生态精选：消费品与企业现成可用清单</span></a>
<a class="jd-backlink-chip" href="/roadmap"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">学习路线：板块 01 · AI 研究 4 阶段 6 步能力跃迁</span></a>
<a class="jd-backlink-chip" href="/tools/claude-code-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Claude Code 完全上手指南：最强工程型编程 Agent</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
