---
title: AI 拆解提示词总控与使用说明
description: 内容科学 AI 拆解提示词的三大设计原则、喂料分级规范、8 项统一输出字段、防幻觉硬约束、失效排查表与六节点智能集群协作架构。
---

# AI 拆解提示词总控与使用说明

<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:18px 0 22px;">
  <div style="background:var(--jd-surface);border:1px solid var(--jd-border);border-radius:10px;padding:12px 14px;">
    <div style="font-family:var(--jd-font-mono);font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--jd-accent);margin-bottom:4px;">本篇执行目标</div>
    <div style="font-size:13.5px;color:var(--jd-ink);line-height:1.55;">掌握 AI 拆解与生成的喂料规范、能力红线、模型档位搭配与翻车自查，告别盲目全自动幻觉。</div>
  </div>
  <div style="background:var(--jd-surface);border:1px solid var(--jd-border);border-radius:10px;padding:12px 14px;">
    <div style="font-family:var(--jd-font-mono);font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--jd-amber);margin-bottom:4px;">适用角色</div>
    <div style="font-size:13.5px;color:var(--jd-ink);line-height:1.55;">内容编导、AI 提效负责人、素材中台搭建工程师、操盘手。</div>
  </div>
  <div style="background:var(--jd-surface);border:1px solid var(--jd-border);border-radius:10px;padding:12px 14px;">
    <div style="font-family:var(--jd-font-mono);font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--jd-green);margin-bottom:4px;">预计耗时</div>
    <div style="font-size:13.5px;color:var(--jd-ink);line-height:1.55;">通读规范 8 分钟 · 准备好首份 A 级喂料跑通首条提示词 10 分钟。</div>
  </div>
</div>

> 这不是「帮我分析一下这条视频为什么爆」的泛化聊天模板，而是一套严格贴合内容科学工程纪律的**结构化拆解与生成提示词体系**。先用 8 分钟读懂喂料规范与模型搭配，再去一键复制 [P0–P15 全套提示词](/content/prompts/14-elements-prompts) 或 [B1–B5 批量提示词](/content/prompts/batch-prompts)。

---

## 一、三大底层设计原则

