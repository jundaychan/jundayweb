# 大模型篇：选对组合、降级省钱与上下文工程

> **板块 01 · AI 研究 · 企业落地** · 最后更新：2026 年 12 月 · **一句话核心价值**：2026 年底根本不存在「唯一最强模型」——**80% 以上的成熟企业都在同时混用 3 个以上模型**，坚持 **「原型用顶配探天花板，生产靠 Evals 降级省 10 倍成本」**；更关键的是，当你觉得 AI 答得不好时，**90% 的根因不在模型不够聪明，而在于你喂给它的「上下文」太脏或太缺**。

## 适用场景与前置条件

- **适用对象**：纠结该买哪家订阅、如何搭配企业 API、以及为什么同样用旗舰模型别人产出比自己好 5 倍的创始人与运营负责人。

---

## 一、2026.12 企业级多模型分层路由策略

**第一铁律**：按任务难度把请求拆成 4 档，用低成本模型干 80% 体力活，把预算留给 20% 关键决策——综合账单比全员硬上旗舰直降 **60%–85%**。

| 难度层级 | 典型业务任务 | 2026.12 主力模型选型 | 成本定位 |
| --- | --- | --- | --- |
| **L0 高频路由与质检** | 客服意图分流、差评打标、广告法审核、RAG 切片重排 | **Gemini Decision 1**（输出 $0）/ **DeepSeek-V4.1-Flash** | 近乎免费（$0.10/M 输入或 ¥1/M） |
| **L1 批量标准化生成** | 千级 SKU 标题改写、常规客服应答、会议摘要 | **DeepSeek-V4.1-Flash** / **豆包 2.1 Turbo** / **Gemini 4 Hydrogen** | 极低（低谷 ¥1–3/M，支持 Batch 半价） |
| **L2 主力内容与业务分析** | 小红书种草脚本、百页财报合同核对、代码开发与表格分析 | **豆包 2.1 Pro** / **Kimi K3.1** / **DeepSeek-V4 Pro** / **Qwen4-Max** / **Gemini 4 Neon** | 中等高性价比 |
| **L3 旗舰深度推理与主稿** | 24h 长链路市场研究、复杂系统重构、高客单品牌专栏 | **Claude Fable 5.2** / **GPT-6.3 Astra** / **Gemini 4 Carbon** | 较高，配合 Prompt Cache 降输入费 90% |

### 按月度预算直接抄作业
- **¥0 起步（国内直连）**：豆包 2.1（营销脚本）+ Kimi K3（长文档合同）+ DeepSeek-V4（数据与逻辑）+ 通义千问 Qwen4-Max（公文表格）。
- **¥150–300/月（核心操盘手）**：国产免费底座 + 按需叠加 1–2 个海外旗舰个人版（Claude Pro $20 / ChatGPT Plus $20 / Google AI Pro $19.99）。
- **企业级部署（Model Degradation 降本闭环）**：原型验证阶段 **先用顶配推理模型摸清业务天花板**（避免因弱模型表现差而误判场景不可行），跑通后将高分样例沉淀为 [EDD 回归评测集](/agent-guide/testing)，再用评测集逐步降级到性价比高 10 倍的轻量模型（DeepSeek-V4.1-Flash / 豆包 2.1 Turbo / Decision 1）跑生产，并通过 [Agent Skills](/agent-skills/index) + [MCP](/mcp/index) 解耦防锁定。

---

## 二、比提示词更值钱的能力：上下文工程

Anthropic 将企业用好大模型的核心分水岭定义为 **上下文工程（Context Engineering）**——提示词工程只管「单次怎么发问」，上下文工程管的是 **「给 AI 配齐什么样的工作台、参考样本、实时工具与干净信息」**。

### 上下文工程 4 条高杠杆心法
| 心法 | 错误做法 | 消费品团队正确做法 |
| --- | --- | --- |
| **1. 精炼高信号，防「上下文腐烂」** | 把 50 份未清理的历史文档全塞进 1M 窗口 | 剔除过期促销与下架品，只给与当前任务直接相关的最小高信号资料 |
| **2. 按需加载，拒绝一次灌满** | 每轮对话重复发送全部产品手册 | 核心品牌红线置顶缓存；具体 SKU 参数与订单通过 RAG/MCP 按需检索 |
| **3. 3 个好例子胜过 3 页规则** | 写满屏抽象要求「要温暖、有质感、不生硬」 | 直接喂 **3 篇历史高转化爆款范文 + 2 篇禁止模仿的反例**，模型秒懂调性 |
| **4. 资产化持续保鲜** | 谁聊完就留在谁的个人历史里 | 把品牌手册、人群画像与范文沉淀进共享知识库与 `SKILL.md`，随新品迭代更新 |

---

## 三、4 周无痛选型试跑法（不听广告看数据）

1. **第 1 周**：挑 2–3 个候选模型，用自家 20 条真实业务题（写卖点、审合同、回差评）盲测打分。
2. **第 2 周**：记录每款模型的 **准确率、响应速度、单次账单与国内稳定性**。
3. **第 3 周**：交给 3–5 名一线骨干连续使用一周，收集真实卡点。
4. **第 4 周**：看数据拍板——**最终采购的必须是业务骨干每天主动爱用、而非靠行政命令逼着用的模型**。

---

## 下一步去哪

- 用真实企业数据算清 AI 到底能省多少钱：[提效篇](/ai-landing/productivity)
- 查看完整 2026.12 价格明细矩阵：[模型全景对比与 4 类角色方案](/models/comparison)

> **延伸权威信源**：OpenAI *A Practical Guide to Building Agents (Model Degradation)*；Anthropic Engineering *Effective Context Engineering*；Andrew Ng / DeepLearning.AI *The Batch*。

<!-- BACKLINKS:START -->
<section class="jd-backlinks" aria-label="概念双向链接网">
<div class="jd-backlinks-head">
<span class="jd-backlinks-kicker">CONCEPT GRAPH · 双向链接网</span>
<h3 class="jd-backlinks-title">概念延伸与反向引用</h3>
</div>
<div class="jd-backlinks-grid">
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">本文提到的核心概念 <span class="jd-backlinks-count">5</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/agent-guide/testing"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent 测试与评测驱动开发（EDD）：上线前的硬门槛</span></a>
<a class="jd-backlink-chip" href="/agent-skills/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent Skills 实战教程</span></a>
<a class="jd-backlink-chip" href="/mcp/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">MCP 实战教程：AI 世界的通用 USB-C 接口</span></a>
<a class="jd-backlink-chip" href="/ai-landing/productivity"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">提效篇：真实数据与企业 AI 投资回报自算表</span></a>
<a class="jd-backlink-chip" href="/models/comparison"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">2026 年 12 月模型对比与选型方案：全景价目表与 4 类角色抄作业</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">2</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/ai-landing/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">企业落地 AI 实战：从工具采购到真实 ROI</span></a>
<a class="jd-backlink-chip" href="/ai-landing/agents"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">Agent 篇：企业如何用好 AI 智能体</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
