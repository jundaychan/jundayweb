---
title: B1–B5 批量专项提示词与实战验证
description: 面向 20–100 条素材的 B1 批量专拆、B2 客观公式评级、B3 组合矩阵、B4 自家归因与 B5 测新复盘提示词，附 DEMO-001 实战验证闭环精华。
---

# B1–B5 批量专项提示词与实战验证

<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:18px 0 22px;">
  <div style="background:var(--jd-surface);border:1px solid var(--jd-border);border-radius:10px;padding:12px 14px;">
    <div style="font-family:var(--jd-font-mono);font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--jd-accent);margin-bottom:4px;">本篇执行目标</div>
    <div style="font-size:13.5px;color:var(--jd-ink);line-height:1.55;">复制 B1–B5 批量提示词跑通 20–100+ 样本统计、公式评级、自家归因与测新复盘。</div>
  </div>
  <div style="background:var(--jd-surface);border:1px solid var(--jd-border);border-radius:10px;padding:12px 14px;">
    <div style="font-family:var(--jd-font-mono);font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--jd-amber);margin-bottom:4px;">适用角色</div>
    <div style="font-size:13.5px;color:var(--jd-ink);line-height:1.55;">内容操盘手、专项负责人、数据分析编导、AI 自动化流水线搭建者。</div>
  </div>
  <div style="background:var(--jd-surface);border:1px solid var(--jd-border);border-radius:10px;padding:12px 14px;">
    <div style="font-family:var(--jd-font-mono);font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--jd-green);margin-bottom:4px;">预计耗时</div>
    <div style="font-size:13.5px;color:var(--jd-ink);line-height:1.55;">备料粘贴即跑：每批 20–30 条样本约 5 分钟出表与 JSON。</div>
  </div>
</div>

> 单条拆解只能回答「这条片里有什么」，**带对照组的批量统计才能回答「到底哪一个要素拉开了爆款和平庸的差距」**。本篇前半部分提供 `B1–B5` 五条工业级批量提示词（按模型能力档位选型，最新型号与价目见 [模型对比与选型方案](/models/comparison)），后半部分以教学样本 `DEMO-001` 演示防幻觉与资产入库流程。

---

## 一、批量统计闭环图：B1 → B5 如何串起一轮完整专项

