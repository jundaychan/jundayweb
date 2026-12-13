---
title: 要素字典 v1
description: 全站唯一的要素编号基准：涵盖 E01–E14 主表、F1–F6 效果链子要素、R1–R5 原子单元，以及全站统一的命名规则与口径裁决。
---

# 要素字典 v1

> 本页是整套知识库的**唯一要素命名与编号基准**。无论是人工拆片、拉表统计、要素入库，还是编写 AI 拆解提示词，所有要素 ID 与标准名称一律以本表为准。

本字典融合了两个互补维度：
- <strong>轴 1（专项入口）</strong>：14 要素沿全局 / 脚本 / 视觉三大通道切分，回答「做专项时从哪拆效率最高」；
- <strong>轴 2（内容对象）</strong>：按用户心理关口切分，并补全了传统视觉分类容易遗漏的 **F1–F6 效果链** 与 **R1–R5 原子单元**。跨层原理解析见 [要素的跨层性与二维矩阵](/content/elements/cross-layer-matrix)。

<div style="margin:24px 0;padding:22px 18px 18px;border-radius:16px;border:1px solid var(--vp-c-border);background:var(--vp-c-bg-elv);">
  <svg viewBox="0 0 820 278" role="img" aria-label="三维要素编码体系地图：E系列主表、F系列效果链与R系列原子单元" style="width:100%;height:auto;display:block;font-family:var(--jd-font-sans),sans-serif;">
    <text x="16" y="22" fill="var(--vp-c-text-3)" font-size="11" font-weight="700" letter-spacing="1.6" font-family="var(--jd-font-mono),monospace">ELEMENT TAXONOMY · E01–E14 + F1–F6 + R1–R5 三级编码体系</text>
    <!-- 第一层：E系列 -->
    <rect x="16" y="38" width="788" height="94" rx="12" fill="var(--jd-accent-soft)" stroke="var(--jd-accent)" stroke-opacity="0.5" />
    <text x="32" y="61" fill="var(--jd-accent)" font-size="12" font-weight="700" font-family="var(--jd-font-mono),monospace">E SERIES · 14 大核心要素（类 / 专项入口）</text>
    <rect x="32" y="72" width="218" height="48" rx="8" fill="var(--vp-c-bg-elv)" stroke="var(--jd-accent)" stroke-opacity="0.35" />
    <text x="44" y="92" fill="var(--jd-accent)" font-size="11.5" font-weight="700">全局 4 · E01–E04</text>
    <text x="44" y="110" fill="var(--vp-c-text-1)" font-size="12">需求 · 人群 · 类型 · 特征</text>
    <rect x="264" y="72" width="260" height="48" rx="8" fill="var(--vp-c-bg-elv)" stroke="var(--vp-c-yellow-1)" stroke-opacity="0.5" />
    <text x="276" y="92" fill="var(--vp-c-yellow-1)" font-size="11.5" font-weight="700">脚本 5 · E05–E09（说服链顺序）</text>
    <text x="276" y="110" fill="var(--vp-c-text-1)" font-size="12">痛点 · 场景 · 品类PK · USP · 权威</text>
    <rect x="538" y="72" width="250" height="48" rx="8" fill="var(--vp-c-bg-elv)" stroke="var(--vp-c-green-1)" stroke-opacity="0.45" />
    <text x="550" y="92" fill="var(--vp-c-green-1)" font-size="11.5" font-weight="700">视觉 5 · E10–E14（视觉确认链）</text>
    <text x="550" y="110" fill="var(--vp-c-text-1)" font-size="12">同框 · 超效 · 实验 · 动作 · 情绪</text>
    <!-- 第二层：F系列与R系列并排 -->
    <rect x="16" y="146" width="446" height="116" rx="12" fill="var(--vp-c-yellow-soft)" stroke="var(--vp-c-yellow-1)" stroke-opacity="0.55" />
    <text x="32" y="170" fill="var(--vp-c-yellow-1)" font-size="12" font-weight="700" font-family="var(--jd-font-mono),monospace">F SERIES · 效果链六环（F1–F6，补齐脚本层效果缺口）</text>
    <rect x="32" y="184" width="64" height="58" rx="7" fill="var(--vp-c-bg-elv)" stroke="var(--vp-c-divider)" />
    <text x="64" y="206" text-anchor="middle" fill="var(--jd-accent)" font-size="11.5" font-weight="700">F1</text>
    <text x="64" y="226" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">效果需求</text>
    <rect x="102" y="184" width="64" height="58" rx="7" fill="var(--vp-c-bg-elv)" stroke="var(--vp-c-divider)" />
    <text x="134" y="206" text-anchor="middle" fill="var(--jd-accent)" font-size="11.5" font-weight="700">F2 ★</text>
    <text x="134" y="226" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">效果承诺</text>
    <rect x="172" y="184" width="64" height="58" rx="7" fill="var(--vp-c-bg-elv)" stroke="var(--vp-c-divider)" />
    <text x="204" y="206" text-anchor="middle" fill="var(--jd-accent)" font-size="11.5" font-weight="700">F3 ★</text>
    <text x="204" y="226" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">效果词</text>
    <rect x="242" y="184" width="64" height="58" rx="7" fill="var(--vp-c-bg-elv)" stroke="var(--vp-c-divider)" />
    <text x="274" y="206" text-anchor="middle" fill="var(--vp-c-green-1)" font-size="11.5" font-weight="700">F4</text>
    <text x="274" y="226" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">效果镜头</text>
    <rect x="312" y="184" width="64" height="58" rx="7" fill="var(--vp-c-bg-elv)" stroke="var(--vp-c-divider)" />
    <text x="344" y="206" text-anchor="middle" fill="var(--vp-c-green-1)" font-size="11.5" font-weight="700">F5</text>
    <text x="344" y="226" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">效果证据</text>
    <rect x="382" y="184" width="64" height="58" rx="7" fill="var(--vp-c-bg-elv)" stroke="var(--vp-c-divider)" />
    <text x="414" y="206" text-anchor="middle" fill="var(--vp-c-yellow-1)" font-size="11.5" font-weight="700">F6 ★</text>
    <text x="414" y="226" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">效果暗示</text>
    <!-- 右侧：R系列 -->
    <rect x="476" y="146" width="328" height="116" rx="12" fill="var(--vp-c-green-soft)" stroke="var(--vp-c-green-1)" stroke-opacity="0.5" />
    <text x="492" y="170" fill="var(--vp-c-green-1)" font-size="12" font-weight="700" font-family="var(--jd-font-mono),monospace">R SERIES · 原子级统计单元（R1–R5）</text>
    <text x="492" y="196" fill="var(--vp-c-text-1)" font-size="12"><tspan font-weight="700">R1 句式</tspan> · <tspan font-weight="700">R2 词汇</tspan>（进句式库 / 词库）</text>
    <text x="492" y="218" fill="var(--vp-c-text-1)" font-size="12"><tspan font-weight="700">R3 单镜头</tspan> · <tspan font-weight="700">R4 单动作</tspan>（进分类镜头库）</text>
    <text x="492" y="240" fill="var(--vp-c-text-1)" font-size="12"><tspan font-weight="700">R5 BGM / 剪辑手法</tspan>（整片风格备注）</text>
  </svg>
