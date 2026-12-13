---
title: 要素乘法模型
description: 三大模型最底层的心法：看懂打分连乘（A/B/C/D 四组倍数对比）与组合裂变（12 条与 36 种矩阵），理解先做配件再组装的流水线打法与四类要素问题诊断。
---

# 要素乘法模型

> **15 秒速读**：[要素金字塔 2.0](/content/foundations/pyramid-model) 讲要素分几层，[外壳内核模型](/content/foundations/shell-core-model) 讲每段管什么，这一篇是整套体系最底层的数学直觉：<strong>要素之间怎么相互作用、怎么组合裂变出持续爆款。</strong>

<figure class="jd-concept-figure">
  <a class="jd-concept-media" href="https://cdn.junday.net/concepts/cs-multiplication-barrel.webp" target="_blank" rel="noopener noreferrer" aria-label="查看高清原图：内容乘法模型：GMV = 要素₁ × 要素₂ × … × 要素ₖ">
    <img src="https://cdn.junday.net/concepts/cs-multiplication-barrel.webp" alt="内容乘法模型：GMV = 要素₁ × 要素₂ × … × 要素ₖ：一图看懂核心逻辑" width="1536" height="1024" loading="lazy" decoding="async" />
  </a>
  <figcaption>
    <span class="jd-fig-copy"><span class="jd-fig-dot" aria-hidden="true"></span><strong>一图看懂 · 内容乘法模型：GMV = 要素₁ × 要素₂ × … × 要素ₖ</strong> — 爆款是要素连乘而非平均：哪怕只有一个核心因子掉队拖成短板，整体 GMV 就会呈指数级塌缩。</span>
    <a class="jd-fig-zoom" href="https://cdn.junday.net/concepts/cs-multiplication-barrel.webp" target="_blank" rel="noopener noreferrer">看大图 ↗</a>
  </figcaption>
</figure>

**内容 GMV = 要素₁ × 要素₂ × … × 要素ₙ**。这句话包含两层截然不同、但缺一不可的乘法：
1. **打分的乘法**：每个要素都是其他要素的放大系数，一个短板就会把整条拉平；
2. **组合的乘法**：N 个验证句式 × M 个验证画面 = N × M 条内容，把好配件用透成系列。

---

## 一、打分的乘法：为什么「每个都还行」=「整体不行」

把每个要素的执行质量看成**相对行业平均水平的倍数**（`1.0` = 同行平均，高于 `1.0` = 优于同行，低于 `1.0` = 拖后腿）。看下面 A / B / C / D 四个团队在 5 个核心要素上的乘积结果：

