---
title: 90 天落地路线图与 13 张可复制表格模板
description: 从 Day 0 共识语言到 Day 90 飞轮成型的三阶段落地甘特图、分阶段验收标准，以及全部 13 张可直接复制到飞书、Notion 与 Excel 的实战表格模板。
---

# 90 天落地路线图与 13 张可复制表格模板

> 看懂一套方法只需要两小时，真正长进团队肌肉里需要 90 天。本篇前半部分给出可直接当季度 OKR 用的 **Day 0 → Day 90 落地路线图与验收线**，后半部分汇总全流程 **13 张标准 Markdown 表格模板**，复制粘贴进飞书文档、Notion 或 Excel 即可开工。

---

## 一、90 天三阶段甘特与里程碑全景图

<div style="margin: 24px 0; padding: 18px 16px; border: 1px solid var(--jd-border); border-radius: 12px; background: var(--jd-surface-soft); overflow-x: auto;">
  <svg viewBox="0 0 880 350" style="width: 100%; max-width: 880px; height: auto; display: block; margin: 0 auto;" role="img" aria-label="90天落地路线图三阶段甘特与里程碑图">
    <text x="16" y="24" font-size="14" font-weight="700" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">内容科学 90 天团队落地甘特图与里程碑验收线</text>
    <text x="16" y="42" font-size="11" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">前置共识语言 → 摸清自己 → 双外壳测新 → 叠壳补强与裂变放大（默认已跑通 0→1 内核；新品请把需求/人群与硬广测前置）</text>

    <!-- 时间刻度头 -->
    <rect x="190" y="56" width="674" height="24" rx="5" fill="var(--jd-surface)" stroke="var(--jd-border)" />
    <text x="206" y="72" font-size="10" font-weight="700" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-mono)">Day 0</text>
    <text x="315" y="72" font-size="10" font-weight="700" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-mono)">Day 15</text>
    <text x="425" y="72" font-size="10" font-weight="700" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-mono)">Day 30</text>
    <text x="535" y="72" font-size="10" font-weight="700" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-mono)">Day 45</text>
    <text x="645" y="72" font-size="10" font-weight="700" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-mono)">Day 60</text>
    <text x="748" y="72" font-size="10" font-weight="700" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-mono)">Day 75</text>
    <text x="822" y="72" font-size="10" font-weight="700" fill="var(--jd-accent)" font-family="var(--jd-font-mono)">Day 90</text>

    <!-- 纵向参考虚线 -->
    <line x1="330" y1="80" x2="330" y2="270" stroke="var(--jd-border)" stroke-dasharray="3,3" />
    <line x1="440" y1="80" x2="440" y2="270" stroke="var(--jd-border)" stroke-dasharray="3,3" />
    <line x1="550" y1="80" x2="550" y2="270" stroke="var(--jd-border)" stroke-dasharray="3,3" />
    <line x1="660" y1="80" x2="660" y2="270" stroke="var(--jd-border)" stroke-dasharray="3,3" />
    <line x1="770" y1="80" x2="770" y2="270" stroke="var(--jd-border)" stroke-dasharray="3,3" />

    <!-- 行标签 + 甘特条 -->
    <!-- Track 0 -->
    <text x="16" y="106" font-size="10.5" font-weight="700" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">前置 · 共识语言会</text>
    <rect x="196" y="90" width="54" height="22" rx="4" fill="var(--jd-ink)" />
    <text x="223" y="105" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--jd-bg)" font-family="var(--jd-font-sans)">2–3h</text>
    <text x="258" y="105" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">拆近 30 天爆款 → 产出《共识语言表》</text>

    <!-- Track 1: 阶段一 Day 1-30 -->
    <text x="16" y="142" font-size="10.5" font-weight="700" fill="var(--jd-accent)" font-family="var(--jd-font-sans)">阶段一 · 摸清自己</text>
    <rect x="220" y="126" width="220" height="24" rx="5" fill="var(--jd-accent)" />
    <text x="330" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">B4 自家 90 天归因 + 需求/人群基建</text>

    <!-- Track 2: 阶段二 Day 15-45 -->
    <text x="16" y="178" font-size="10.5" font-weight="700" fill="var(--jd-amber)" font-family="var(--jd-font-sans)">阶段二 · 双外壳测新</text>
    <rect x="330" y="162" width="220" height="24" rx="5" fill="var(--jd-amber)" />
    <text x="440" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">外壳视觉 + 外壳金句（必做）+ 首轮测新</text>

    <!-- Track 3: 阶段三A Day 45-75 -->
    <text x="16" y="214" font-size="10.5" font-weight="700" fill="var(--jd-green)" font-family="var(--jd-font-sans)">阶段三 · 叠壳与补强</text>
    <rect x="550" y="198" width="220" height="24" rx="5" fill="var(--jd-green)" />
    <text x="660" y="214" text-anchor="middle" font-size="10" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">叠壳（S+S）+ 按缺口补强内核 1–2 项</text>

    <!-- Track 4: 阶段三B Day 60-90 -->
    <text x="16" y="250" font-size="10.5" font-weight="700" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">阶段三 · 年历与裂变</text>
    <rect x="660" y="234" width="204" height="24" rx="5" fill="var(--jd-accent)" />
    <text x="762" y="250" text-anchor="middle" font-size="10" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">12 月场景年历库 + 乘法裂变放大</text>

    <!-- 底部里程碑卡片 -->
    <rect x="16" y="280" width="160" height="58" rx="7" fill="var(--jd-surface)" stroke="var(--jd-border-strong)" />
    <text x="26" y="298" font-size="10" font-weight="700" fill="var(--jd-ink)" font-family="var(--jd-font-mono)">Day 0 里程碑</text>
    <text x="26" y="314" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">《共识语言表》统一命名</text>
    <text x="26" y="328" font-size="9" fill="var(--jd-ink-muted)" font-family="var(--jd-font-sans)">全员同片同词</text>

    <rect x="188" y="280" width="160" height="58" rx="7" fill="var(--jd-surface)" stroke="var(--jd-accent)" />
    <text x="198" y="298" font-size="10" font-weight="700" fill="var(--jd-accent)" font-family="var(--jd-font-mono)">Day 30 里程碑</text>
    <text x="198" y="314" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">有效要素清单 + 镜头库 v1</text>
    <text x="198" y="328" font-size="9" fill="var(--jd-ink-muted)" font-family="var(--jd-font-sans)">说清上条爆款哪 3 个要素</text>

    <rect x="360" y="280" width="160" height="58" rx="7" fill="var(--jd-surface)" stroke="var(--jd-amber)" />
    <text x="370" y="298" font-size="10" font-weight="700" fill="var(--jd-amber)" font-family="var(--jd-font-mono)">Day 45 里程碑</text>
    <text x="370" y="314" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">句式库 v1 + 首轮测新结果</text>
    <text x="370" y="328" font-size="9" fill="var(--jd-ink-muted)" font-family="var(--jd-font-sans)">跑出 ≥1 个有效新外壳</text>

    <rect x="532" y="280" width="160" height="58" rx="7" fill="var(--jd-surface)" stroke="var(--jd-green)" />
    <text x="542" y="298" font-size="10" font-weight="700" fill="var(--jd-green)" font-family="var(--jd-font-mono)">Day 60 里程碑</text>
    <text x="542" y="314" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">≥2 个 S 级要素入库</text>
    <text x="542" y="328" font-size="9" fill="var(--jd-ink-muted)" font-family="var(--jd-font-sans)">完成 ≥1 项核心内核补强</text>

    <rect x="704" y="280" width="160" height="58" rx="7" fill="var(--jd-accent-soft)" stroke="var(--jd-accent)" stroke-width="1.5" />
    <text x="714" y="298" font-size="10" font-weight="700" fill="var(--jd-accent)" font-family="var(--jd-font-mono)">Day 90 终极验收</text>
    <text x="714" y="314" font-size="9.5" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">年历库 + S×N 裂变放大</text>
    <text x="714" y="328" font-size="9" font-weight="600" fill="var(--jd-accent)" font-family="var(--jd-font-sans)">人人 3 分钟完成四分法归因</text>
  </svg>