<div style="margin: 24px 0; padding: 18px 16px; border: 1px solid var(--jd-border); border-radius: 12px; background: var(--jd-surface-soft); overflow-x: auto;">
  <svg viewBox="0 0 880 210" style="width: 100%; max-width: 880px; height: auto; display: block; margin: 0 auto;" role="img" aria-label="B1到B5批量专项提示词协作闭环图">
    <defs>
      <marker id="arr-bp-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--jd-accent)" />
      </marker>
    </defs>
    <text x="16" y="22" font-size="13.5" font-weight="700" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">B4 摸家底 → B1 批量专拆 → B2 公式定级 → B3 找乘法组合 → P15 测新 → B5 四分法复盘</text>
    <text x="16" y="40" font-size="11" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">核心约束：必须输入「爆款组 + 平庸对照组」计算 Lift 提升度，并按外壳段/内核段分桶评级，绝不歧视中后段内核</text>
    <!-- 5 张卡 -->
    <rect x="16" y="60" width="156" height="120" rx="8" fill="var(--jd-surface)" stroke="var(--jd-accent)" stroke-width="1.6" />
    <rect x="16" y="60" width="156" height="26" rx="8" fill="var(--jd-accent)" />
    <text x="94" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-mono)">B4 · 拆自己（最高优）</text>
    <text x="26" y="106" font-size="10" font-weight="600" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">近90天 Top20% vs 50%</text>
    <text x="26" y="124" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">筛自家有效要素差异</text>
    <text x="26" y="140" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">产出团队共识语言表</text>
    <text x="26" y="166" font-size="9.5" font-weight="700" fill="var(--jd-accent)" font-family="var(--jd-font-sans)">确定下一步专项选题</text>
    <rect x="189" y="60" width="156" height="120" rx="8" fill="var(--jd-surface)" stroke="var(--jd-amber)" stroke-width="1.5" />
    <rect x="189" y="60" width="156" height="26" rx="8" fill="var(--jd-amber)" />
    <text x="267" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-mono)">B1 · 批量专拆</text>
    <text x="199" y="106" font-size="10" font-weight="600" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">100+ 条只拆 1 要素</text>
    <text x="199" y="124" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">先建归一化命名词表</text>
    <text x="199" y="140" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">金句强制拆句式+词汇</text>
    <text x="199" y="166" font-size="9.5" font-weight="700" fill="var(--jd-amber)" font-family="var(--jd-font-sans)">输出可统计 JSON 数组</text>
    <rect x="362" y="60" width="156" height="120" rx="8" fill="var(--jd-surface)" stroke="var(--jd-green)" stroke-width="1.5" />
    <rect x="362" y="60" width="156" height="26" rx="8" fill="var(--jd-green)" />
    <text x="440" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-mono)">B2 · Lift 分桶评级</text>
    <text x="372" y="106" font-size="10" font-weight="600" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">爆款组 ÷ 平庸组算 Lift</text>
    <text x="372" y="124" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">外壳段与内核段分开评分</text>
    <text x="372" y="140" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">剔除标配 + 30 天衰退预警</text>
    <text x="372" y="166" font-size="9.5" font-weight="700" fill="var(--jd-green)" font-family="var(--jd-font-sans)">产出 S / A / B / C 清单</text>
    <rect x="535" y="60" width="156" height="120" rx="8" fill="var(--jd-surface)" stroke="var(--jd-green)" stroke-width="1.5" />
    <rect x="535" y="60" width="156" height="26" rx="8" fill="var(--jd-green)" />
    <text x="613" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-mono)">B3 · 组合矩阵</text>
    <text x="545" y="106" font-size="10" font-weight="600" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">挖掘共现 ≥ 5 条要素对</text>
    <text x="545" y="124" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">重点标「外延 × 内延」</text>
    <text x="545" y="140" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">识别 S×S 与未试高潜对</text>
    <text x="545" y="166" font-size="9.5" font-weight="700" fill="var(--jd-green)" font-family="var(--jd-font-sans)">喂给 P15 产出测新稿</text>
    <rect x="708" y="60" width="156" height="120" rx="8" fill="var(--jd-surface)" stroke="var(--jd-ink)" stroke-width="1.5" />
    <rect x="708" y="60" width="156" height="26" rx="8" fill="var(--jd-ink)" />
    <text x="786" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="var(--jd-bg)" font-family="var(--jd-font-mono)">B5 · 测新复盘</text>
    <text x="718" y="106" font-size="10" font-weight="600" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">T0 对照 + T1–T5 归因</text>
    <text x="718" y="124" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">先剥离非内容大盘变量</text>
    <text x="718" y="140" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">按数量/权重/分数/组合诊</text>
    <text x="718" y="166" font-size="9.5" font-weight="700" fill="var(--jd-accent)" font-family="var(--jd-font-sans)">输出下轮可执行动作</text>
    <line x1="172" y1="120" x2="185" y2="120" stroke="var(--jd-accent)" stroke-width="1.5" marker-end="url(#arr-bp-1)" />
    <line x1="345" y1="120" x2="358" y2="120" stroke="var(--jd-accent)" stroke-width="1.5" marker-end="url(#arr-bp-1)" />
    <line x1="518" y1="120" x2="531" y2="120" stroke="var(--jd-accent)" stroke-width="1.5" marker-end="url(#arr-bp-1)" />
    <line x1="691" y1="120" x2="704" y2="120" stroke="var(--jd-accent)" stroke-width="1.5" marker-end="url(#arr-bp-1)" />
  </svg>
</div>

---

## 二、B1–B5 全套批量提示词（粘贴即用）

### B1 · 批量专拆提示词（拆 100 条，只拆一个要素）

- **适用任务**：面对 20–100+ 对标样本（**必须同时包含「爆款组」与「平庸对照组」**）只拆本轮专项的唯一要素，输出归一化词表 + 明细表 + 统计用 JSON。
- **推荐模型档位**：首选**长上下文批处理模型**（每批喂 20–30 条防截断；需看视频帧时切**原生多模态视觉理解模型**，具体型号见 [模型对比与选型方案](/models/comparison)）。
- **输入素材清单**：专项名称 + 对应 `P1–P14` 要素定义段 + 每条素材标注 `分组(爆款组/平庸对照组)` + 已有归一化词表。