<div style="margin:24px 0;padding:22px 18px 18px;border-radius:16px;border:1px solid var(--vp-c-border);background:var(--vp-c-bg-elv);">
  <svg viewBox="0 0 820 294" role="img" aria-label="四组团队要素乘法倍数对比横条图：A=0.59、B=1.61、C=0.73、D=2.25" style="width:100%;height:auto;display:block;font-family:var(--jd-font-sans),sans-serif;">
    <text x="16" y="22" fill="var(--vp-c-text-3)" font-size="11" font-weight="700" letter-spacing="1.6" font-family="var(--jd-font-mono),monospace">SCORE MULTIPLICATION · 4 组团队相对倍数连乘对比（满格 = 2.25）</text>
    <!-- 基准线 1.0 (x = 270 + (1.0/2.25)*450 = 470) -->
    <line x1="470" y1="38" x2="470" y2="254" stroke="var(--vp-c-text-3)" stroke-width="1" stroke-dasharray="4,4" />
    <text x="470" y="268" text-anchor="middle" fill="var(--vp-c-text-3)" font-size="11" font-family="var(--jd-font-mono),monospace">行业平均线 1.00</text>
    <!-- A 团队: 0.59 -> width = (0.59/2.25)*450 = 118 -->
    <text x="16" y="54" fill="var(--vp-c-text-1)" font-size="13" font-weight="700">A 团队 · 5 个都是 0.9（单看都还行）</text>
    <text x="16" y="74" fill="var(--vp-c-text-2)" font-size="11.5" font-family="var(--jd-font-mono),monospace">0.9 × 0.9 × 0.9 × 0.9 × 0.9 =</text>
    <rect x="270" y="56" width="450" height="24" rx="6" fill="var(--vp-c-bg-soft)" />
    <rect x="270" y="56" width="118" height="24" rx="6" fill="var(--jd-accent)" fill-opacity="0.72" />
    <text x="734" y="73" fill="var(--jd-accent)" font-size="15" font-weight="700" font-family="var(--jd-font-mono),monospace">0.59</text>
    <!-- B 团队: 1.61 -> width = (1.61/2.25)*450 = 322 -->
    <text x="16" y="108" fill="var(--vp-c-text-1)" font-size="13" font-weight="700">B 团队 · 5 个都是 1.1（每项微超同行）</text>
    <text x="16" y="128" fill="var(--vp-c-text-2)" font-size="11.5" font-family="var(--jd-font-mono),monospace">1.1 × 1.1 × 1.1 × 1.1 × 1.1 =</text>
    <rect x="270" y="110" width="450" height="24" rx="6" fill="var(--vp-c-bg-soft)" />
    <rect x="270" y="110" width="322" height="24" rx="6" fill="var(--vp-c-green-1)" fill-opacity="0.72" />
    <text x="734" y="127" fill="var(--vp-c-green-1)" font-size="15" font-weight="700" font-family="var(--jd-font-mono),monospace">1.61</text>
    <!-- C 团队: 0.73 -> width = (0.73/2.25)*450 = 146 -->
    <text x="16" y="162" fill="var(--vp-c-text-1)" font-size="13" font-weight="700">C 团队 · 4 个 1.1 + 1 个 0.5（致命短板）</text>
    <text x="16" y="182" fill="var(--vp-c-text-2)" font-size="11.5" font-family="var(--jd-font-mono),monospace">1.1 × 1.1 × 1.1 × 1.1 × 0.5 =</text>
    <rect x="270" y="164" width="450" height="24" rx="6" fill="var(--vp-c-bg-soft)" />
    <rect x="270" y="164" width="146" height="24" rx="6" fill="var(--vp-c-yellow-1)" fill-opacity="0.78" />
    <text x="734" y="181" fill="var(--vp-c-yellow-1)" font-size="15" font-weight="700" font-family="var(--jd-font-mono),monospace">0.73</text>
    <!-- D 团队: 2.25 -> width = 450 -->
    <text x="16" y="216" fill="var(--jd-accent)" font-size="13" font-weight="700">D 团队 · 2 个磨到 1.5（S 级）+ 3 个守住 1.0</text>
    <text x="16" y="236" fill="var(--vp-c-text-2)" font-size="11.5" font-family="var(--jd-font-mono),monospace">1.5 × 1.5 × 1.0 × 1.0 × 1.0 =</text>
    <rect x="270" y="218" width="450" height="24" rx="6" fill="var(--vp-c-bg-soft)" />
    <rect x="270" y="218" width="450" height="24" rx="6" fill="var(--jd-accent)" />
    <text x="734" y="235" fill="var(--jd-accent)" font-size="15" font-weight="700" font-family="var(--jd-font-mono),monospace">2.25</text>
    <text x="16" y="286" fill="var(--vp-c-text-3)" font-size="11.5">注：数值为性质示意。D 团队的打法正是「专项思维」的数学依据——先把 1–2 个高权重要素单点磨成 S 级，其余守住平均线。</text>
  </svg>
</div>

