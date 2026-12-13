# 手把手搭建 Agent Skills

> **板块 01 · AI 研究 · 声明式赋能** · 最后更新：2026 年 12 月 · **一句话核心价值**：不用被单一平台绑架——按团队技术门槛，选择 **跨平台标准 `SKILL.md`（最推荐，支持三层按需加载）**、**扣子零代码**、**Dify 私有化** 或 **Python API** 四条路径中的一条，30 分钟即可跑通第一个能干活的业务 Skill。

## 适用场景与前置条件

| 搭建路径 | 适合谁 | 技术门槛 | 数据可控性 | 国内直连 |
| --- | --- | --- | --- | --- |
| **① 标准 `SKILL.md` 文件夹（2026 首选）** | 使用 Claude Code / Codex / Antigravity / WorkBuddy 的个人与团队 | 零代码（纯 Markdown） | 100% 本地与 Git 管控 | 视所选 Agent |
| **② 扣子（Coze 2.0）** | 不会写代码的老板与运营，想快速验证想法 | 零代码（对话生成） | 字节云端托管 | ✅ 原生直连 |
| **③ Dify 自定义工具** | 需要对接内部 ERP/订单 API 且要求数据私有化的企业 | 低代码（OpenAPI YAML） | 支持完全私有化部署 | ✅ 可自部署 |
| **④ 模型原生 API / LangChain** | 有专职研发的团队，追求极致定制与低延迟 | 需写 Python/TS 代码 | 自主可控 | 视所选模型 |

---

## 方案一：跨平台标准 `SKILL.md`（零锁定、最推荐）

2026 年底，主流执行型 Agent（Claude Code、Codex、Google Antigravity、WorkBuddy）均支持基于目录的 `SKILL.md` 规范。把消费品团队的文案 SOP、选品打分表、审核规则写进文件夹，全员共用且随时可随 Git 迭代：

```text
skills/brand-xhs-copywriter/
├── SKILL.md            # L1 头部元数据（名称+触发描述）+ L2 核心步骤与禁词红线
├── references/         # L3 按需加载参考资料（不触发不占 Token）
│   ├── brand-voice.md  # 品牌调性范文（3 篇正例 + 2 篇反例）
│   └── banned-words.md # 广告法与平台极限词禁区表
└── scripts/            # L3 确定性代码校验（零幻觉，比口头提醒稳 10 倍）
    └── check_len.py    # 自动校验字数与违禁词脚本
```

**为什么最值钱**：不绑定任何封闭 SaaS；今天在 Claude Code 用，明天切到 Codex 或 WorkBuddy 直接复用同一份文件夹。

---

## 方案二：用扣子（Coze 2.0）零代码 10 分钟搭建

扣子支持 **从 Skill 商店一键安装**、**一句话对话生成**、**上传范文复刻风格** 等方式，适合运营快速跑通 Demo：