```text
你是专项批量拆解员。本轮专项 = 【{{专项名_如外壳脚本金句专项}}】。

【专拆纪律】
只拆本专项对应的这一个要素，其他要素一律不看、不提、不写。

【要素定义】
{{粘贴对应P1到P14提示词中的要素定义段落}}

【输入】
以下是 {{样本条数N}} 条素材，分为「爆款组」（单条超账号均值5倍+，优先1-5万粉中小号）
与「平庸对照组」（同赛道普通/低消耗样本）。
每条包含：分组、品牌、链接、发布时间、消耗/点赞表现、转写、分镜。
{{粘贴结构化素材数组_建议每批20到30条}}

【硬约束】
1. 每条素材独立输出一行，不合并、不省略、不写「同上」。
2. 「具体内容」必须逐字引用原句 / 逐项描述原画面。
3. 「出现位置」精确到秒。
4. 该条素材没有此要素 → 写「无」，不要跳过这一行，也不要强行归类。
5. 命名归一化：不同素材中语义相同的要素，必须使用同一个命名。
   输出前先建立一份「命名词表」，后续全部沿用。
   已有词表（优先复用）：{{粘贴现有要素库词表_没有写无}}
6. 拆到不可再分：金句必须拆成「句式 + 词汇」两列。

【输出格式】
第一部分：命名词表
| 归一化命名 | 同义变体 |

第二部分：逐条拆解表
| 序号 | 分组(爆款/平庸) | 品牌 | 表现分层 | 归一化命名 | 具体内容（逐字） | 句式 | 词汇 | 出现位置(秒) | 结构段 | 载体 |

第三部分：直接以 JSON 数组再输出一遍（供后续 B2 统计 Lift 用）
[{"序号":1,"分组":"爆款","品牌":"","表现":"Top20%","命名":"","内容":"","句式":"","词汇":"",
  "起始秒":0,"结束秒":3,"结构段":"外壳","载体":"脚本"}]
```

### B2 · 对照组 Lift 提升度与分桶评级提示词（科学升级版）

- **适用任务**：输入「爆款组 + 平庸对照组」完整 JSON，计算每个要素的 **Lift 提升度（爆款出现率 ÷ 平庸出现率）**，自动剔除全行业卫生标配（如字幕/露包装），并按 **外壳段（0–10s）** 与 **内核段（10s+）** 分别评级，彻底消除旧公式对中后段 USP、实验、权威与报价机制的系统性歧视！
- **推荐模型档位**：**优先用 Excel / Python 直算**确保零计算错误；若由大模型代算，选**旗舰长上下文推理模型**并开启代码执行校核（型号选型见 [模型对比与选型方案](/models/comparison)）。
- **输入素材清单**：`B1` 产出的含 `分组(爆款/平庸)` 的完整 JSON 数组 + 总品牌数与统计时间窗。

> **科学边界声明**：本提示词算出的 `Lift` 与分桶评级属于**启发式相关性粗排**（找出最值得先测的候选变量），**不能直接等同于因果规律**——任何 S/A 级候选都必须送入 [测新、控制变量与归因](/content/workflow/testing-and-attribution) 跑小额 A/B 实投证伪，并同步参考 [要素评级与权重](/content/elements/rating-and-weights)。