<strong>为什么内容转化是连乘而不是相加？</strong> 因为用户漏斗天然是连乘的（`曝光 × 停留率 × 完播率 × 点击率 × 下单率`），就像接力赛掉一棒全队淘汰、串联灯泡坏一个全串熄灭：
- <strong>A 团队（0.59）</strong>：每项只差一丁点，乘完直接腰斩——这就是为什么「抄到七八成等于零分」；
- <strong>C 团队（0.73）</strong>：一个 `0.5` 的烂画面可以把四个 `1.1` 的长板全部拖垮；
- <strong>D 团队（2.25）</strong>：与其平均用力把每项都做 1.1，不如通过 [专项思维](/content/foundations/specialized-thinking) 先把一两个核心要素磨到 S 级（1.5），其余守住及格线（1.0）。

---

## 二、组合的乘法：从 1 条爆款裂变成 12 条与 36 种矩阵

打分的乘法回答「**一条能跑多好**」，组合的乘法回答「**能裂变出多少条**」。

<div style="margin:24px 0;padding:22px 18px 18px;border-radius:16px;border:1px solid var(--vp-c-border);background:var(--vp-c-bg-elv);">
  <svg viewBox="0 0 820 342" role="img" aria-label="组合乘法双矩阵：美妆时节乘句式 12 条与家清 2 乘 6 乘 3 等于 36 种组合" style="width:100%;height:auto;display:block;font-family:var(--jd-font-sans),sans-serif;">
    <text x="16" y="22" fill="var(--vp-c-text-3)" font-size="11" font-weight="700" letter-spacing="1.6" font-family="var(--jd-font-mono),monospace">COMBINATION MATRIX · 案例 A：时节 × 句式 = 12 条 ｜ 案例 B：2 × 6 × 3 = 36 种</text>
    <!-- 上半：4 × 3 矩阵 -->
    <text x="16" y="48" fill="var(--jd-accent)" font-size="12.5" font-weight="700">案例 A（美妆）：把 1 条爆款拆成「4 个时节 × 3 个验证句式 = 12 条系列」</text>
    <!-- 表头 -->
    <rect x="16" y="58" width="94" height="28" rx="6" fill="var(--vp-c-bg-soft)" />
    <text x="63" y="76" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11.5" font-weight="700">时节 \ 句式</text>
    <rect x="116" y="58" width="234" height="28" rx="6" fill="var(--vp-c-bg-soft)" />
    <text x="233" y="76" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="11">句式 1：早起不化妆又不想素颜出门</text>
    <rect x="356" y="58" width="218" height="28" rx="6" fill="var(--vp-c-bg-soft)" />
    <text x="465" y="76" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="11">句式 2：早上起来不想 XX</text>
    <rect x="580" y="58" width="224" height="28" rx="6" fill="var(--vp-c-bg-soft)" />
    <text x="692" y="76" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="11">句式 3：今年不流行 XX 了</text>
    <!-- 第 1 行 秋天 -->
    <rect x="16" y="90" width="94" height="26" rx="5" fill="var(--vp-c-bg-soft)" />
    <text x="63" y="107" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="11.5" font-weight="700">秋天</text>
    <rect x="116" y="90" width="234" height="26" rx="5" fill="var(--vp-c-green-soft)" stroke="var(--vp-c-green-1)" stroke-opacity="0.55" />
    <text x="233" y="107" text-anchor="middle" fill="var(--vp-c-green-1)" font-size="11.5" font-weight="700">★ 原版已爆（起点）</text>
    <rect x="356" y="90" width="218" height="26" rx="5" fill="var(--vp-c-yellow-soft)" />
    <text x="465" y="107" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">新组合 #2</text>
    <rect x="580" y="90" width="224" height="26" rx="5" fill="var(--vp-c-yellow-soft)" />
    <text x="692" y="107" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">新组合 #3</text>
    <!-- 第 2 行 冬天 / 夏天 / 过年 -->
    <rect x="16" y="120" width="94" height="26" rx="5" fill="var(--vp-c-bg-soft)" />
    <text x="63" y="137" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="11.5" font-weight="700">冬 / 夏 / 过年</text>
    <rect x="116" y="120" width="234" height="26" rx="5" fill="var(--jd-accent-soft)" />
    <text x="233" y="137" text-anchor="middle" fill="var(--jd-accent)" font-size="11">延伸 3 个时节新组合（#4–#6）</text>
    <rect x="356" y="120" width="218" height="26" rx="5" fill="var(--jd-accent-soft)" />
    <text x="465" y="137" text-anchor="middle" fill="var(--jd-accent)" font-size="11">延伸 3 个时节新组合（#7–#9）</text>
    <rect x="580" y="120" width="224" height="26" rx="5" fill="var(--jd-accent-soft)" />
    <text x="692" y="137" text-anchor="middle" fill="var(--jd-accent)" font-size="11">延伸 3 个时节新组合（#10–#12）</text>
    <!-- 分隔线 -->
    <line x1="16" y1="164" x2="804" y2="164" stroke="var(--vp-c-divider)" />
    <!-- 下半：家清 2 × 6 × 3 = 36 -->
    <text x="16" y="190" fill="var(--vp-c-green-1)" font-size="12.5" font-weight="700">案例 B（家庭清洁剂）：三要素相乘，2 × 6 × 3 = 36 种可拍组合（先挑 S × S 优先测）</text>
    <rect x="16" y="204" width="188" height="114" rx="10" fill="var(--vp-c-yellow-soft)" stroke="var(--vp-c-yellow-1)" stroke-opacity="0.6" />
    <text x="30" y="228" fill="var(--vp-c-yellow-1)" font-size="12.5" font-weight="700">超级效果 × 2</text>
    <text x="30" y="254" fill="var(--vp-c-text-1)" font-size="12">• 擦灶面，透亮反光</text>
    <text x="30" y="278" fill="var(--vp-c-text-1)" font-size="12">• 擦玻璃，透亮反光</text>
    <text x="220" y="266" text-anchor="middle" fill="var(--vp-c-text-3)" font-size="20" font-weight="700">×</text>
    <rect x="236" y="204" width="198" height="114" rx="10" fill="var(--vp-c-green-soft)" stroke="var(--vp-c-green-1)" stroke-opacity="0.55" />
    <text x="250" y="228" fill="var(--vp-c-green-1)" font-size="12.5" font-weight="700">需求 / 场景 × 6</text>
    <text x="250" y="254" fill="var(--vp-c-text-1)" font-size="12">电饭煲 · 空气炸锅</text>
    <text x="250" y="276" fill="var(--vp-c-text-1)" font-size="12">微波炉 · 冰箱</text>
    <text x="250" y="298" fill="var(--vp-c-text-1)" font-size="12">灶台 · 沙发</text>
    <text x="450" y="266" text-anchor="middle" fill="var(--vp-c-text-3)" font-size="20" font-weight="700">×</text>
    <rect x="466" y="204" width="206" height="114" rx="10" fill="var(--jd-accent-soft)" stroke="var(--jd-accent)" stroke-opacity="0.55" />
    <text x="480" y="228" fill="var(--jd-accent)" font-size="12.5" font-weight="700">行业验证金句 × 3</text>
    <text x="480" y="254" fill="var(--vp-c-text-1)" font-size="11.5">• 「世界上只有两种人…」</text>
    <text x="480" y="276" fill="var(--vp-c-text-1)" font-size="11.5">• 「今年不流行…」</text>
    <text x="480" y="298" fill="var(--vp-c-text-1)" font-size="11.5">• 「你以为 XX 只能…错了」</text>
    <text x="688" y="266" text-anchor="middle" fill="var(--vp-c-text-3)" font-size="20" font-weight="700">=</text>
    <rect x="704" y="204" width="100" height="114" rx="10" fill="var(--vp-c-bg-soft)" stroke="var(--jd-accent)" stroke-dasharray="4,3" />
    <text x="754" y="256" text-anchor="middle" fill="var(--jd-accent)" font-size="28" font-weight="700" font-family="var(--jd-font-mono),monospace">36</text>
    <text x="754" y="282" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="12">种高潜组合</text>
  </svg>