</div>

---

## 一、14 要素主表（E01–E14）

> 脚本 5 要素按用户**说服链**排序（我有这个问题吗 → 什么时候遇到 → 为什么不用老办法 → 你凭什么更好 → 我凭什么信你）；视觉 5 要素按**眼睛确认顺序**排序。编号与全站路由一一严格对齐。

| ID | 要素 | 专项入口 | 可承载载体 | 内容对象（轴 2） | 颗粒度 | 主战结构段 | 提示词 | 沉淀库 | 详解 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **E01** | 需求 | 全局 | 脚本 + 视觉 | 为什么买 | 中间级 | 外壳（前 3–10s） | [P1](/content/prompts/14-elements-prompts) | 需求清单 | [需求要素](/content/elements/e01-demand) |
| **E02** | 人群 | 全局 | 脚本 + 视觉 | 谁在买 | 中间级 | 外壳（前 1–5s） | [P2](/content/prompts/14-elements-prompts) | [人群遍历表](/content/playbook/roadmap-templates) | [人群要素](/content/elements/e02-audience) |
| **E03** | 类型 | 全局 | 生产方式（整片属性） | 怎么呈现 | 分子级 | 整片 | [P3](/content/prompts/14-elements-prompts) | 外壳类型清单 | [类型要素](/content/elements/e03-type) |
| **E04** | 特征 | 全局 | 脚本 + 视觉 + 剪辑 + VO | 怎么呈现 | 分子级 | 整片 | [P4](/content/prompts/14-elements-prompts) | [句式库](/content/playbook/roadmap-templates) | [特征要素](/content/elements/e04-feature) |
| **E05** | 痛点 | 脚本 | 脚本 + 视觉 | 为什么买 | 中间级 | 外壳 或 内核前段 | [P6](/content/prompts/14-elements-prompts) | [痛点词库](/content/playbook/roadmap-templates) | [痛点要素](/content/elements/e05-pain-point) |
| **E06** | 场景 | 脚本 | 脚本 + 视觉 | 为什么买 | 中间级 | 外壳 + 内核 + 收尾 | [P8](/content/prompts/14-elements-prompts) | [时节场景年历库](/content/playbook/roadmap-templates) | [场景要素](/content/elements/e06-scenario) |
| **E07** | 品类 PK | 脚本 | 脚本 + 视觉 | 凭什么是我 | 中间级 | 接口 → 内核前段 | [P5](/content/prompts/14-elements-prompts) | [品类 PK 库](/content/playbook/roadmap-templates) | [品类 PK 要素](/content/elements/e07-category-pk) |
| **E08** | USP | 脚本 | 脚本为主 + 视觉可证 | 凭什么是我 | 分子级（1+3+N） | 内核主体 | [P7](/content/prompts/14-elements-prompts) | USP 清单 | [USP 要素](/content/elements/e08-usp) |
| **E09** | 权威 | 脚本 | **视觉为主** + 脚本 | 凭什么信 | 中间级 | 外壳 或 内核证明 | [P9](/content/prompts/14-elements-prompts) | [镜头库·权威类](/content/playbook/roadmap-templates) | [权威要素](/content/elements/e09-authority) |
| **E10** | 同框 | 视觉 | 纯视觉 | 怎么呈现 | 原子级 | 全片（第 1 帧起） | [P10](/content/prompts/14-elements-prompts) | [镜头库·同框类](/content/playbook/roadmap-templates) | [同框要素](/content/elements/e10-coframe) |
| **E11** | 超级效果 | 视觉 | 视觉（脚本效果见 F 链） | 有多好 | 分子级（6 步） | 外壳 或 内核高潮 | [P11](/content/prompts/14-elements-prompts) | [镜头库·超效类](/content/playbook/roadmap-templates) | [超级效果要素](/content/elements/e11-super-effect) |
| **E12** | 实验 | 视觉 | 视觉为主 + 脚本类比 | 有多好 / 凭什么信 | 中间级 | 内核证明段 | [P13](/content/prompts/14-elements-prompts) | [镜头库·实验类](/content/playbook/roadmap-templates) | [实验要素](/content/elements/e12-experiment) |
| **E13** | 符号动作 | 视觉 | 纯视觉 | 怎么呈现 | 原子级 | 外壳 + 效果展示 | [P12](/content/prompts/14-elements-prompts) | [镜头库·动作类](/content/playbook/roadmap-templates) | [符号动作要素](/content/elements/e13-signature-action) |
| **E14** | 情绪 | 视觉 | 脚本 + VO + 视觉 | 凭什么信（放大系数） | 中间级 | 外壳 + 全片 | [P14](/content/prompts/14-elements-prompts) | [镜头库·情绪类](/content/playbook/roadmap-templates) | [情绪要素](/content/elements/e14-emotion) |