```text
你是专项统计分析员。输入包含「爆款组」与「平庸对照组」两组 JSON 数据。
任务：计算每个要素的 Lift 提升度，并按「外壳段 / 内核段」分别输出启发式评级清单。

【输入数据】
爆款组总条数 N_top：{{爆款组条数}}
平庸对照组总条数 N_base：{{平庸组条数}}
覆盖总品牌数：{{总品牌数}}
素材统计时间窗：{{如近90天}}
JSON 数组：
{{粘贴B1产出的含爆款与平庸双组完整JSON数组}}

【计算规则（严格执行，禁止主观调整）】
一、基础对照指标（全部要素必算）：
  f_top  = 爆款组中出现该要素的条数 / N_top      （爆款组出现率）
  f_base = 平庸组中出现该要素的条数 / N_base     （平庸组出现率；若为 0 可记 <1/N_base 并标注样本数）
  Lift   = f_top / max(f_base, 0.02)            （提升度：衡量拉开爆款与平庸差距的真实杠杆）
  b      = 爆款组中覆盖该要素的不同品牌数 / 总品牌数（跨品牌普适度）
  c      = 爆款组命中素材中，消耗/转化 Top20% 的占比（头部贡献度）
  p_avg  = 爆款组中该要素的平均起始秒

二、卫生标配过滤器（防幸存者偏差）：
  若 f_top ≥ 0.60 且 Lift < 1.30 → 直接标记为【基础标配 / 卫生因素】（如字幕、产品包装露出），
  不进入差异化 S 级竞争池！

三、按结构段分桶评级（严禁拿前3秒位置去打压中后段内核！）：
  先根据该要素主要所在结构段归入对应桶：
  - 【外壳段桶（0–10s：外壳视觉、金句、人群呼唤、封面钩子）】：
      要求前端拉停留力：综合看 Lift、f_top、b 与前端位置（p_avg ≤ 10s）。
      S 级候选：Lift ≥ 2.0 且 f_top ≥ 0.30 且 b ≥ 0.50 且 p_avg ≤ 10s
      A 级候选：Lift ≥ 1.5 且 f_top ≥ 0.20
      B 级候选：1.2 ≤ Lift < 1.5
      C 级 / 淘汰：Lift < 1.2（或归入基础标配）
  - 【内核段桶（10s+：USP、品类PK、随手小实验、权威背书、报价与承接机制）】：
      天然位于中后段，【完全取消位置靠前惩罚】！重点看 Lift、跨品牌度 b 与头部贡献 c。
      S 级候选：Lift ≥ 2.0 且 f_top ≥ 0.25 且 b ≥ 0.40 且 c ≥ 0.40
      A 级候选：Lift ≥ 1.5 且 f_top ≥ 0.15
      B 级候选：1.2 ≤ Lift < 1.5
      C 级 / 淘汰：Lift < 1.2（或归入基础标配）

【硬约束】
1. 必须列出每个要素的 f_top / f_base / Lift / b / c / p_avg / 所属桶 全部中间值。
2. 禁止因为「某句话听起来很炸」而主观调高评级；若某要素总出现条数 < 5，强制标注「样本过小待补样」。
3. 输出【衰退预警】：若该要素在近 30 天爆款中出现率 < 近 90 天均值的 50%，标记「衰退中」。
4. 明确提醒：统计 Lift 仅证明「强相关」，必须进入分段控制变量小额实投验证因果。

【输出格式】
一、外壳段要素评级表（0–10s 桶）
| 归一化命名 | f_top | f_base | Lift 提升度 | 平均起始秒 | b 跨品牌 | c 头部占比 | 建议评级 | 衰退预警 |

二、内核段要素评级表（10s+ 桶 · 无位置歧视）
| 归一化命名 | f_top | f_base | Lift 提升度 | 平均起始秒 | b 跨品牌 | c 头部占比 | 建议评级 | 衰退预警 |

三、基础卫生标配清单（f_top 高但 Lift < 1.30，不作为差异化测新变量）

四、本轮优先测新建议（外壳段 Top 3 + 内核段 Top 2，附推荐测新模式：动 A 锁 BCD 或 锁 AB 动 C/D）
```

### B3 · 要素组合矩阵提示词（挖掘乘法机会）

- **适用任务**：从多要素拆解记录中挖掘高消耗共现组合（重点抓「外延 × 内延」与「S × S」），并挖出未试过的高潜空白组合喂给 `P15`。
- **推荐模型档位**：首选**旗舰长上下文推理模型**（详见 [模型对比与选型方案](/models/comparison)）。
- **输入素材清单**：`B2` 产出的各要素评级清单 + 每条素材的要素组合与消耗排名记录。

