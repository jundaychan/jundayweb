# 手把手搭建企业 RAG 知识库

> **板块 01 · AI 研究 · 数据与检索底座** · 最后更新：2026 年 12 月 · **一句话核心价值**：别在技术架构上空转三天——按团队隐私需求从 **阿里云百炼（5 分钟验证）**、**Dify（私有化主力）**、**RAGFlow（复杂表格/扫描件专用）** 中三选一，今天就把高频 Top 20 商品与售后 FAQ 跑通上线。

## 适用场景与前置条件

- **文档准备铁律**：**文档质量决定 RAG 80% 的上限。** 优先把零散 Word、聊天截图整理成清晰的 **Markdown 或 Q&A 格式**；上传前必须删掉下架商品与过期促销条款，避免新旧政策打架。

| 格式 | 推荐度 | 实操建议 |
| --- | --- | --- |
| **Markdown / 整理后的 Q&A** | ⭐⭐⭐⭐⭐ | 标题层级明确，切片与命中率最高 |
| **文字版 Word / PDF** | ⭐⭐⭐⭐ | 适合产品手册、品牌白皮书与售后规范 |
| **含复杂表格/扫描件 PDF** | ⭐⭐⭐ | 务必使用 **RAGFlow** 解析，普通平台容易把表格切乱 |
| **Excel 动态商品/订单表** | ❌ 不推荐走 RAG | 强结构化与频繁变动的数据请直接走 [MCP 查数据库](/mcp/build) |

---

## 方案一：阿里云百炼（5 分钟最快验证）

1. 登录 [阿里云百炼](https://bailian.console.aliyun.com/) → 进入「知识库」新建（文档选非结构化，规整表格选结构化）。
2. 上传首批 20 条核心 FAQ 或产品说明书，切片模式首选 **智能切片**（有清晰 H1/H2 目录的手册选 **按标题切片**）。
3. 新建智能体应用并绑定该知识库，填入严格防幻觉系统提示词后即可预览测试。

---

## 方案二：Dify 私有化部署（消费品企业生产主力）

适合数据必须留在内网、且后续还要联动工作流与 MCP 的团队：

```bash
git clone https://github.com/langgenius/dify.git
cd dify/docker && cp .env.example .env && docker compose up -d
```

1. 访问 `http://localhost/install` 初始化，在「知识库」上传文档并采用以下 **经过验证的基线参数**：
   - 分段长度：`500 字` · 分段重叠：`50 字`（防截断语义）；
   - 检索模式：**混合检索**（向量语义 + 关键词 BM25 同时开启）；
   - Embedding 模型：中文优先 **通义 `text-embedding-v3`** 或本地开源 **BGE-M3**；
   - 召回设置：`Top K = 3`、`Score 阈值 = 0.5`。
2. 在「工作室」创建聊天助手，绑定知识库并配置强制防编造提示词：

```text
你是品牌官方客服与产品顾问。仅基于以下检索到的官方资料回答问题：
{{context}}

硬性规则：
1. 严禁脱离上述资料编造价格、成分、功效或售后承诺；
2. 若资料中未包含答案，直接回复「该问题需人工为您核实，正在转接专属客服」；
3. 回答简洁清晰，优先用分点表达，控制在 200 字以内。
```

3. 开启面板中的 **引用来源显示**，测试每条回答是否真正命中了对应文档段落。

---

## 方案三：RAGFlow（质检报告 / 多表格手册首选）

当你的资料包含大量 **营养成分表、尺码矩阵、代工合同条款或扫描件** 时，用 RAGFlow 的深度版面解析 + 内置 OCR 可防止表格错行：

```bash
git clone https://github.com/infiniflow/ragflow.git
cd ragflow/docker && docker compose up -d
```

上传文档后按类型选择对应解析模板（`手册` / `表格` / `法律` / `通用`），等待版面解析完成后绑定聊天助手即可。

---

## 上线前必跑的 3 类测试与避坑清单

### 3 类必测题（每次更新文档都要复跑）
1. **命中准确度测试**：挑 10 个明确在文档里的问题（如「敏感肌能用吗」「7 天退货运费谁出」），核对答案与原文是否一致。
2. **越界拒答测试**：故意问 5 个文档里没有的问题（如「下个月双十一打几折」），验证 AI 是否诚实拒答而非胡编。
3. **引用溯源测试**：逐条核对返回的「引用来源」段落，确认答案真由知识库支撑，而非模型靠训练记忆蒙对。

### 避坑清单
- **忌一次性把全公司 5 年杂乱网盘全倒进去**：旧版价格表与废弃政策会直接污染检索结果，**先传最新、最高频的 20 份核心文档**。
- **忌缺少标准 Q&A 整理**：把客服聊天记录整理成「`Q:` 买家口语问法 + `A:` 标准口径」结构，命中率往往比直接扔 50 页长手册高出 30% 以上。

---

## 下一步去哪

- 知识库回答不准或 API 账单偏高怎么调优：[RAG 优化和排错](/rag/optimize)
- 把知识库组装进完整的客服/运营 Agent：[搭建第一个 Agent](/agent-guide/first-agent)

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
<a class="jd-backlink-chip" href="/mcp/build"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">搭建自己的 MCP 服务器：30 分钟接入公司内部系统</span></a>
<a class="jd-backlink-chip" href="/rag/optimize"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">RAG 优化和排错：准确率拉升与成本压降指南</span></a>
<a class="jd-backlink-chip" href="/agent-guide/first-agent"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">搭建你的第一个 Agent：1 小时跑通最小闭环</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">4</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-guide/first-agent"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">搭建你的第一个 Agent：1 小时跑通最小闭环</span></a>
<a class="jd-backlink-chip" href="/rag/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">RAG 知识库：让 AI 基于你的真实业务数据回答</span></a>
<a class="jd-backlink-chip" href="/rag/optimize"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">RAG 优化和排错：准确率拉升与成本压降指南</span></a>
<a class="jd-backlink-chip" href="/roadmap"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">学习路线：板块 01 · AI 研究 4 阶段 6 步能力跃迁</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
