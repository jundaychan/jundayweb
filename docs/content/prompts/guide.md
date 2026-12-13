---
title: AI 拆解提示词总控与使用说明
description: 内容科学 AI 拆解提示词的三大设计原则、喂料分级规范、8 项统一输出字段、防幻觉硬约束、失效排查表与六节点智能集群协作架构。
---

# AI 拆解提示词总控与使用说明

> 这不是「帮我分析一下这条视频为什么爆」的泛化聊天模板，而是一套严格贴合内容科学工程纪律的**结构化拆解与生成提示词体系**。先读懂规则与喂料标准，再去复制 [P0–P15 全套提示词](/content/prompts/14-elements-prompts) 或 [B1–B5 批量提示词](/content/prompts/batch-prompts)。

---

## 一、三大底层设计原则

1. **要素必须拆到不可再分**：只有落到最末端的原子级颗粒（逐字原句、句式框架、核心词汇、具体机位动作），AI 才能稳定识别、团队才能直接复用。禁止输出「本片运用了痛点」这种无法落地的空泛总结。
2. **AI 负责穷举与统计，人负责权重与决策**：单条拆解提示词**严禁输出主观评级（S/A/B/C）**，只记录位置、载体与原句等客观事实；权重与初始评级统一由批量统计环节按「频率 × 位置 × 跨品牌度 × 消耗」公式计算，最终由人拍板。
3. **专拆而非精拆**：14 条单要素提示词彼此独立。正常推进一个专项时**一次只跑一条**（对应 100+ 条素材）；[P0 总控提示词](/content/prompts/14-elements-prompts#p0-总控提示词一次跑全-14-个要素)仅用于「拆自家爆款做归因」或「团队共识语言训练」。

---

## 二、工作流全景：从单条喂料到六节点智能集群

真正能稳定跑出产出的，不是一个大而全的「单 Agent」，而是把每一步标准化判断解耦出来的**人机协作智能集群**——每一环之间都保留明确的人工确认点（Human-in-the-Loop）。

<div style="margin: 24px 0; padding: 18px 16px; border: 1px solid var(--jd-border); border-radius: 12px; background: var(--jd-surface-soft); overflow-x: auto;">
  <svg viewBox="0 0 880 310" style="width: 100%; max-width: 880px; height: auto; display: block; margin: 0 auto;" role="img" aria-label="AI内容拆解与生成六节点智能集群工作流图">
    <defs>
      <marker id="arr-pg-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--jd-ink-secondary)" />
      </marker>
      <marker id="arr-pg-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--jd-accent)" />
      </marker>
    </defs>
    <text x="16" y="24" font-size="14" font-weight="700" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">内容科学 AI 提示词六节点智能集群工作流</text>
    <text x="16" y="42" font-size="11" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">每一步有明确输入/输出格式与对应提示词编号；赤陶色标签代表「人在环」必须人工拍板的关口</text>

    <!-- 上排 1 -> 2 -> 3 -->
    <!-- Node 1 -->
    <rect x="16" y="64" width="260" height="92" rx="8" fill="var(--jd-surface)" stroke="var(--jd-accent)" stroke-width="1.5" />
    <rect x="16" y="64" width="260" height="24" rx="8" fill="var(--jd-accent)" />
    <text x="28" y="80" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">1 · 决策 Agent（人在环）</text>
    <text x="28" y="106" font-size="10" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">输入：项目阶段 + 现有要素库缺口</text>
    <text x="28" y="124" font-size="10" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">输出：不可再分专项选题 + EV 评分</text>
    <text x="28" y="144" font-size="9.5" font-weight="700" fill="var(--jd-accent)" font-family="var(--jd-font-mono)">提示词：B4（先拆自己找缺口）</text>

    <!-- Node 2 -->
    <rect x="310" y="64" width="260" height="92" rx="8" fill="var(--jd-surface)" stroke="var(--jd-amber)" stroke-width="1.5" />
    <rect x="310" y="64" width="260" height="24" rx="8" fill="var(--jd-amber)" />
    <text x="322" y="80" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">2 · 对标 Agent（跨品类人工核验）</text>
    <text x="322" y="106" font-size="10" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">输入：专项选题 + 同需求/同人群路径</text>
    <text x="322" y="124" font-size="10" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">输出：5+ 最强品牌 × Top 20 样本包</text>
    <text x="322" y="144" font-size="9.5" font-weight="700" fill="var(--jd-amber)" font-family="var(--jd-font-mono)">喂料规范：A 级转写 + 关键帧分镜</text>

    <!-- Node 3 -->
    <rect x="604" y="64" width="260" height="92" rx="8" fill="var(--jd-surface)" stroke="var(--jd-green)" stroke-width="1.5" />
    <rect x="604" y="64" width="260" height="24" rx="8" fill="var(--jd-green)" />
    <text x="616" y="80" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">3 · 拆解 Agent（高度自动化）</text>
    <text x="616" y="106" font-size="10" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">输入：100+ 条结构化素材数组</text>
    <text x="616" y="124" font-size="10" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">输出：统一命名词表 + 逐条 JSON</text>
    <text x="616" y="144" font-size="9.5" font-weight="700" fill="var(--jd-green)" font-family="var(--jd-font-mono)">提示词：P1–P14（单条） / B1（批量）</text>

    <!-- 上排箭头 -->
    <line x1="276" y1="110" x2="306" y2="110" stroke="var(--jd-ink-secondary)" stroke-width="1.6" marker-end="url(#arr-pg-1)" />
    <line x1="570" y1="110" x2="600" y2="110" stroke="var(--jd-ink-secondary)" stroke-width="1.6" marker-end="url(#arr-pg-1)" />
    <!-- 右侧拐弯向下 -->
    <line x1="734" y1="156" x2="734" y2="184" stroke="var(--jd-ink-secondary)" stroke-width="1.6" marker-end="url(#arr-pg-1)" />

    <!-- 下排 6 <- 5 <- 4 -->
    <!-- Node 4 (右侧) -->
    <rect x="604" y="188" width="260" height="92" rx="8" fill="var(--jd-surface)" stroke="var(--jd-green)" stroke-width="1.5" />
    <rect x="604" y="188" width="260" height="24" rx="8" fill="var(--jd-green)" />
    <text x="616" y="204" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">4 · 统计 Agent（规则算分非主管判）</text>
    <text x="616" y="230" font-size="10" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">输入：拆解 JSON + 消耗/点赞排名</text>
    <text x="616" y="248" font-size="10" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">输出：频率表 + 建议评级 + 组合矩阵</text>
    <text x="616" y="268" font-size="9.5" font-weight="700" fill="var(--jd-green)" font-family="var(--jd-font-mono)">提示词：B2（评级） + B3（组合）</text>

    <!-- Node 5 (中间) -->
    <rect x="310" y="188" width="260" height="92" rx="8" fill="var(--jd-surface)" stroke="var(--jd-amber)" stroke-width="1.5" />
    <rect x="310" y="188" width="260" height="24" rx="8" fill="var(--jd-amber)" />
    <text x="322" y="204" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">5 · 生成 Agent（控制变量出稿）</text>
    <text x="322" y="230" font-size="10" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">输入：S 级新要素 + 已验证接口库</text>
    <text x="322" y="248" font-size="10" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">输出：5 条测新脚本 + 1 条对照组</text>
    <text x="322" y="268" font-size="9.5" font-weight="700" fill="var(--jd-amber)" font-family="var(--jd-font-mono)">提示词：P15（ABCD 要素组合生成）</text>

    <!-- Node 6 (左侧) -->
    <rect x="16" y="188" width="260" height="92" rx="8" fill="var(--jd-surface)" stroke="var(--jd-accent)" stroke-width="1.5" />
    <rect x="16" y="188" width="260" height="24" rx="8" fill="var(--jd-accent)" />
    <text x="28" y="204" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">6 · 复盘 Agent（人在环定下一轮）</text>
    <text x="28" y="230" font-size="10" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">输入：测新数据（消耗/转化/3s完播）</text>
    <text x="28" y="248" font-size="10" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">输出：四类要素归因 + 新要素入库</text>
    <text x="28" y="268" font-size="9.5" font-weight="700" fill="var(--jd-accent)" font-family="var(--jd-font-mono)">提示词：B5（复盘诊断）→ 回流节点 1</text>

    <!-- 下排向左箭头与回流箭头 -->
    <line x1="604" y1="234" x2="574" y2="234" stroke="var(--jd-ink-secondary)" stroke-width="1.6" marker-end="url(#arr-pg-1)" />
    <line x1="310" y1="234" x2="280" y2="234" stroke="var(--jd-ink-secondary)" stroke-width="1.6" marker-end="url(#arr-pg-1)" />
    <line x1="146" y1="188" x2="146" y2="160" stroke="var(--jd-accent)" stroke-width="1.8" stroke-dasharray="4,3" marker-end="url(#arr-pg-2)" />

    <text x="440" y="302" text-anchor="middle" font-size="10.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">验收口径：AI 召回率 &gt; 人，精确率 ≈ 人的 70–80%，单位成本远低于人；但最终出街的单条成片质量底线绝不降低</text>
  </svg>
</div>

---

## 三、场景路由：什么时候调用哪一条？

| 业务场景 | 推荐提示词 | 入口链接 |
| --- | --- | --- |
| 推进单一要素专项（常态化 100+ 样本） | 对应单条 `P1–P14` + `B1` 批量专拆 | [14 要素提示词](/content/prompts/14-elements-prompts) / [批量提示词](/content/prompts/batch-prompts) |
| 拆自家爆款做归因 / 团队共识语言培训 | `P0` 总控提示词（一次跑全 14 要素） | [P0 总控提示词](/content/prompts/14-elements-prompts#p0-总控提示词一次跑全-14-个要素) |
| 汇总频率、算权重、筛 S 级要素与组合 | `B2` 频率评级 + `B3` 组合矩阵 | [批量专项提示词](/content/prompts/batch-prompts) |
| 拆近 90 天自家爆款 vs 平庸素材 | `B4` 自家素材归因专项 | [批量专项提示词](/content/prompts/batch-prompts) |
| 用已验证要素库产出 ABCD 测新脚本 | `P15` 要素组合生成提示词 | [P15 组合生成](/content/prompts/14-elements-prompts#p15-要素组合生成提示词做新素材用) |
| 测新跑完后做四分法归因与下轮动作 | `B5` 复盘诊断提示词 | [批量专项提示词](/content/prompts/batch-prompts) |

---

## 四、喂料规范：输入质量决定 90% 的输出上限

| 输入等级 | 内容构成 | 适用范围与效果 |
| --- | --- | --- |
| **A 级（推荐）** | 素材元数据 + **带时间戳逐句转写** + **带时间戳关键帧分镜** + BGM/字幕/VO 信息 | 可完整运行全部 14 个要素，视觉与跨层拆解准确率最高 |
| **B 级（受限）** | 仅提供带时间戳的口播文案转写 | 仅可跑脚本五要素 + 需求 + 人群；**无法跑视觉五要素**，且会漏掉权威/场景的视觉载体 |
| **C 级（不建议）** | 仅一段口头概括的文字描述 | 只会产出泛泛套话，禁止用于正式专项 |

### A 级标准喂料模板（直接复制填入）

```text
【素材信息】
品牌/账号：XXX
链接：XXX
发布时间：2026-06-12
消耗排名：Top 3
时长：47 秒

【逐句转写（带时间戳）】
00:00-00:03  「……」
00:03-00:07  「……」

【分镜描述（带时间戳）】
00:00-00:03  画面：中景，女性坐在黑板前，黑板写着「400分」，桌上摆着平板
00:03-00:07  画面：切近景，手指点击屏幕，屏幕出现解题过程

【其他信息】
BGM：某首歌副歌前约 3 秒切入
字幕样式：大字报，黄底黑字，位于画面上 1/3
VO：同期声，带轻微生活口音
```

> **高效省力技巧**：批量准备素材时，先用语音转写工具导出带秒数文案，再人工或用视频理解模型只补 **4 个关键时点** 的分镜描述——`0–3s`、`3–10s`、`效果高潮点`、`结尾`——就足以覆盖绝大多数有效视觉要素。

---

## 五、统一输出字段与防幻觉四条硬约束

### 1. 八项跨提示词通用字段（便于程序横向汇总）

| 字段名 | 填写要求 | 存在意义 |
| --- | --- | --- |
| `要素名` | 严格对应 14 要素标准名称 | 统一归类，避免同义不同名 |
| `具体内容` | **逐字原句 / 逐项画面描述** | 留住语感与可执行细节，绝不概括 |
| `出现位置` | 精确起止秒数（如 `00:00-00:03`） | 客观权重的核心计算因子 |
| `所在结构段` | `外壳 / 接口 / 内核 / 收尾` | 区分拿停留还是拿转化 |
| `表达载体` | `脚本 / 视觉 / VO / 剪辑 / 字幕` | 支持跨层二维核验 |
| `可复用层级` | `句式 / 词汇 / 镜头 / 动作 / 结构` | 决定入哪个资产库 |
| `可否跨品类迁移` | `是 / 否 / 待验证` | 区分外延要素与内延要素 |
| `未识别到` | 缺失时明确填写「未识别到」及原因 | 阻断模型编造与强行归类 |

### 2. 防幻觉四条硬约束（已内置于每条提示词）

```text
1. 只允许基于我提供的转写和分镜内容作答，禁止脑补未出现的画面或台词。
2. 原句必须逐字引用，不允许改写、润色、概括。
3. 位置必须给出秒数区间；如果输入没有时间戳，写「无时间戳」，严禁猜测。
4. 如果这条素材没有该要素，明确输出「未识别到该要素」并说明原因
   （例如：纯口播无实验镜头）。严禁为了填满表格而强行归类。
```

> 第 4 条最关键。如果没有给 AI 留出诚实说「没有」的出口，大模型会把任何一句普通台词都硬塞进要素表，最终统计出的高频要素全是污染噪声。

---

## 六、常见失效排查速查表

| 失效症状 | 根因定位 | 立刻修法 |
| --- | --- | --- |
| 输出全是「体现了 XX 痛点」等空话 | 未强制逐字引用 | 锁定 `具体内容` 必须逐字贴原句 |
| 每条片都能凑满 14 个要素 | 缺少「未识别到」出口 | 检查是否遗漏硬约束第 4 条 |
| 位置只写「开头」「中间」 | 喂料缺少时间戳 | 补上秒数，或明确接受「无时间戳」 |
| 拆出的结果没法直接拍或改写 | 停在分子级未拆到底 | 强制要求金句拆「句式 + 词汇」，镜头拆「动作/机位/光影」 |
| 拆完 100 条分不清主次 | 用单条提示词硬跑批量 | 切换至 `B1 + B2` 批量统计公式 |
| 同样内容每次评级飘忽不定 | 让大模型主观判 S/A/B/C | 改由规则公式按频率/位置/消耗计算 |
| 跨素材同类要素起名五花八门 | 未喂归一化词表 | 在提示词里贴入团队现有要素词表，强制优先复用 |

---

## 延伸阅读

- 立即复制提示词：[P0–P15 全套单要素与生成提示词](/content/prompts/14-elements-prompts)
- 批量统计与真实样例：[B1–B5 批量专项提示词与实战验证](/content/prompts/batch-prompts)
- 配套流程：[内容制作流程 SOP](/content/workflow/production-sop) ｜ [跨层性与二维矩阵](/content/elements/cross-layer-matrix)