```text
你是要素组合分析员。输入是已统计出的各要素评级清单 + 每条素材的要素组合记录。

【输入数据】
各要素评级清单：
{{粘贴B2产出的S_A_B_C清单}}
每条素材要素组合与消耗记录：
{{粘贴素材要素共现表或JSON}}

【任务】
找出「哪些要素组合在一起时结果最好」，为下一轮乘法组合提供依据。

【计算规则】
1. 统计每个「要素对」（A×B）共同出现的条数，以及这些素材的平均消耗排名。
2. 只保留共现 ≥ 5 条的组合（样本太小的不算）。
3. 标注每个组合的类型：
   - 外延 × 内延（公域要素 × 本品类要素）← 重点关注
   - 外延 × 外延
   - 内延 × 内延
4. 标注每个组合是否为「S × S」（两个都是 S 级）。

【硬约束】
1. 不许推断因果，只呈现相关性。
2. 必须标注样本量。
3. 对每个高分组合，输出一句「可执行的组合说明」——
   我要怎么把这两个要素放进同一条素材里？

【输出格式】
| 要素A | 要素B | 共现条数 | 平均消耗排名 | 组合类型 | S×S? | 可执行说明 |

补充输出：
- 【未被尝试的高潜组合】：列出评级都 ≥A、但共现条数 = 0 的组合，
  按预期价值排序，给出前 5 个及各自的组合方案。
```

### B4 · 自家素材归因专项提示词（拆自己，最高优）

- **适用任务**：对比自家近 90 天 Top 20% 爆款与 Bottom 50% 平庸素材，提炼真正有效的差异要素，并产出 Day 0/Day 30《团队共识语言表》。
- **推荐模型档位**：超长跨样本交叉对比首选**旗舰长上下文推理模型**（详见 [模型对比与选型方案](/models/comparison)）。
- **输入素材清单**：近 90 天全量投放素材的链接、发布时间、消耗、转化、3s 完播率、带秒数转写与分镜描述。

```text
你是自家素材归因分析员。

【输入】
我方近 90 天全部投放素材，每条包含：链接、发布时间、消耗、转化、3s完播率、
转写、分镜。
{{粘贴我方近90天素材数组_按消耗排序}}

【任务】
分成两组做对比归因：
- 爆款组：消耗 Top 20%
- 平庸组：消耗 Bottom 50%

【分析步骤】
1. 对两组分别做 14 要素拆解（沿用 P0 总控提示词的框架）
2. 找出【只在爆款组高频出现、平庸组罕见】的要素 → 这是我们的有效要素
3. 找出【两组都高频出现】的要素 → 这是基础配置，不是差异来源
4. 找出【只在平庸组出现】的要素 → 这是可能的负面要素或无效动作
5. 对每一条爆款，统计它包含的要素数量，与平庸组做对比（验证「数量问题」）

【硬约束】
1. 必须用数据说话，每个结论附上「爆款组 X/Y 条 vs 平庸组 M/N 条」。
2. 不许把大盘因素（投放时段、预算、直播间）归因成内容要素——
   若怀疑是非内容因素，单列一节说明，不要混进要素结论里。
3. 必须输出【我们的共识语言表】：把爆款组里反复出现的要素，
   用团队能听懂的短名字命名，形成一张对照表。

【输出格式】
一、有效要素清单（只在爆款组高频）
| 要素 | 归一化命名 | 爆款组出现 | 平庸组出现 | 差值 | 典型原句/画面 |

二、基础配置要素（两组都有）

三、疑似无效要素（只在平庸组）

四、要素数量对比
爆款组平均要素数 = ；平庸组平均要素数 = ；结论：

五、非内容因素说明

六、【共识语言表】（给全团队用）
| 短名字 | 定义 | 典型样例（我们自己的素材） | 用在哪一段 |

七、下一步专项建议（3 个，按 EV 排序）
```

### B5 · 复盘诊断提示词（测新之后）