**三点必读说明**：
- **专项入口 ≠ 要素归属**：例如 E09 权威虽归在脚本通道入口，但实际转化中一半以上靠「画面同框场地与背书」承载。拆解时务必检查「可承载载体」列的所有通道。
- **跨层提示词约束**：批量运行 AI 拆解时，请先阅读 [提示词总控指南](/content/prompts/guide) 中的跨层补充约束，避免只抓文案、漏抓画面。
- **原子与分子**：分子级要素（如 E03 类型、E04 特征、E08 USP、E11 超级效果）内部包含多个子零件，入库前必须继续往下拆到可统计的原子级。

---

## 二、效果链子要素（F1–F6）

「效果」是一个完整的内容对象，不是单一的视觉镜头。传统 14 要素只覆盖了视觉呈现与基础需求（F1 / F4 / F5），因此本字典专门补齐 **F2 效果承诺、F3 效果词、F6 效果暗示**，拆解和入库时与 E 系列享有同等地位。

<div style="margin:20px 0;padding:18px;border-radius:14px;border:1px solid var(--vp-c-border);background:var(--vp-c-bg-soft);">
  <svg viewBox="0 0 820 124" role="img" aria-label="效果链六环闭环图：从效果需求到承诺、效果词、镜头、证据与暗示" style="width:100%;height:auto;display:block;font-family:var(--jd-font-sans),sans-serif;">
    <g>
      <rect x="10" y="20" width="116" height="84" rx="10" fill="var(--vp-c-bg-elv)" stroke="var(--vp-c-border)" />
      <text x="68" y="42" text-anchor="middle" fill="var(--jd-accent)" font-size="11.5" font-weight="700" font-family="var(--jd-font-mono),monospace">F1 · 对应 E01</text>
      <text x="68" y="64" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="13.5" font-weight="700">效果需求</text>
      <text x="68" y="86" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">用户想要什么结果</text>
      <path d="M130 62 L142 62" stroke="var(--vp-c-text-3)" stroke-width="1.4" />
      <polygon points="142,58 148,62 142,66" fill="var(--vp-c-text-3)" />
      <rect x="148" y="20" width="116" height="84" rx="10" fill="var(--jd-accent-soft)" stroke="var(--jd-accent)" stroke-opacity="0.55" />
      <text x="206" y="42" text-anchor="middle" fill="var(--jd-accent)" font-size="11.5" font-weight="700" font-family="var(--jd-font-mono),monospace">F2 · 新增</text>
      <text x="206" y="64" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="13.5" font-weight="700">效果承诺</text>
      <text x="206" y="86" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">形容词数字化句式</text>
      <path d="M268 62 L280 62" stroke="var(--vp-c-text-3)" stroke-width="1.4" />
      <polygon points="280,58 286,62 280,66" fill="var(--vp-c-text-3)" />
      <rect x="286" y="20" width="116" height="84" rx="10" fill="var(--jd-accent-soft)" stroke="var(--jd-accent)" stroke-opacity="0.55" />
      <text x="344" y="42" text-anchor="middle" fill="var(--jd-accent)" font-size="11.5" font-weight="700" font-family="var(--jd-font-mono),monospace">F3 · 新增</text>
      <text x="344" y="64" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="13.5" font-weight="700">效果词</text>
      <text x="344" y="86" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">形容词名词化词库</text>
      <path d="M406 62 L418 62" stroke="var(--vp-c-text-3)" stroke-width="1.4" />
      <polygon points="418,58 424,62 418,66" fill="var(--vp-c-text-3)" />
      <rect x="424" y="20" width="116" height="84" rx="10" fill="var(--vp-c-green-soft)" stroke="var(--vp-c-green-1)" stroke-opacity="0.5" />
      <text x="482" y="42" text-anchor="middle" fill="var(--vp-c-green-1)" font-size="11.5" font-weight="700" font-family="var(--jd-font-mono),monospace">F4 · 对应 E11</text>
      <text x="482" y="64" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="13.5" font-weight="700">效果镜头</text>
      <text x="482" y="86" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">99→101 超级效果</text>
      <path d="M544 62 L556 62" stroke="var(--vp-c-text-3)" stroke-width="1.4" />
      <polygon points="556,58 562,62 556,66" fill="var(--vp-c-text-3)" />
      <rect x="562" y="20" width="116" height="84" rx="10" fill="var(--vp-c-green-soft)" stroke="var(--vp-c-green-1)" stroke-opacity="0.5" />
      <text x="620" y="42" text-anchor="middle" fill="var(--vp-c-green-1)" font-size="11.5" font-weight="700" font-family="var(--jd-font-mono),monospace">F5 · 对应 E12</text>
      <text x="620" y="64" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="13.5" font-weight="700">效果证据</text>
      <text x="620" y="86" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">可视对比与实验</text>
      <path d="M682 62 L694 62" stroke="var(--vp-c-text-3)" stroke-width="1.4" />
      <polygon points="694,58 700,62 694,66" fill="var(--vp-c-text-3)" />
      <rect x="700" y="20" width="110" height="84" rx="10" fill="var(--vp-c-yellow-soft)" stroke="var(--vp-c-yellow-1)" stroke-opacity="0.6" />
      <text x="755" y="42" text-anchor="middle" fill="var(--vp-c-yellow-1)" font-size="11.5" font-weight="700" font-family="var(--jd-font-mono),monospace">F6 · 新增</text>
      <text x="755" y="64" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="13.5" font-weight="700">效果暗示</text>
      <text x="755" y="86" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">旁证 / 氛围暗示</text>
    </g>
  </svg>