1. **要素必须拆到不可再分**：只有落到最末端的原子级颗粒（逐字原句、句式框架、核心词汇、具体机位动作），AI 才能稳定识别、团队才能直接复用。禁止输出「本片运用了痛点」这种无法落地的空泛总结。
2. **AI 负责穷举与对照算表，人负责节奏复核与权重决策**：单条拆解提示词**严禁输出主观评级（S/A/B/C）**，只记录位置、载体与原句等客观事实；权重与初始评级统一由批量统计环节输入「爆款组 + 平庸对照组」计算 **Lift 提升度**并按外壳/内核分桶，最终由人拍板并送实投验证。
3. **专拆而非精拆**：14 条单要素提示词彼此独立。正常推进一个专项时**一次只跑一条**（对应 100+ 条素材）；[P0 总控提示词](/content/prompts/14-elements-prompts#p0-总控提示词一次跑全-14-个要素)仅用于「拆自家爆款做归因」或「团队共识语言训练」。

---

## 二、AI 拆片能力的诚实红线（来自真实评测，必读！）

在把 100 条素材丢给 AI 之前，必须先泼一盆最值钱的冷水：**绝不搞「上传视频 → 全自动出爆款」的伪自动化！**

多项公开学术基准与一线实战评测清晰划出了当前多模态大模型的真实天花板：
- **视频时序与节奏推理仅约 48%**（如 TimeBlind / Video-MME v2 基准，人类高达 90%–98%）——AI 根本看不懂「哪一帧卡点最爽」「节奏哪里拖沓」；
- **小红书多图轮播的跨图关联理解仅 28%–39%**（RealBench 真实小红书 UGC 评测）——跨页叙事与前后反差极易漏判；
- **音视频融合与微表情演技真假接近随机/偏弱**（AV-Odyssey 仅约 34.5%）。

因此，真正高效的人机分工必须严守下面这张能力红线表：

| ✅ 放心交给 AI 批量干（把体力活压到 1/10） | ❌ 必须真人肉眼复核（AI 结论不可盲信） |
| --- | --- |
| 语音转文字（ASR 逐字稿）与硬字幕 OCR 提取 | **剪辑节奏、单镜头时长与卡点爽感**（时序推理仅 ~48%） |
| 文本卖点、痛点原句、钩子句式与关键词归类 | **出镜人微表情、情绪真假与演技是否尬演** |
| 竞品评论区高频吐槽/高赞共鸣点批量聚类 | **网感、流行梗、文化语境与小红书多图跨页关联（28%–39%）** |
| 爆款组 vs 平庸对照组 Lift 提升度统计与对照表汇总 | **真实投放归因（排除算法人群漂移/大盘波动）与合规拍板** |

> **一句话原则**：AI 的价值是把「转写、贴标签、建词表、算对照表」压缩到分钟级；**但每一条要拍、要投的片子，节奏、网感、情绪真假和最终归因，必须真人亲眼看原片把关。**

---

## 三、工作流全景：从单条喂料到六节点智能集群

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
    <text x="616" y="204" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">4 · 统计 Agent（对照组算 Lift）</text>
    <text x="616" y="230" font-size="10" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">输入：爆款组 + 平庸对照组 JSON</text>
    <text x="616" y="248" font-size="10" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">输出：Lift 提升度 + 分桶评级</text>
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

## 四、场景路由与模型能力档位搭配矩阵

> 不同提示词对**长上下文推理深度、多模态读帧、批量结构化稳定性与中文口语感**要求截然不同。下面按「模型能力档位」匹配任务，不绑死易过时的单一版本代号；当前各档位最新模型价格、国内直连可用性与横评见 [模型对比与选型方案](/models/comparison)。

| 适用任务 | 推荐提示词 | 推荐模型能力档位（查看最新型号见 [模型对比](/models/comparison)） | 必备输入素材清单 | 入口链接 |
| --- | --- | --- | --- | --- |
| 拆自家爆款做全量归因 / 团队共识训练 | `P0` 总控提示词 | **旗舰长上下文推理模型** | A 级喂料（元信息 + 带秒数转写 + 分镜 + BGM/字幕） | [P0 总控提示词](/content/prompts/14-elements-prompts#p0-总控提示词一次跑全-14-个要素) |
| 单一要素专拆（脚本/全局层） | `P1–P9` | **旗舰长上下文推理模型** / **中文口语理解强的对话模型** | 带秒数口播转写 + 关键帧简述（`P5/P6/P8/P9` 必带分镜） | [P1–P9 提示词](/content/prompts/14-elements-prompts) |
| 单一要素专拆（视觉五要素初筛） | `P10–P14` | **原生多模态视觉理解模型**（支持视频/多帧直传 + 必须人工复核节奏与微表情） | A 级喂料 + 高潮段逐帧画面描述（可直接附关键帧截图/视频） | [P10–P14 提示词](/content/prompts/14-elements-prompts) |
| 100+ 样本批量专拆与长上下文汇总 | `B1` 批量专拆 | **长上下文批处理模型**（单批建议 20–30 条防截断） | 爆款组 + 平庸对照组结构化素材数组 + 团队已有命名词表 | [B1 批量专拆](/content/prompts/batch-prompts) |
| 爆款 vs 平庸组 Lift 统计与组合矩阵 | `B2` + `B3` | **优先 Excel / Python 直算**；大模型辅助选 **旗舰长上下文推理模型** | `B1` 产出的爆款组与平庸组 JSON 数组 + 消耗/点赞数据 | [B2/B3 统计提示词](/content/prompts/batch-prompts) |
| 近 90 天自家爆款 vs 平庸组深度归因 | `B4` 拆自己 | **旗舰长上下文推理模型** | 近 90 天 Top 20% 与 Bottom 50% 素材包及投放数据 | [B4 自家归因](/content/prompts/batch-prompts) |
| 用已验证要素库生成分段测新脚本 | `P15` 组合生成 | **中文口语表达强的生成模型**（去翻译腔、贴合真实口播） | 候选新变量 + 已验证固定段脚本 + 坐标库 | [P15 组合生成](/content/prompts/14-elements-prompts#p15-要素组合生成提示词做新素材用) |
| 测新后四分法归因与下轮动作规划 | `B5` 复盘诊断 | **旗舰长上下文推理模型** | T0 + 测新脚本 + 五维投放数据（含 CPM/CVR/7–14 天退货率） | [B5 复盘诊断](/content/prompts/batch-prompts) |

---

## 五、喂料规范：输入质量决定 90% 的输出上限

| 输入等级 | 内容构成 | 适用范围与效果 |
| --- | --- | --- |
| **A 级（推荐）** | 素材元数据 + **带时间戳逐句转写** + **带时间戳关键帧分镜** + BGM/字幕/VO 信息 | 可完整运行全部 14 个要素，视觉与跨层拆解准确率最高 |
| **B 级（受限）** | 仅提供带时间戳的口播文案转写 | 仅可跑脚本五要素 + 需求 + 人群；**无法跑视觉五要素**，且会漏掉权威/场景的视觉载体 |
| **C 级（不建议）** | 仅一段口头概括的文字描述 | 只会产出泛泛套话，禁止用于正式专项 |

### A 级标准喂料模板（粘贴即用 · 替换双大括号内变量）

```text
【素材信息】
品牌/账号：{{品牌或账号名}}
链接：{{素材链接}}
发布时间：{{YYYY-MM-DD}}
消耗排名：{{如 Top 3 或 消耗金额}}
时长：{{如 47 秒}}

【逐句转写（带时间戳）】
00:00-00:03  「{{逐字原句}}」
00:03-00:07  「{{逐字原句}}」

【分镜描述（带时间戳）】
00:00-00:03  画面：{{景别 + 人物 + 道具 + 大字报/文字 + 动作}}
00:03-00:07  画面：{{景别 + 动作变化 + 特写信息}}

【其他信息】
BGM：{{曲名及是否副歌前 3 秒切入}}
字幕样式：{{如 大字报、黄底黑字、画面上 1/3}}
VO：{{同期声 / 配音 + 语气与口音特征}}
```

> **高效省力技巧**：批量准备素材时，先用语音转写工具导出带秒数文案，再人工或用视频理解模型只补 **4 个关键时点** 的分镜描述——`0–3s`、`3–10s`、`效果高潮点`、`结尾`——就足以覆盖绝大多数有效视觉要素。

---

## 六、统一输出字段与防幻觉四条硬约束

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

## 七、提示词翻车自查 3 条（发送前 10 秒扫一遍）

::: warning 一次跑出靠谱结果的 3 条底线检查
1. **查喂料是不是「缺秒数、缺分镜」**：只要没给精确时间戳或没写 `0–3s / 3–10s / 高潮 / 结尾` 四帧画面，模型必然靠猜输出空话；视觉要素（P10–P14）和权威/场景（P8/P9）必须喂 A 级素材，且输出后须人工看原片核验节奏与微表情。
2. **查有没有删掉「未识别到」出口与跨层约束**：一旦图省事删掉防幻觉第 4 条，AI 会把每条普通台词都硬凑进 14 要素表，导致后续 Lift 统计全被污染。
3. **查模型和任务有没有错配**：拿纯文本轻量模型去硬拆视觉画面、或拿单条提示词一口气塞 50 条素材，都会触发截断与幻觉——**深度推理用旗舰长上下文推理模型，视觉读帧用原生多模态视觉理解模型，中文口语脚本交给口语强的生成模型**（详见 [模型对比与选型方案](/models/comparison)）。
:::

---

## 八、常见失效排查速查表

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

## 顺滑阅读导航

- **上一篇**：[高手实操 0→100 还原与一线问答精华](/content/workflow/master-workflow)
- **下一篇**：[P0–P15 全套要素拆解与生成提示词](/content/prompts/14-elements-prompts)（一键复制 16 条单要素与生成提示词）
- **返回中枢**：[内容营销科学交互总控台](/content-science) ｜ [知识库首页（52 篇）](/content/) ｜ [双平台算法机制与要素权重对照](/content/overview/dual-platform-science)
- **配套延伸**：[B1–B5 批量专项提示词与实战验证](/content/prompts/batch-prompts) ｜ [模型对比与选型方案](/models/comparison)

<!-- BACKLINKS:START -->
<section class="jd-backlinks" aria-label="概念双向链接网">
<div class="jd-backlinks-head">
<span class="jd-backlinks-kicker">CONCEPT GRAPH · 双向链接网</span>
<h3 class="jd-backlinks-title">概念延伸与反向引用</h3>
</div>
<div class="jd-backlinks-grid">
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">本文提到的核心概念 <span class="jd-backlinks-count">7</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/models/comparison"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">2026 年 12 月模型对比与选型方案：全景价目表与 4 类角色抄作业</span></a>
<a class="jd-backlink-chip" href="/content/prompts/14-elements-prompts"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">P0–P15 全套要素拆解与生成提示词</span></a>
<a class="jd-backlink-chip" href="/content/prompts/batch-prompts"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">B1–B5 批量专项提示词与实战验证</span></a>
<a class="jd-backlink-chip" href="/content/workflow/master-workflow"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">高手实操 0→100 还原与一线问答精华</span></a>
<a class="jd-backlink-chip" href="/content-science" rel="external" target="_self"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">内容营销科学交互总控台</span></a>
<a class="jd-backlink-chip" href="/content/"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">内容营销科学 · 知识库总览</span></a>
<a class="jd-backlink-chip" href="/content/overview/dual-platform-science"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">双平台算法机制与要素权重对照：抖音千川 × 小红书搜索</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">6</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/prompts/"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">提示词模板库：从商业角色系统提示词到 Agent Skills</span></a>
<a class="jd-backlink-chip" href="/prompts/roles"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">万能角色扮演提示词（20 个高频企业场景精选）</span></a>
<a class="jd-backlink-chip" href="/content/"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">内容营销科学 · 知识库总览</span></a>
<a class="jd-backlink-chip" href="/content/prompts/14-elements-prompts"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">P0–P15 全套要素拆解与生成提示词</span></a>
<a class="jd-backlink-chip" href="/content/workflow/master-workflow"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">高手实操 0→100 还原与一线问答精华</span></a>
<a class="jd-backlink-chip" href="/content/workflow/production-sop"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">内容制作流程 SOP</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