</div>

> **实战对比**：同样做「时节场景专项」，有团队一年跑出千万消耗，有团队只跑出一万——分水岭就在于**有没有把已验证的场景和别的 S 级要素「乘」起来**，而不是做完一个就停手。

---

## 三、为什么「1:1 复刻」是伪命题：先做配件，再组装

有一款辣味零食，产品本身很难拍出传统意义的超级效果镜头，它的核心 USP 是「特别辣」。团队没有找同品类爆款视频照抄整条，而是把内容拆成三个独立配件跨类目升级：
- 「辣」怎么演？→ 去**辣条赛道**盘点所有最诱人的表现镜头；
- 「配料表干净」怎么演？→ 去健康食品赛道借最直观的视觉实验；
- 「特殊解馋场景」怎么演？→ 去夜宵 / 追剧赛道借高共鸣开头；
- 每个配件单独磨到 S 级，再组装成一条全新成片——结果远超同品类原版爆款。

<div style="margin:22px 0;padding:20px 18px 16px;border-radius:16px;border:1px solid var(--vp-c-border);background:var(--vp-c-bg-elv);">
  <svg viewBox="0 0 820 190" role="img" aria-label="手工老师傅手搓整车对比流水线先做配件再组装图" style="width:100%;height:auto;display:block;font-family:var(--jd-font-sans),sans-serif;">
    <text x="16" y="22" fill="var(--vp-c-text-3)" font-size="11" font-weight="700" letter-spacing="1.6" font-family="var(--jd-font-mono),monospace">CRAFT VS ASSEMBLY LINE · 为什么「整条复刻」注定跑不过「配件组装」</text>
    <!-- 左：手搓整车 -->
    <rect x="16" y="40" width="382" height="134" rx="12" fill="var(--jd-accent-soft)" stroke="var(--jd-accent)" stroke-opacity="0.5" />
    <text x="34" y="66" fill="var(--jd-accent)" font-size="14" font-weight="700">✕ 手工老师傅手搓整车（整条 1:1 复刻）</text>
    <text x="34" y="92" fill="var(--vp-c-text-2)" font-size="12">找 1 条对标爆款从头抄到尾：</text>
    <text x="34" y="114" fill="var(--vp-c-text-1)" font-size="12">每个要素都只能做到原版的 70%–80%（0.8 档）</text>
    <text x="34" y="136" fill="var(--jd-accent)" font-size="12.5" font-weight="700" font-family="var(--jd-font-mono),monospace">0.8 × 0.8 × 0.8 × 0.8 × 0.8 = 0.33（远不如原版）</text>
    <text x="34" y="158" fill="var(--vp-c-text-2)" font-size="11.5">信息流赛马里，抄到七八成基本等于零分。</text>
    <!-- 右：先做配件再组装 -->
    <rect x="416" y="40" width="388" height="134" rx="12" fill="var(--vp-c-green-soft)" stroke="var(--vp-c-green-1)" stroke-opacity="0.55" />
    <text x="434" y="66" fill="var(--vp-c-green-1)" font-size="14" font-weight="700">✓ 现代工业流水线（先做 S 级配件，再组装）</text>
    <text x="434" y="92" fill="var(--vp-c-text-2)" font-size="12">跨行业找每个要素的最强来源，单独打磨入库：</text>
    <text x="434" y="114" fill="var(--vp-c-text-1)" font-size="12">发现 S 级配件 → 单点测通 → S × S 乘法组装</text>
    <text x="434" y="136" fill="var(--vp-c-green-1)" font-size="12.5" font-weight="700" font-family="var(--jd-font-mono),monospace">1.2 × 1.3 × 1.2 × 1.1 × 1.2 = 2.47（超越原版）</text>
    <text x="434" y="158" fill="var(--vp-c-text-2)" font-size="11.5">每个配件大于 1.0，拼装后自然打出代差级爆款。</text>
  </svg>