### 实战：搭建「商品差评归因」Skill
1. 打开 [coze.cn](https://www.coze.cn) 进入 Agent → 添加 Skill → 选择「用对话创建」。
2. 直接粘贴结构化需求公式：
```text
创建一个「商品差评归因」技能：
- 触发条件：当我粘贴一批电商平台买家评价时调用
- 处理逻辑：逐条标注情感倾向（正面/中性/负面），归类差评原因（包装破损/物流慢/功效不符/尺码偏小/客服态度）
- 输出格式：好评率、Top 3 高频卖点、Top 3 品质硬伤（附原话摘录）及 3 条详情页优化建议
```
3. 粘贴 20 条自家店铺真实评论测试，针对不满意的分类口径继续对话微调，确认稳定后发布绑定。

---

## 方案三：用 Dify 接入企业内部 API（私有化首选）

如果企业数据不能上公有云，且需要 Agent 实时查自家 ERP 订单/库存，优先用开源 [Dify](https://dify.ai) 自部署，通过 **OpenAPI 规范** 3 步挂载：

1. **生成 OpenAPI 描述**：把内部接口的 URL、请求参数与返回字段发给大模型，让它转成标准 OpenAPI 3.0 YAML：
```yaml
openapi: 3.0.0
info:
  title: 订单查询 API
  version: 1.0.0
paths:
  /orders/{order_id}:
    get:
      summary: 查询订单状态
      description: 根据订单号查询当前支付与物流状态，仅支持近 30 天订单
      parameters:
        - name: order_id
          in: path
          required: true
          schema:
            type: string
          description: 订单编号，如 A12345
      responses:
        '200':
          description: 订单核心状态
          content:
            application/json:
              schema:
                type: object
                properties:
                  status:
                    type: string
                  tracking_number:
                    type: string
```
2. **在 Dify 导入**：后台进入「工具 → 自定义工具」粘贴 YAML，配置 API Key 认证并点击测试连通性。
3. **绑定 Agent**：在目标 Agent 的工具列表中勾选该工具，即可自动按意图调度。

---

## 方案四：代码级原生调用（产研团队参考）

研发团队直接对接模型原生工具调用时，核心原则是 **开启严格模式（`strict: True`）+ 精简返回体**。以 2026.12 旗舰接口为例：

### OpenAI Responses API（GPT-6.3 Astra）
```python
tools = [{
    "type": "function",
    "name": "query_order",
    "description": "查询订单状态和物流进度。用户询问快递位置或发货状态时使用。",
    "parameters": {
        "type": "object",
        "properties": {
            "order_id": {"type": "string", "description": "订单编号，如 A12345"}
        },
        "required": ["order_id"],
        "additionalProperties": False
    },
    "strict": True
}]

response = client.responses.create(
    model="gpt-6.3-astra",
    input="我的订单 A12345 到哪了？",
    tools=tools
)
```

### Anthropic Messages API（Claude Fable 5.2）
```python
tools = [{
    "name": "query_order",
    "description": "查询有效订单状态和物流进度。已取消订单请改用 query_cancelled_orders。",
    "input_schema": {
        "type": "object",
        "properties": {
            "order_id": {"type": "string", "description": "订单编号，如 A12345"}
        },
        "required": ["order_id"]
    }
}]

response = client.messages.create(
    model="claude-fable-5-2",
    max_tokens=1024,
    tools=tools,
    messages=[{"role": "user", "content": "我的订单 A12345 到哪了？"}]
)
```

---

## 上线前必查验收清单

| 检查项 | 测试动作 |
| --- | --- |
| **触发准确度** | 用 10 种大白话变体提问（如「货发了没」「快递单号发我」），验证是否都能命中同一 Skill |
| **错参防呆** | 故意不传订单号或传乱码，确认 AI 会礼貌追问而不是胡编物流 |
| **超时与限流** | 模拟接口超时，验证是否给出友好兜底回复而非直接崩溃 |
| **越权拦截** | 故意诱导 AI 跳过审批直接退款，验证高危卡点是否生效 |
| **调用成本** | 开启日志监控与单日消费上限，防止死循环刷爆账单 |

---

## 下一步去哪

- 抄现成的消费品/企业 Skill 蓝图：[Agent Skills 实战案例](/agent-skills/cases)
- 找全网高星开源模板：[热门 Skills 推荐](/agent-skills/recommended)
- 把 Skill 接入飞书、数据库与外部系统：[MCP 快速上手](/mcp/setup)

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
<a class="jd-backlink-chip" href="/agent-skills/cases"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Skills 实战案例：消费品与企业 4 套蓝图</span></a>
<a class="jd-backlink-chip" href="/agent-skills/recommended"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">热门 Skills 与开源模板推荐（2026 年 12 月）</span></a>
<a class="jd-backlink-chip" href="/mcp/setup"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 快速上手：10 分钟接通第一个外部系统</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">7</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-skills/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Skills 实战教程</span></a>
<a class="jd-backlink-chip" href="/agent-skills/design"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">如何设计好的 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/agent-skills/what"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">什么是 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/ecommerce/management"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">组织管理与智能体：把个人手感沉淀为公司数字资产</span></a>
<a class="jd-backlink-chip" href="/prompts/business"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">商业决策角色系统提示词（8 套完整高管大脑）</span></a>
<a class="jd-backlink-chip" href="/roadmap"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">学习路线：板块 01 · AI 研究 4 阶段 6 步能力跃迁</span></a>
<a class="jd-backlink-chip" href="/tools/claude-code-guide"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Claude Code 完全上手指南：最强工程型编程 Agent</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