</div>

| ID | 效果链环节 | 核心载体 | 对应 E 系列 | 常用工具 | 沉淀目标 |
| --- | --- | --- | --- | --- | --- |
| **F1** | 效果需求 | 脚本 / 视觉 | = E01 需求 | 需求专项 | 需求清单 |
| **F2** | 效果承诺 | 脚本 | 新增补位 | 形容词数字化 | [句式库](/content/playbook/roadmap-templates) |
| **F3** | 效果词 | 脚本·词汇 | 新增补位 | 形容词名词化 | [效果词库](/content/playbook/roadmap-templates) |
| **F4** | 效果镜头 | 视觉 | = E11 超级效果 | 99→101 / 超效流程分解法 | [镜头库·超效类](/content/playbook/roadmap-templates) |
| **F5** | 效果证据 | 视觉 | = E12 实验 | 描述可视法 | [镜头库·实验类](/content/playbook/roadmap-templates) |
| **F6** | 效果暗示 | 视觉 / 脚本 | 新增补位 | 隐喻与侧面反衬 | [镜头库](/content/playbook/roadmap-templates) |

完整论证与「承诺 ↔ 兑现一致性诊断」见 [要素的跨层性与二维矩阵](/content/elements/cross-layer-matrix)。

---

## 三、原子级单元（R1–R5，可直接统计频率）