</div>

---

## 四、两种乘法、要素加法与四类要素问题诊断

### 4.1 分清两种乘法与要素加法
| 维度 | 打分的乘法 | 组合的乘法 | 要素加法（补充） |
| --- | --- | --- | --- |
| **回答什么** | 这一条能跑多好？ | 能裂变出多少条？ | 单条信息密度够不够？ |
| **数学形式** | 要素分₁ × 要素分₂ × … | 要素 A 数 × 要素 B 数 × … | 单条/同帧叠加多个要素 |
| **实操打法** | 补致命短板，把单要素磨成 S 级 | 一个好配件用透成系列 | **单条用加法，系列用乘法** |

> **单条加法的省时长技巧**：优先在**同一帧画面**里叠要素（同框人物 + 道具痛点 + 字幕数字同时出现），而不是在时间轴上冗长地一个接一个排。

### 4.2 用四类要素问题给一条片做复盘体检
复盘会永远按「**数量 → 权重 → 分数 → 组合**」的顺序追问。以 48 秒 AI 教育样片（DEMO-001）为例：

| 诊断顺序 | 问题类型 | 复盘提问 | DEMO-001 体检结论 |
| --- | --- | --- | --- |
| **1** | **数量问题** | 要素抓够了吗？3 个还是 10 个？ | 🟢 **通过**：全片覆盖 12 个要素，前 10 秒就塞进 5 个 |
| **2** | **权重问题** | 选的要素重要吗？位置放对了吗？ | 🟢 **基本通过**：数字痛点前置，场景放收尾促单合理 |
| **3** | **分数问题** | 具体执行够 S 级吗（3 分还是 10 分）？ | 🔴 **短板**：超级效果仅停留在普通效果水位，缺冲击特写 |
| **4** | **组合 / 复用问题** | 搭配够 S 级吗？好要素用透了吗？ | 🔴 **短板**：符号动作缺失，视觉仅靠同框与单次分屏撑着 |