- **适用任务**：一轮分段控制变量测新跑完有效消耗门槛（≥20 倍出价）后，先排除人群池漂移、模型衰退与售后交付问题，再用四分法定位每条成败并产出下轮镜头级动作。
- **推荐模型档位**：深度归因与决策推理首选**旗舰长上下文推理模型**（详见 [模型对比与选型方案](/models/comparison)）。
- **输入素材清单**：本轮 `T0 + 测新组` 完整脚本 + 各条五维投放数据（消耗/CPM/2s跳出/3s完播/CTR/有效开口或CVR/首日ROI/**7–14天退货率**）+ 唯一变量说明（A段外壳还是C/D段内核）+ 已验证要素库。

```text
你是内容复盘诊断员。使用「五维归因排雷 + 内容问题四分法」。

【输入】
- 本轮测新模式：{{模式一:动A锁BCD / 模式二:锁AB动C或D}}
- 本轮测新脚本（T0 对照组 + 测新条）：{{粘贴脚本}}
- 各条五维数据（消耗、CPM、2s跳出、3s完播、CTR、有效开口/CVR、首日ROI、7-14天退货率）：{{粘贴投放数据表}}
- 本轮唯一变量说明：{{说明本轮唯一测新变量}}
- 我方已验证要素库：{{粘贴已验证要素摘要}}

【第一步：先排四类致命归因盲区（必须在四分法之前排查）】
A. 样本是否达标：消耗是否 ≥20 倍出价？与 T0 差异是否 >20%？未达标则判「样本不足不下结论」。
B. 算法人群池漂移：若 CTR / 3s 完播暴涨但有效开口/CVR 暴跌 >30%，优先判定为「外壳换人漂移」。
C. 模型衰退 vs 创意衰退：消耗降但 CTR 反升 → 模型衰退（新建计划）；CTR 降且连续3天下滑 → 创意衰退（迭代素材）。
D. 交付反噬检查：若 7–14 天退货率显著高于店铺均值或差评指「与视频不符」，一票否决降级下架。

【第二步：内容问题四分法】
① 数量问题：这条素材里的要素太少，信息密度不足
② 权重问题：用的要素对照组 Lift 太低，属于卫生标配或低杠杆词
③ 分数问题：要素类型对，但这一个执行太糙、演得假或吹过头
④ 复用/组合问题：A 外壳与 B 接口断层，或前后人货不匹配

【硬约束】
1. 先排查非内容因素（出价/时段/直播间/落地页/内部画面重复度超18%），不要强行归因到要素。
2. 每个结论必须落到具体秒数与可执行的下轮动作（如「锁 AB 换 C 段 5 秒随手实验」，禁止写「优化画面/提升网感」）。
3. 提醒是否需要独立复测（同一变量复测 ≥3 次才正式入库）。

【输出格式】
一、样本门槛、人群漂移、衰退模式与售后交付排查
二、非内容外部因素排查
三、逐条四分法诊断表
| 条目 | 五维数据表现 | 问题归类 | 具体判断依据 | 下一轮可执行动作 |
四、本轮结论：是否有效（差异>20%）？当前复测进度（第 X/3 次）？
五、可入库或需淘汰的要素及下轮测新设计
```

---

## 三、批量提示词翻车自查 3 条

::: warning 批量跑 100+ 样本最常翻车的 3 个地方
1. **单次喂料超过 30 条导致模型偷懒省略**：哪怕模型有 1M 上下文，单次输出超过 30 行表格仍容易出现「以下同上」或漏行——**每批严格喂 20–30 条，把上一批产出的「命名词表」贴给下一批，最后合并 JSON 一起跑 B2**。
2. **让 `B2` 纯文本心算出错或忘记喂平庸对照组**：大样本超过 50 条时，优先把 `B1` 的 JSON 丢进 Excel / Python 或开启代码解释器计算，**必须同时喂「爆款组 + 平庸对照组」算出全部 `f_top / f_base / Lift / b / c` 中间值**，且严格按外壳/内核分桶，绝不让模型直接吐评级。
3. **跑 `B4 / B5` 时只喂首日数据不喂后端数据**：不贴 CPM、有效开口/CVR 和 7–14 天退货率，AI 就会把“靠吹牛外壳换来的高 CTR 毒爆款”误判成 S 级资产。
:::

---

## 四、提示词结构与防幻觉测试演示（以教学样本 DEMO-001 为例）

> **诚实说明**：`DEMO-001` 为自建教学示范剧本，**不含任何真实广告消耗数据**，此处仅用来测试提示词会不会瞎编乱造（防幻觉校验）；真实商业数据对理论的校验与修正请看 [礼物赛道 161 条聚光复盘](/content/cases/gift-teardown)、[定制歌曲 280 条实证](/content/cases/custom-song) 与 [定制冰箱贴 345 条实证](/content/cases/custom-magnet)。

为了检验这套提示词是否真正可用而非纸上谈兵，我们构造了一条 48 秒教育信息流样本（`DEMO-001`——AI 家庭私教暑假投放片，完整时间轴见 [串起 14 要素拆一条 48 秒片](/content/workflow/case-walkthrough)），并**刻意在样本中埋了两个陷阱**：
1. 彻底缺失「符号动作」；
2. 「超级效果」只拍到了普通分屏级别。

逐条跑完 P1–P14 后，验证得出四条极具工程价值的实测结论：

### 1. 诚实度校验通过（防幻觉成立）
全片共识别出 **12 / 14** 个要素，其中需求、特征、痛点、USP、情绪 5 项极强；对于刻意埋下的陷阱，P12 如实输出「**未识别到符号动作**」，P11 如实判定「**仅达普通效果，未达超效（7 项步骤仅做到 2 项）**」，没有为了填满表格而强行编造。

### 2. P11 v1 vs P11 v2 重跑对比：分类方式直接改变决策
同一条素材，用旧版只看视觉的 P11 与新版「效果链五环」P11 v2 分别跑测，得出的结论截然不同：

| 对比维度 | 原 P11（仅看视觉层） | P11 v2（效果链五环） |
| --- | --- | --- |
| **核心结论** | 只有普通效果，未达超级效果 | **承诺了 3 个效果，只兑现了最次要的 1 个（快）** |
| **问题归因** | 超效镜头 7 步只做到 2 步 | **③ 效果词偏弱 + ⑤ 核心承诺缺实证镜头** |
| **建议动作** | 补拍特写、加特效、重打光（全指向升级 ④） | **优先级 1**：补红笔画圈连线 / 尺量成绩单证据（⑤）<br>**优先级 2**：把「见效」名词化为「卷子红叉少一半」（③）<br>**优先级 3**：最后再做 ④ 超效镜头升级 |
| **改造成本** | 中高成本（补拍 + 导戏） | **近乎零成本**（一支红笔、一把尺子、改四句词） |

> 这证明了「**承诺 ↔ 兑现一致性检查**」对教育、咨询、SaaS 等视觉天然偏弱的类目价值极高——避免团队误判「我们做不了超效干脆放弃」，而是精准切到低成本、高胜率的词与随手小实验。

### 3. 描述可视法（P13）跑出的高价值实验创意
针对样本中「只用嘴说、没用眼演」的抽象词，P13 自动产出了一批极低成本的随手小实验：

| 抽象口头卖点 | 名词化视觉词 | 可执行随手小实验设计 | 停留放大手法 |
| --- | --- | --- | --- |
| 「卡在哪一步」 | **断点** | 屏幕解题步骤逐步高亮，到第 3 步瞬间变红急停，弹字「断点在这里」 | 先抛反问「猜他卡在哪步」，3 秒揭晓 |
| 「三道同题根变式」 | **三胞胎** | 打印 4 张纸（1 母题 + 3 变式）贴墙，红笔一镜到底圈出完全相同的那一步 | 手绘真实感远胜平板动画 |
| 「开学摸底考见效」 | **分数条** | 老用户拿出上/本学期成绩单，用真实直尺并排量红色分数条长度差 | 用真尺子量试卷，合理又反常 |
| 「12 万家庭在用」 | **12 万个屏幕** | 3 秒极速滚动真实家长反馈瀑布流，快到看不清反而强化「体量极大」 | 速度感叠加声效 |

### 4. 拆解的终点不是报告，而是立刻入库的四类资产

跑完一条片，AI 直接吐出以下可直接进库复用的结构化零件：

- **句式库**：`「我家【对象】【数字A】、【数字B】、【数字C】，你敢信吗？」`、`「【旧方案】一个月【金额】，用了【时长】，还是【糟糕结果】」`、`「不是【表面归因】，是【深层原理】」`
- **词汇库**：效果词（`亮了 / 题根 / 电源 / 断点 / 48秒`）、痛点词（`倒数第三 / 个位数 / 补了两年 / 觉得自己笨`）、PK 词（`补习班 / 八千一个月 / 刷题 / 只给答案的 AI`）
- **镜头库**：黑板黄底大字报成绩数字、红叉试卷、一沓补习班收据、分屏双秒表红叉绿勾、眼神下垂转抬起
- **人群标签库**：孩子多科个位数的初中生家长 / 补课花大钱无果的家长 / 辅导不动的普通家庭妈妈

---

## 顺滑阅读导航

- **上一篇**：[P0–P15 全套要素拆解与生成提示词](/content/prompts/14-elements-prompts)
- **下一篇**：[36 个内容方法与工具库](/content/playbook/tools-methods)（查阅全体系 36 个实战方法与工具抓手）
- **返回中枢**：[内容营销科学交互总控台](/content-science) ｜ [知识库首页（52 篇）](/content/) ｜ [双平台算法机制与要素权重对照](/content/overview/dual-platform-science)
- **关联工具**：[模型对比与选型方案](/models/comparison) ｜ [90 天落地路线图与 13 张模板](/content/playbook/roadmap-templates)

<!-- BACKLINKS:START -->
<section class="jd-backlinks" aria-label="概念双向链接网">
<div class="jd-backlinks-head">
<span class="jd-backlinks-kicker">CONCEPT GRAPH · 双向链接网</span>
<h3 class="jd-backlinks-title">概念延伸与反向引用</h3>
</div>
<div class="jd-backlinks-grid">
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">本文提到的核心概念 <span class="jd-backlinks-count">10</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/models/comparison"><span class="jd-backlink-pillar">AI 研究</span><span class="jd-backlink-name">2026 年 12 月模型对比与选型方案：全景价目表与 4 类角色抄作业</span></a>
<a class="jd-backlink-chip" href="/content/workflow/testing-and-attribution"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">测新、控制变量与归因（实证升级版）</span></a>
<a class="jd-backlink-chip" href="/content/elements/rating-and-weights"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">要素评级权重、对照组提升度 Lift 与分桶评估法</span></a>
<a class="jd-backlink-chip" href="/content/cases/gift-teardown"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">礼物赛道投放爆款拆解：6 大跑量招数与 161 条真实花费复盘</span></a>
<a class="jd-backlink-chip" href="/content/cases/custom-song"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">实战 01 · 定制歌曲全链路作战手册</span></a>
<a class="jd-backlink-chip" href="/content/cases/custom-magnet"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">实战 02 · 定制冰箱贴全链路作战手册</span></a>
<a class="jd-backlink-chip" href="/content/workflow/case-walkthrough"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">串起 14 要素拆一条 48 秒片</span></a>
<a class="jd-backlink-chip" href="/content/prompts/14-elements-prompts"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">P0–P15 全套要素拆解与生成提示词</span></a>
<a class="jd-backlink-chip" href="/content/playbook/tools-methods"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">36 个内容方法与工具库</span></a>
<a class="jd-backlink-chip" href="/content-science" rel="external" target="_self"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">内容营销科学交互总控台</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">8</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/content/"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">内容营销科学 · 知识库总览</span></a>
<a class="jd-backlink-chip" href="/content/foundations/what-is-element"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">什么是要素</span></a>
<a class="jd-backlink-chip" href="/content/playbook/advanced-pitfalls"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">高阶反直觉技巧与 48 条避坑清单</span></a>
<a class="jd-backlink-chip" href="/content/playbook/roadmap-templates"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">90 天落地路线图与 13 张可复制表格模板</span></a>
<a class="jd-backlink-chip" href="/content/playbook/tools-methods"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">36 个内容方法与工具库</span></a>
<a class="jd-backlink-chip" href="/content/prompts/14-elements-prompts"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">P0–P15 全套要素拆解与生成提示词</span></a>
<a class="jd-backlink-chip" href="/content/prompts/guide"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">AI 拆解提示词总控与使用说明</span></a>
<a class="jd-backlink-chip" href="/content/workflow/case-walkthrough"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">串起 14 要素拆一条 48 秒片</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