要让 AI 准确数出频率、避免同义分散，拆解的终点必须落到以下五类原子单元：

| ID | 原子单元 | 来源要素 | 沉淀目标 |
| --- | --- | --- | --- |
| **R1** | 句式 | E04 特征 / 外壳金句 / F2 效果承诺 | [句式库](/content/playbook/roadmap-templates) |
| **R2** | 词汇 | E04 特征 / E05 痛点 / F3 效果词 | [三库（效果/痛点/PK 词库）](/content/playbook/roadmap-templates) |
| **R3** | 单个镜头 | E10 同框 / E11 超级效果 / E12 实验 / E14 情绪 | [分类镜头素材库](/content/playbook/roadmap-templates) |
| **R4** | 单个动作 | E13 符号动作 | [镜头库·使用动作类](/content/playbook/roadmap-templates) |
| **R5** | BGM / 剪辑手法 | E04 特征 | [镜头库（风格备注列）](/content/playbook/roadmap-templates) |

---

## 四、命名规则与全站统一口径

### 4.1 三条命名铁律
1. **要素名唯一化**：只使用本字典的标准名称。拆解中遇到的同义说法全部记入命名词表的「同义变体」列，防止统计频率被拆散。
2. **专项名细到不可再分**：采用 `[位置/阶段] + [要素] + [子维度] + 专项` 格式（例如：`外壳脚本金句专项`、`隐性痛点挖掘专项`），详见 [内容制作流程 SOP](/content/workflow/production-sop)。
3. **评级唯一口径**：全站采用**两步评级法**（权重公式初评 → 人工复核 5 项主观标准 → 投放测新最终裁决），详见 [要素评级权重与拆解逻辑](/content/elements/rating-and-weights)。