---

## 五、边界与 AI 组合排序原则

要素乘法是一个极好用的**工程近似**，但并非精确财务公式，实战中须牢记四条边界：
1. **边际递减**：单个要素从 `1.0` 提到 `1.5` 回报极大，从 `3.0` 提到 `3.5` 收益显著收窄；
2. **强强也会冲突抢戏**：两个极强钩子硬挤在开头 2 秒，用户反而注意力分散——组合后依然必须靠测新裁决；
3. <strong>「大于 1」随赛道动态漂移</strong>：红海标配在新品类可能是 S 级，基准线永远取决于当前赛道；
4. **0→1 阶段与强叙事剧情慎用**：库里空着时没法做乘法，必须先硬广跑通最小内核；强连贯剧情片要素粘连紧，更适合借鉴思路而非机械拼装。

<strong>AI 组合爆炸怎么解？</strong> 当要素库积累到 `10 × 10 × 10 = 1000` 种组合时，预算绝不可能全拍。正确排序规则是：**优先跑 `S × S` 组合 → 其次 `S × A` → 重点挖掘「两个都在 A 级以上、但行业从未放在一起出现过」的高潜跨界组合**（配套矩阵表见 [90 天路线图与可复制模板](/content/playbook/roadmap-templates)）。

---

## 六、自检与复述检验

拿一条自己最近发的内容，快速自检：
1. 列出它的主要要素并给出相对同行倍数，哪一个低于 `1.0`？
2. 有没有哪个已经验证的 S 级要素，只用了一次就被你扔在文件夹里？
3. 这条片是照着单条对标手搓出来的，还是拿多处 S 级配件组装出来的？

