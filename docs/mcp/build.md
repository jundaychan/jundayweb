# 搭建自己的 MCP 服务器：30 分钟接入公司内部系统

> **板块 01 · AI 研究 · 协议与安全** · 最后更新：2026 年 12 月 · **一句话核心价值**：市面上现成的 MCP 连不上你自家的 ERP、订单库或选品中台？用 **Python FastMCP（30 行代码）**、**TypeScript SDK** 或 **Dify 零代码暴露**，30 分钟即可把公司私有业务接口变成所有 AI 都能安全调用的标准工具。

## 适用场景与前置条件

- **何时必须自建**：仅当需要访问 **公司私有数据库、内部 ERP/CRM、专属审批流或私密业务 API** 时自建；通用能力（读文件、搜网页、查公有云）直接用 [MCP 生态](/mcp/ecosystem) 现成组件。
- **核心能力定位**：MCP 支持 **Tools（可执行动作）**、**Resources（只读资料）** 与 **Prompts（模板）** 三类能力，90% 的商业落地只需聚焦 **Tools**。

---

## 方案一：Python FastMCP（最快，30 分钟跑通）

前置：Python 3.10+，安装官方 SDK `pip install mcp`。FastMCP 会自动把函数的类型注解转成参数 Schema，把 docstring 转成 AI 的工具说明书。

```python
from enum import Enum
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("消费品订单查询服务")

class OrderStatus(str, Enum):
    pending = "待付款"
    shipped = "已发货"
    delivered = "已签收"

ORDERS = {
    "A12345": {"status": "已发货", "tracking": "SF789", "eta": "明天送达"},
    "A12346": {"status": "已签收", "tracking": "YT456", "eta": "已完成"},
}

@mcp.tool()
def query_order(order_id: str) -> str:
    """查询单笔订单的支付与物流进度。
    当用户询问发货状态或快递单号时使用；不用于处理退款。
    参数 order_id 为订单编号（格式如 A12345）。
    """
    order = ORDERS.get(order_id)
    if not order:
        return f"未找到订单 {order_id}，请核对单号格式（如 A12345）或确认是否为 30 天内订单。"
    return f"订单 {order_id}：{order['status']}，快递 {order['tracking']}，{order['eta']}"

@mcp.tool()
def filter_orders(status: OrderStatus) -> str:
    """按订单状态筛选清单，使用枚举防止状态词拼写错误。"""
    matched = [f"{oid}: {info['tracking']}" for oid, info in ORDERS.items() if info["status"] == status.value]
    return "\n".join(matched) if matched else f"当前没有「{status.value}」状态的订单。"
```

### 本地可视化调试（必做）
使用官方 **MCP Inspector**（类似 API 的 Postman）在浏览器中单步测试每个工具的入参与返回：
```bash
npx @modelcontextprotocol/inspector python your_server.py
```

---

## 方案二：TypeScript SDK（前端 / Node.js 团队）

前置：Node.js 18+，执行 `npm init -y && npm install @modelcontextprotocol/sdk zod`。

```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({ name: "商品库存查询", version: "1.0.0" });

server.tool(
  "query_product",
  "按商品编号查询当前零售价、实时库存与核心规格。",
  { product_id: z.string().describe("商品 SKU 编号") },
  async ({ product_id }) => ({
    content: [{ type: "text", text: `SKU ${product_id}：玻尿酸精华液，¥299，在库 156 件` }],
  })
);

await server.connect(new StdioServerTransport());
```

---

## 方案三：Dify 零代码把现有 API 变成 MCP

如果公司老系统已有 REST API，不想写一行 Python/TS：
1. 在 Dify 中用 OpenAPI YAML 导入内部接口并绑定给应用；
2. 开启 Dify 的 **MCP Server 暴露开关**，复制生成的远程 MCP 地址与鉴权密钥；
3. 在 Claude Desktop、Codex、Cursor 或企业内部 Agent 中直接挂载该地址。

---

## 生产级工程规范与部署清单

### 4 条关键工具规范（详见 [Skill 设计铁律](/agent-skills/design)）
1. **枚举防呆**：状态、品类、平台等固定值一律用 Enum / Zod 枚举锁死。
2. **返回精炼**：只返回业务决策必需的 4–6 个字段，绝不把 50 个字段的整行数据库记录扔进上下文。
3. **友好报错**：捕获 `NotFound / Timeout` 并返回人话修复建议，不要把堆栈报错直接抛给模型。
4. **读写分离**：查询接口与修改/退款接口严格拆分，写接口单独挂载审批卡点。

### 生产部署与鉴权选型
| 部署方式 | 适用场景 | 必须配置的鉴权 |
| --- | --- | --- |
| **内网 Docker / K8s** | 对数据隐私要求高的品牌与中大型企业 | 内部 API Key / mTLS |
| **阿里云百炼托管** | 国内中小团队零运维快速上线 | 平台托管令牌 + 沙箱隔离 |
| **Cloudflare Workers** | 出海跨境团队低延迟全球接入 | OAuth 2.1 |

---

## 下一步去哪

- 生产上线前必过的安全底线：[MCP 安全须知](/mcp/security)
- 为自建 MCP 配上标准化评估与监控：[Agent 测试和评估](/agent-guide/testing)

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
<a class="jd-backlink-chip" href="/mcp/ecosystem"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 生态精选：消费品与企业现成可用清单</span></a>
<a class="jd-backlink-chip" href="/agent-skills/design"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">如何设计好的 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/mcp/security"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 安全须知：防提示词注入、沙箱隔离与人工审批红线</span></a>
<a class="jd-backlink-chip" href="/agent-guide/testing"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent 测试与评测驱动开发（EDD）：上线前的硬门槛</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">5</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/mcp/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 实战教程：AI 世界的通用 USB-C 接口</span></a>
<a class="jd-backlink-chip" href="/mcp/ecosystem"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 生态精选：消费品与企业现成可用清单</span></a>
<a class="jd-backlink-chip" href="/mcp/setup"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 快速上手：10 分钟接通第一个外部系统</span></a>
<a class="jd-backlink-chip" href="/rag/build"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">手把手搭建企业 RAG 知识库</span></a>
<a class="jd-backlink-chip" href="/roadmap"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">学习路线：板块 01 · AI 研究 4 阶段 6 步能力跃迁</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
