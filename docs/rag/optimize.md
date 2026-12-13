# RAG 优化和排错：准确率拉升与成本压降指南

> **板块 01 · AI 研究 · 数据与检索底座** · 最后更新：2026 年 12 月 · **一句话核心价值**：知识库搭好后回答依然答非所问？95% 的故障集中在 **文档冲突、切片截断、上下文腐烂（Context Rot）和提示词缺约束** 四个环节——对照下表逐项排查，并结合 **上下文裁剪压缩 + 2026.12 零输出重排路由架构**，可同时把准确率推到 85%+、把月度 API 账单压降 50%–80%。

## 适用场景与前置条件

- **适用场景**：已按 [搭建知识库](/rag/build) 跑通初版 RAG，但在真实业务测试中出现「搜不到明明写过的条款」「答案断章取义」「编造不存在的承诺」或「高并发 API 费太贵」。
- **前置评估基线**：准备 **30 道黄金测试题**（20 道库内必答题 + 10 道库外拒答题），上线及每次调优必须达标：**检索命中率 > 80%、回答准确率 > 85%、幻觉率 < 5%**。

---

## 一、7 大常见失败点速诊与修复表

| 故障现象 | 根因定位 | 立刻可落地的修复动作 |
| --- | --- | --- |
| **回答过时或前后矛盾** | 源文档未去重、旧促销/下架品未删 | 清理冲突文档，给每段补充元数据（生效日期、适用 SKU），保留唯一权威版本 |
| **答案少前提条件/断章取义** | 切片过短或切在段落中间 | 按标题（H2）或 300–500 字切片，设置 **50–100 字重叠（Overlap）**；在每段开头注入文档背景说明（Contextual Retrieval，检索失败率可降 67%） |
| **买家口语搜不到专业条款** | 选错英文为主的 Embedding 模型 | 中文业务首选 **通义 `text-embedding-v3`**、**智谱 `embedding-3`** 或本地开源 **BGE-M3**，并补充同义词（如「退钱 = 退款」） |
| **漏掉精确 SKU 编号或成分名** | 只开了纯向量语义检索 | 开启 **混合检索（向量语义 + 关键词 BM25）+ 重排序（Reranking）**，Dify 与 RAGFlow 均原生支持 |
| **AI 总回复「资料不足」** | `Top K` 过小或 `Score` 阈值过高 | 简单问答设 `Top K = 2–3`，复杂售后设 `4–6`，阈值调至 `0.3–0.5` |
| **回答啰嗦且夹杂无关商品** | `Top K` 过大引入过多噪音切片 | 降低 `Top K` 并引入重排模型砍掉低相关片段 |
| **明知没搜到却自信胡编** | 系统提示词缺乏硬拒答指令 | 在提示词中明确「仅基于参考信息作答，缺失时统一转人工」，严禁发挥 |

### 生产级防幻觉提示词模板
```text
你是 XX 品牌官方客服顾问。
## 规则
1. 仅根据「参考信息」回答，绝对禁止编造未提及的参数、价格与功效承诺；
2. 若参考信息不足以回答，统一回复「这个问题我需要帮您人工核实」；
3. 控制在 200 字以内，多步骤操作使用数字编号。

## 参考信息
{{context}}

## 客户问题
{{query}}
```

---

## 二、2026.12 真实账单参考与省钱三板斧

| 业务规模 | 文档量 / 日查询量 | 2026.12 推荐模型组合 | 月度 API 估算 |
| --- | --- | --- | --- |
| **小型品牌 FAQ** | 50 页 / 100 次/天 | **DeepSeek-V4.1-Flash** 或 通义千问 | ¥0–20 |
| **中型电商客服** | 500 页 / 1,000 次/天 | **豆包 2.1 Turbo** 或 **Gemini 4 Hydrogen** | ¥150–400 |
| **大型高并发中台** | 5,000 页 / 10,000 次/天 | **Gemini Decision 1（重排/过滤）** + **DeepSeek-V4 Pro / Gemini 4 Neon** | ¥1,200–3,500 |

### 成本直降 50%–80% 且根治「Context Rot（上下文腐烂）」的三板斧
1. **零输出成本重排与上下文裁剪（Context Pruning）**：很多团队为了「怕漏掉答案」把 `Top K` 盲目拉到 15–20，结果塞进满屏噪音引发 **上下文腐烂**（模型在海量片段里抓不住重点）。正确做法是初召回 15 条后，用 **Gemini Decision 1**（输入 $0.10/M、**输出 $0**）并发重排并**强力裁剪到 Top 3 高信号切片**，既省 Input Token 又显著压低幻觉率。
2. **上下文压缩（Compaction）+ Prompt Cache**：多轮客服追问超 6 轮时自动把历史对话压缩为 100 字结构化摘要（保留商品型号、已确认问题与诉求）；固定品牌规则走缓存读取享受 80%–95% 折扣。
3. **复杂多文档切换为 Agentic Search**：当用户提问涉及跨 5 份合同条款对比或带复杂计算条件时，不要硬靠单次向量 RAG 灌注，改为路由到具备目录检索与按需翻页能力的 **Agentic Search** 流程处理。

---

## 三、持续优化飞轮（对接 EDD 评测驱动开发）

```text
收集每日真实漏答/转人工轨迹（Trace） → 归因定位（没搜到 / 噪音太大 / 理解错）→ 补齐文档、裁剪切片或沉淀 Agentic Memory → 复跑 30 题黄金评测集
```

> **核心原则**：RAG 效果 **80% 靠干净文档、15% 靠混合检索与裁剪重排、5% 靠生成模型**。永远先修文档与上下文信噪比，再折腾高深算法。

---

## 下一步去哪

- 用自动化流程把知识库串联进业务群与工单：[工作流自动化](/workflow/index)
- 系统学习如何用评测驱动开发（EDD）给完整 Agent 做测试与上线监控：[Agent 测试和评估](/agent-guide/testing)

> **延伸权威信源**：Anthropic Engineering *Contextual Retrieval & Context Engineering*；Andrew Ng / DeepLearning.AI *The Batch: Context Pruning, Compaction & Agentic Search*。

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
<a class="jd-backlink-chip" href="/rag/build"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">手把手搭建企业 RAG 知识库</span></a>
<a class="jd-backlink-chip" href="/workflow/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">工作流自动化：把重复业务交给确定性流水线</span></a>
<a class="jd-backlink-chip" href="/agent-guide/testing"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent 测试与评测驱动开发（EDD）：上线前的硬门槛</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">2</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/rag/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">RAG 知识库：让 AI 基于你的真实业务数据回答</span></a>
<a class="jd-backlink-chip" href="/rag/build"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">手把手搭建企业 RAG 知识库</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