</div>

---

## 二、分阶段行动与验收细则

### 前置 · Day 0：2–3 小时共识语言会
拉出自家近 30 天按消耗排序的 Top 20% 爆款与 Bottom 50% 平庸素材，全员借助 [P0 总控提示词](/content/prompts/14-elements-prompts#p0-总控提示词一次跑全-14-个要素) 逐条过一遍，找出只在爆款组高频出现的要素，统一短名称呼并填入下方的**表 6《共识语言表》**。验收线：任意两位成员看同一条素材，叫出的要素名完全一致。

### 阶段一 · Day 1–30：摸清自己（零对标成本最高优）
- **核心专项（最高优）**：运行 [B4 自家素材归因专项](/content/prompts/batch-prompts#b4-自家素材归因专项提示词拆自己最高优)，对近 90 天全部自家素材做对比拆解，交付《自家有效要素清单》《镜头素材库 v1》与《当前缺口清单》。
- **并行基建**：启动 [P1 需求专项](/content/prompts/14-elements-prompts#p1-需求专项提示词只看前-310-秒) 与 [P2 人群专项](/content/prompts/14-elements-prompts#p2-人群专项提示词)（若处于新品 0→1 GTM 期，这两项拉至最高优并配合硬广验证）。

### 阶段二 · Day 15–45：两个必做的高 EV 外壳专项 + 首轮测新
- **外壳视觉类型专项（必做）**：用 `P3 + P10` 要素化对标 5 家+ × Top 20（100+ 素材），**只看前 1–3 秒画面**，命名到可检索颗粒度，产出《外壳视觉类型频率表》与 Top 5 待测外壳。
- **外壳脚本金句专项（必做）**：用 `P4` 只拆金句并强制拆成「句式 + 词汇」，产出《金句频率表》与《句式库 v1》（若已进入 1→10 / 10→100 阶段，同步沉淀《词汇库 v1》；若仍在 0→1 期，词汇库延后至内核跑通后建）。
- **首轮测新（Day 30–45）**：用 `P15` 生成 `5 条测新 + 1 条对照组`（ABCD 结构），跑完用 `B5` 复盘，至少验证出 1 个 S/A 级外壳。

### 阶段三 · Day 45–90：叠壳、内核补强与年历裂变
- **叠壳专项（Day 45–75）**：手握 ≥2 个 S 级外壳后，测试 `A 壳 + B 壳` 叠加剪辑。
- **内核定向补强（Day 45–75）**：对照《当前缺口清单》挑 1–2 项直击短板——卖点平庸做 `P7 USP`、旧方案说不清做 `P5 品类 PK`、无共鸣做 `P6 痛点原理法`、**用户不信优先做 `P13 描述可视法/随手小实验`**（教育与服务类目高 EV 蓝海富矿）、缺背书做 `P9 免费权威`。
- **场景年历与裂变放大（Day 60–90）**：填满全年 12 个月《时节场景年历库》；全面执行「S 级要素裂变优先级 > 盲目测新」，通过要素乘法、归纳演绎与叠壳跑起内容飞轮。

### 分阶段专项配置与三条贯穿铁律

| 项目所处阶段 | 核心目标 | 建议主攻专项 |
| --- | --- | --- |
| **新品 GTM（0→1）** | 验证策略能卖 | 需求、人群、场景、USP、最小内核硬广 |
| **增长期（1→10）** | 单点放大放量 | 双外壳必做专项、内核打磨、剪辑测新与裂变 |
| **稳定期（10→100）** | 多点开花矩阵 | 叠壳、外壳细分、特征/词库、权威升级（明星/实拍/混剪） |
| **衰退期** | 刷新权重破局 | 全专项重检 + 二代 USP 开发 |

> **贯穿 90 天的三条铁律**：① 对标优秀且充足（5 家+、100+ 样本）；② 控制变量，用已验证要素测新；③ 高等级要素验证通过后，优先裂变放大——单专项没跑通前绝不盲目铺开一堆专项。**终极验收**：任抽一条跑不动的片给任何团队成员，3 分钟内能说出「数量/权重/分数/组合哪类问题」+「下一轮具体改哪一个镜头/句子」。

---

## 三、13 张可直接复制的实战表格模板

> 以下全部为标准 Markdown 表格，可直接全选复制到飞书文档、Notion、腾讯文档或 Excel 中使用。

### 表 1 · 专项拆解统计表（阶段 3–4 核心表）

> 填表纪律：只填当前专项那一个要素；「具体内容」必须逐字引用；每条素材占一行，没有填「无」，绝不跳行。

| 序号 | 品牌/账号 | 视频链接 | 发布时间 | 消耗排名 | 点赞 | 归一化命名 | 具体内容（逐字原句/原画面） | 句式 | 词汇 | 起始秒 | 结束秒 | 结构段 | 载体 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | | | | | | | 外壳 | 脚本 |
| 2 | | | | | | | | | | | | 接口 | 视觉 |

### 表 1b · 命名词表（配合表 1 归一化使用）

| 归一化命名 | 一句话定义 | 同义变体（拆解中遇到的各种表述） |
| --- | --- | --- |
| | | |

### 表 2 · 要素频率与公式评级表（阶段 4 再决策）

> 计算公式：`f = 出现条数 / 总条数`；`P = 1.0 (≤3s) / 0.8 (3–10s) / 0.4 (10–30s) / 0.1 (>30s)`；`b = 覆盖品牌数 / 总品牌数`；`c = 命中素材中消耗 Top20% 占比`；`W = 0.35f + 0.30P + 0.20b + 0.15c`。初评：`W≥0.75 且 f≥0.6 且 b≥0.6 → S`，`W≥0.55 → A`，`W≥0.35 → B`，其余 `C`；近 30 天出现占比低于近 90 天均值 50% 标「衰退中」。首次试点后用实投结果回校系数。

| 归一化命名 | 出现条数 | 总条数 | f 频率 | 平均起始秒 | P 位置分 | 覆盖品牌数 | b 普适度 | Top20% 占比 c | W 权重分 | 建议评级 | 衰退预警 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | | | | |

### 表 3 · 测新排期与结果回填表（阶段 7 测新）

> 填表纪律：必须设对照组 `T0`；每条新变量严格等于 1；B 段接口全程锁死。

| 编号 | A 段（1–3s · 测新位） | B 段（3–10s · S 级接口固定） | C 段（10–30s · 已验证内核） | D 段（30s+ · 已验证收尾） | 唯一变量 | 排期日期 |
| --- | --- | --- | --- | --- | --- | --- |
| **T0（对照）** | 已验证旧要素 | S 级验证片段 | 已验证内核 | 已验证收尾 | 无（基准） | |
| T1 | 候选 ① | 同上 | 同上 | 同上 | A 段 = 候选 ① | |
| T2 | 候选 ② | 同上 | 同上 | 同上 | A 段 = 候选 ② | |
| T3 | 候选 ③ | 同上 | 同上 | 同上 | A 段 = 候选 ③ | |
| T4 | 候选 ④ | 同上 | 同上 | 同上 | A 段 = 候选 ④ | |
| T5 | 候选 ⑤ | 同上 | 同上 | 同上 | A 段 = 候选 ⑤ | |

**投放结果回填：**

| 编号 | 消耗金额 | 转化 / 问价 | ROI | 3s 完播率 | 消耗周期 | vs 对照组 | 最终评级 | 资产处置 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T0 | | | | | | — | 基准 | — |
| T1 | | | | | | +__% | S / A / B / C | 入库裂变 / 打磨 / 淘汰 |

### 表 4 · 复盘归因表（阶段 8 复盘）

**4a · 先排除 6 项非内容变量（复盘前勾选）：**

```text
[ ] 直播间承接 / 落地页是否正常
[ ] 投放时段与出价设置是否异常
[ ] 同行出价成本是否显著走高
[ ] 同行客单价是否远低于我方
[ ] 预算放量节奏是否发生突变
[ ] 所套外壳时效性是否已过期（如拉取的是 90 天前老爆款）
结论：本轮差异主要来自  [ ] 内容要素  [ ] 非内容变量  [ ] 混合因素
```

**4b · 四分法逐条诊断：**

| 编号 | 数据表现 | 问题类型（数量/权重/分数/组合） | 具体判断依据 | 下一轮可执行动作 |
| --- | --- | --- | --- | --- |
| T1 | | | | |

### 表 5 · 时节场景年历库（一次做功，年年复用）

| 月份 | 时节关键词 | 高频爆款句式 | 参考素材链接 | 历史消耗 | 对应人群 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 月 | 期末 / 寒假前 / 元旦 | | | | | |
| 2 月 | 春节 / 开学季 | | | | | |
| 3 月 | 开学 / 春季 / 女神节 | | | | | |
| 4 月 | 清明 / 春游踏青 | | | | | |
| 5 月 | 五一 / 母亲节 / 中考倒计时 | | | | | |
| 6 月 | 618 / 高考 / 端午 / 暑假前 | | | | | |
| 7 月 | 暑假 / 录取季 | | | | | |
| 8 月 | 暑假尾声 / 七夕 / 开学前 | | | | | |
| 9 月 | 开学季 / 教师节 / 摸底考 | | | | | |
| 10 月 | 国庆 / 期中备考 | | | | | |
| 11 月 | 双 11 / 立冬换季 | | | | | |
| 12 月 | 双 12 / 圣诞 / 期末 / 跨年 | | | | | |

### 表 6 · 团队共识语言表（Day 0 产出）

| 统一短名字 | 一句话定义 | 我方典型样例链接 | 适用结构段 | 当前评级 |
| --- | --- | --- | --- | --- |
| 例：黑板大字报开场 | 黑板 + 黄底黑字成绩数字做前 3s 外壳 | 填自家链接 | A 段 | S |
| | | | | |

### 表 7 · 镜头素材库 11 大标准仓

| 分类 | 镜头具体描述 | 文件编号 / 链接 | 来源（自家/公域） | 验证状态 | 可复用于 |
| --- | --- | --- | --- | --- | --- |
| 同框类 | | | | 已验证 / 待验证 | |
| 超效类 | | | | | |
| 使用动作类 | | | | | |
| 实验类 | | | | | |
| 情绪类 | | | | | |
| USP 类 | | | | | |
| 支撑/辅助卖点类 | | | | | |
| 痛点类 | | | | | |
| 品类 PK 类 | | | | | |
| 权威类 | | | | | |
| 对比类 | | | | | |

### 表 8 · 三大词库（效果词 / 痛点词 / 品类 PK 词）

**8a · 效果词库**

| 原抽象形容词 | 名词化 / 数字化表达 | 来源素材 | 验证状态 | 可跨品类 |
| --- | --- | --- | --- | --- |
| 结块 | 苍蝇腿 | | 已验证 | 否 |
| 晕妆 | 熊猫眼 | | 已验证 | 否 |
| 快 | 48 秒 vs 18 分钟 | | 待验证 | 是 |

**8b · 痛点词库**

| 痛点（用户大白话） | 显性 / 隐性 | 原始原句 | 公域 / 本品类 | 来源素材 |
| --- | --- | --- | --- | --- |
| | | | | |

**8c · 品类 PK 词库**

| PK 对象 | 路径①②③④ | 够大(1-5) | 够痛(1-5) | 够相关(1-5) | AABB 可用表达 | 验证状态 |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

### 表 9 · 跨品类句式库

| 句式模板（【X】【Y】占位） | 典型填充词 | 来源品类 | 可跨品类迁移 | 首次出现时间 | 衰退状态 | 验证状态 |
| --- | --- | --- | --- | --- | --- | --- |
| 今年不流行【X】了，现在都用这种【Y】 | X=涂防晒，Y=三效合一 | 美妆 | 是 | 2025 | 观察中 | S |
| 不是【表面归因】，是【深层原理】 | | 通用 | 是 | | 长期有效 | S |
| 我家【对象】【数字A】、【数字B】，你敢信吗？ | | 教育 | 是 | | 观察中 | A |

### 表 10 · 人群标签遍历表（挖蓝海机会人群）

| 大标签 | 小标签穷举 | 与本品类关系 | 对标是否已覆盖 | 机会等级 |
| --- | --- | --- | --- | --- |
| 学段 | 小学低 / 小学高 / 初一初二 / 初三 / 高一高二 / 高三 | | | |
| 成绩带 | 垫底(&lt;40) / 中下(40–70) / 中游(70–90) / 优等(90+) | | | |
| 偏科结构 | 全科差 / 理科差文科好 / 文科差理科好 / 单科拖后腿 | | | |
| 家庭角色 | 妈妈 / 爸爸 / 祖辈带娃 / 单亲 | | | |
| 消费经历 | 没报过班 / 线下班 / 网课 / 一对一 | | | |
| 地域 | 一线 / 新一线 / 县城 / 乡镇 | | | |
| 辅导能力 | 能辅导 / 辅导不动 / 完全辅导不了 | | | |
| 孩子状态 | 想学学不会 / 不想学 / 沉迷手机 / 自卑放弃 | | | |

> 切换品类时只需替换左列大标签（如美妆可换为：脸型 / 妆容类型 / 肤质油干 / 肤色 / 年龄 / 圈层 / 地域 / 痛点特征）。

### 表 11 · 要素组合矩阵（发掘乘法放大机会）

| 要素 A | 要素 B | 共现条数（≥5） | 平均消耗排名 | 组合类型（外×内 / 外×外 / 内×内） | 是否 S×S | 可执行组合说明 |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

**未被尝试的高潜组合（双方评级 ≥A 且共现 = 0）：**

| 要素 A | 要素 B | 预期价值 | 下轮测新组合方案 |
| --- | --- | --- | --- |
| | | | |

### 表 12 · 出街前最后检查清单（建议打印贴在剪辑位旁）

```text
【1. 效果链一致性】承诺的效果，画面兑现了吗？
[ ] ② 效果承诺（脚本说了做到什么）：__________
[ ] ③ 效果词（是否完成名词化 / 数字化）：__________
[ ] ④ 效果镜头（画面演出来了吗）：__________
[ ] ⑤ 效果证据（有没有随手小实验或真实证据）：__________
判定：
  - 只有②③没④⑤ → 纯口头承诺，补小实验或补笃定情绪
  - 只有④⑤没②③ → 观众看不懂演什么，补一句清晰承诺
  - ②③与④⑤落差大 → 降承诺 或 升级镜头
  - 齐备且对齐 → 通过

【2. 信任三路径】至少命中 1 项
[ ] 形容词名词化 / 数字化
[ ] 视觉实验（含随手小实验）
[ ] 笃定情绪

【3. 位置与接口】
[ ] 主需求出现在前 3–10 秒
[ ] 人群线索出现在前 5 秒
[ ] 本轮测新要素放在 A 段最前
[ ] B 段接口采用 S 级已验证片段固定

【4. 密度与控制变量】
[ ] 前 10 秒至少落地 3 个可命名要素
[ ] 本条只含 1 个新变量，其余零件全来自已验证库

【5. 视听细节与红线】
[ ] BGM 从副歌来临前约 3 秒起
[ ] 同框符合 45° 仰角（不过高、不过低）
[ ] 字幕与已验证风格一致；未「抄到 78%」丢掉关键搭档要素
```

### 表 13 · 团队单人单专项分工表

| 负责人 | 认领要素 / 专项 | 当前阶段 | 对标已锁 | 100+ 已拉 | 统计完成 | 决策完成 | 测新完成 | 复盘完成 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 成员 A | 需求 / 人群 / 类型 / 特征 / 品类 PK | | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| 成员 B | 痛点 / USP / 场景 / 权威 / 同框 | | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| 成员 C | 超效 / 符号动作 / 实验 / 情绪 | | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |

---

## 延伸阅读

- 上一篇：[高阶反直觉技巧与 48 条避坑清单](/content/playbook/advanced-pitfalls)
- 实战流程：[新品专项顺序与卡关诊断](/content/workflow/new-product-order) ｜ [内容制作流程 SOP](/content/workflow/production-sop)
- AI 提效：[P0–P15 全套要素提示词](/content/prompts/14-elements-prompts) ｜ [B1–B5 批量提示词与实战验证](/content/prompts/batch-prompts)
- 类目案例：[定制歌曲](/content/cases/custom-song) ｜ [定制冰箱贴](/content/cases/custom-magnet) ｜ [医美医院 IP](/content/cases/medical-aesthetics) ｜ [礼物赛道拆解](/content/cases/gift-teardown)