::: details 复述检验参考要点（点击展开核对理解）
1. **两种乘法的区别与合用**：打分的乘法看单条能跑多好（单短板拖垮全局，启发是单点磨 S 级并补短板）；组合的乘法看能裂变出多少条（数量相乘，启发是把好配件做成系列）。完整打法是「先用打分乘法把配件磨到大于 1.0，再用组合乘法批量裂变」。
2. **典型数字推演**：A 队 `0.9^5 = 0.59` 说明每项略差叠加即大败；C 队 `1.1^4 × 0.5 = 0.73` 说明单短板毁全局；D 队 `1.5^2 × 1.0^3 = 2.25` 证明集中力量磨出 2 个 S 级要素最划算；家清 `2 × 6 × 3 = 36` 种组合不代表全拍，而是按 `S × S` 排序挑着测。
3. **乘法失效的边界**：存在边际递减、强强元素可能互相抢戏、1.0 基准线因赛道而异、不可直接当财务算钱公式；此外 0→1 阶段无库可乘、强叙事剧情片难以硬拆。
:::

---

## 相关阅读
- [要素金字塔 2.0](/content/foundations/pyramid-model)
- [外壳内核模型](/content/foundations/shell-core-model)
- [专项思维](/content/foundations/specialized-thinking)
- [串起 14 要素拆一条片](/content/workflow/case-walkthrough)
- [90 天路线图与可复制模板](/content/playbook/roadmap-templates)
- [全局四要素总览](/content/elements/global-summary)

<!-- BACKLINKS:START -->
<section class="jd-backlinks" aria-label="概念双向链接网">
<div class="jd-backlinks-head">
<span class="jd-backlinks-kicker">CONCEPT GRAPH · 双向链接网</span>
<h3 class="jd-backlinks-title">概念延伸与反向引用</h3>
</div>
<div class="jd-backlinks-grid">
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">本文提到的核心概念 <span class="jd-backlinks-count">6</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/content/foundations/pyramid-model"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">要素金字塔 2.0</span></a>
<a class="jd-backlink-chip" href="/content/foundations/shell-core-model"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">外壳内核模型</span></a>
<a class="jd-backlink-chip" href="/content/foundations/specialized-thinking"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">专项思维</span></a>
<a class="jd-backlink-chip" href="/content/playbook/roadmap-templates"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">90 天落地路线图与 13 张可复制表格模板</span></a>
<a class="jd-backlink-chip" href="/content/workflow/case-walkthrough"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">串起 14 要素拆一条 48 秒片</span></a>
<a class="jd-backlink-chip" href="/content/elements/global-summary"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">全局四要素总览：需求 · 人群 · 类型 · 特征</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">11</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/strategy/profit-model"><span class="jd-backlink-pillar">战略研究</span><span class="jd-backlink-name">企业最小盈利模型深解 · 点线面战略与经营毛利 S/A/B/C 分级</span></a>
<a class="jd-backlink-chip" href="/content/"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">内容营销科学 · 知识库总览</span></a>
<a class="jd-backlink-chip" href="/content/elements/e01-demand"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">01 需求：用户掏钱的那个原点理由</span></a>
<a class="jd-backlink-chip" href="/content/elements/global-summary"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">全局四要素总览：需求 · 人群 · 类型 · 特征</span></a>
<a class="jd-backlink-chip" href="/content/foundations/pyramid-model"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">要素金字塔 2.0</span></a>
<a class="jd-backlink-chip" href="/content/foundations/shell-core-model"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">外壳内核模型</span></a>
<a class="jd-backlink-chip" href="/content/foundations/what-is-element"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">什么是要素</span></a>
<a class="jd-backlink-chip" href="/content/overview/quick-card"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">一页速查卡</span></a>
<a class="jd-backlink-chip" href="/content/overview/system-map"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">核心概述与体系全貌</span></a>
<a class="jd-backlink-chip" href="/content/playbook/tools-methods"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">36 个内容方法与工具库</span></a>
<a class="jd-backlink-chip" href="/content/workflow/case-walkthrough"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">串起 14 要素拆一条 48 秒片</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->

---

**阅读导航** — [← 上一篇：外壳内核模型](/content/foundations/shell-core-model) · [下一篇：全局四要素总览 →](/content/elements/global-summary) · [返回交互总控台](/content-science)