### 4.2 全站关键口径裁决汇总

| 易产生分歧的口径 | 全站统一裁决 |
| --- | --- |
| <strong>S 级怎么判？</strong> | 不单靠公式也不单靠拍脑袋：**公式初评 + 人工复核 + 测新裁决**。 |
| <strong>权重公式里的系数固定吗？</strong> | `0.35 / 0.30 / 0.20 / 0.15` 是初始值；单次统计内保持不变，首次试点后用真实投放测新结果回校。 |
| **可重复的量化阈值** | 「10 条中出现 ≥ 6 条」与 `f ≥ 0.6` 为同一条件，全站统一写作 `f ≥ 0.6`。 |
| <strong>三库（词库）何时建？</strong> | **1→10 内核跑通后再建完整词库**；0→1 阶段只做金句频率表与核心句式库，避免过早重工程。 |
| <strong>「Live」指什么？</strong> | 指小红书 / 抖音上的 <strong>Live 图（实况图）</strong>，不是直播间切片。 |
| <strong>场景放在收尾算浪费权重吗？</strong> | <strong>不算。</strong> 场景放开头管时间关联，放中间管代入，放收尾管「现在就下单」的促单理由，各司其职。 |

---

## 相关阅读
- [20 对易混要素边界裁决表](/content/overview/boundaries)
- [要素的跨层性与二维矩阵](/content/elements/cross-layer-matrix)
- [要素评级权重与拆解逻辑](/content/elements/rating-and-weights)
- [14 要素拆解提示词](/content/prompts/14-elements-prompts)
- [90 天路线图与可复制模板](/content/playbook/roadmap-templates)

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
<a class="jd-backlink-chip" href="/content/elements/cross-layer-matrix"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">必读进阶：要素的跨层性与二维矩阵</span></a>
<a class="jd-backlink-chip" href="/content/prompts/14-elements-prompts"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">P0–P15 全套要素拆解与生成提示词</span></a>
<a class="jd-backlink-chip" href="/content/elements/e01-demand"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">01 需求：用户掏钱的那个原点理由</span></a>
<a class="jd-backlink-chip" href="/content/playbook/roadmap-templates"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">90 天落地路线图与 13 张可复制表格模板</span></a>
<a class="jd-backlink-chip" href="/content/elements/e02-audience"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">02 人群：隔着屏幕喊出一个人的名字</span></a>
<a class="jd-backlink-chip" href="/content/elements/e03-type"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">03 类型：按生产方式划分的落地桥梁</span></a>
<a class="jd-backlink-chip" href="/content/elements/e04-feature"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">04 特征：一眼认出来的显性组合与金句引擎</span></a>
<a class="jd-backlink-chip" href="/content/elements/e05-pain-point"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">05 痛点：水面下的认知边界与痛点原理法</span></a>
<a class="jd-backlink-chip" href="/content/elements/e06-scenario"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">06 场景：三类时间尺度、三位置分工与时节年历</span></a>
<a class="jd-backlink-chip" href="/content/elements/e07-category-pk"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">07 品类 PK：比解法不比品牌的先破后立术</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">8</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/content/"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">内容营销科学 · 知识库总览</span></a>
<a class="jd-backlink-chip" href="/content/foundations/specialized-thinking"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">专项思维</span></a>
<a class="jd-backlink-chip" href="/content/foundations/what-is-element"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">什么是要素</span></a>
<a class="jd-backlink-chip" href="/content/foundations/why-science"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">为什么要做内容科学</span></a>
<a class="jd-backlink-chip" href="/content/overview/boundaries"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">20 对易混要素边界裁决表</span></a>
<a class="jd-backlink-chip" href="/content/overview/quick-card"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">一页速查卡</span></a>
<a class="jd-backlink-chip" href="/content/overview/system-map"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">核心概述与体系全貌</span></a>
<a class="jd-backlink-chip" href="/content/playbook/glossary"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">78 条行业黑话与内部术语词典</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->

---

**阅读导航** — [← 上一篇：核心概述与体系全貌](/content/overview/system-map) · [下一篇：20 对易混要素边界裁决表 →](/content/overview/boundaries) · [返回交互总控台](/content-science)
