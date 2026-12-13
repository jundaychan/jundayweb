---
title: 外壳内核模型
description: 三大模型之二：按时间轴把一条内容切成外壳、接口、内核、收尾四段，掌握换壳不换核、0→1→10→100 节奏跃迁、叠壳放大以及内核小钩子布局。
---

# 外壳内核模型

> **15 秒速读**：[要素金字塔 2.0](/content/foundations/pyramid-model) 是**纵切**（按层看依赖），这一篇是**横切**（按时间轴看分工）。
> 一句话核心：<strong>外壳负责让人停下来，内核负责让人买单。内核磨稳之后基本不动，外壳高频批量换新——这就是「换壳不换核」。</strong>

<figure class="jd-concept-figure">
  <a class="jd-concept-media" href="https://cdn.junday.net/concepts/cs-shell-core-model.webp" target="_blank" rel="noopener noreferrer" aria-label="查看高清原图：外壳 × 内核双轨模型：先留人，再成交">
    <img src="https://cdn.junday.net/concepts/cs-shell-core-model.webp" alt="外壳 × 内核双轨模型：先留人，再成交：一图看懂核心逻辑" width="1536" height="1024" loading="lazy" decoding="async" />
  </a>
  <figcaption>
    <span class="jd-fig-copy"><span class="jd-fig-dot" aria-hidden="true"></span><strong>一图看懂 · 外壳 × 内核双轨模型：先留人，再成交</strong> — 用高吸睛外壳留住前 3 秒与完播，用硬核内核完成说服下单，跑通「换壳不换核」的批量放量。</span>
    <a class="jd-fig-zoom" href="https://cdn.junday.net/concepts/cs-shell-core-model.webp" target="_blank" rel="noopener noreferrer">看大图 ↗</a>
  </figcaption>
</figure>

## 一、四段式时间轴结构与连续小钩子

一条转化型内容在时间轴上自然分成四段，每一段对应用户脑子里的一个独立决定：

<div style="margin:24px 0;padding:22px 18px 18px;border-radius:16px;border:1px solid var(--vp-c-border);background:var(--vp-c-bg-elv);">
  <svg viewBox="0 0 820 278" role="img" aria-label="外壳、接口、内核、收尾四段式时间轴与要素分布图" style="width:100%;height:auto;display:block;font-family:var(--jd-font-sans),sans-serif;">
    <text x="16" y="22" fill="var(--vp-c-text-3)" font-size="11" font-weight="700" letter-spacing="1.6" font-family="var(--jd-font-mono),monospace">SHELL-CORE TIMELINE · 外壳 / 接口 / 内核 / 收尾四段分工</text>
    <!-- 四段主条 -->
    <rect x="16" y="42" width="196" height="86" rx="10" fill="var(--jd-accent-soft)" stroke="var(--jd-accent)" stroke-width="1.4" />
    <text x="114" y="66" text-anchor="middle" fill="var(--jd-accent)" font-size="15" font-weight="700">外壳 · Shell</text>
    <text x="114" y="86" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11.5" font-family="var(--jd-font-mono),monospace">开头 1–10 秒</text>
    <text x="114" y="110" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="12.5" font-weight="700">目标：拿停留</text>
    <rect x="220" y="42" width="136" height="86" rx="10" fill="var(--vp-c-yellow-soft)" stroke="var(--vp-c-yellow-1)" stroke-width="1.4" />
    <text x="288" y="66" text-anchor="middle" fill="var(--vp-c-yellow-1)" font-size="15" font-weight="700">接口 · Bridge</text>
    <text x="288" y="86" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11.5" font-family="var(--jd-font-mono),monospace">约 3–10 秒</text>
    <text x="288" y="110" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="12.5" font-weight="700">目标：接到卖点</text>
    <rect x="364" y="42" width="302" height="86" rx="10" fill="var(--vp-c-green-soft)" stroke="var(--vp-c-green-1)" stroke-width="1.4" />
    <text x="515" y="66" text-anchor="middle" fill="var(--vp-c-green-1)" font-size="15" font-weight="700">内核 · Core（含最小内核）</text>
    <text x="515" y="86" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11.5" font-family="var(--jd-font-mono),monospace">中段主体 10–40 秒</text>
    <text x="515" y="110" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="12.5" font-weight="700">目标：拿转化（讲卖点 + 给证据）</text>
    <rect x="674" y="42" width="130" height="86" rx="10" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-border)" stroke-width="1.3" />
    <text x="739" y="66" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="15" font-weight="700">收尾 · Close</text>
    <text x="739" y="86" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11.5" font-family="var(--jd-font-mono),monospace">最后几秒</text>
    <text x="739" y="110" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="12.5" font-weight="700">目标：临门一脚</text>
    <!-- 用户心声行 -->
    <text x="114" y="152" text-anchor="middle" fill="var(--jd-accent)" font-size="12.5" font-weight="700">用户在想：停不停？</text>
    <text x="288" y="152" text-anchor="middle" fill="var(--vp-c-yellow-1)" font-size="12.5" font-weight="700">还听不听？</text>
    <text x="515" y="152" text-anchor="middle" fill="var(--vp-c-green-1)" font-size="12.5" font-weight="700">信不信？要不要买？</text>
    <text x="739" y="152" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="12.5" font-weight="700">现在买吗？</text>
    <!-- 常用要素区 -->
    <rect x="16" y="166" width="196" height="68" rx="8" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" />
    <text x="28" y="188" fill="var(--vp-c-text-1)" font-size="11.5" font-weight="600">常用要素：</text>
    <text x="28" y="206" fill="var(--vp-c-text-2)" font-size="11.5">同框 · 情绪 · 超级效果</text>
    <text x="28" y="223" fill="var(--vp-c-text-2)" font-size="11.5">需求 · 人群 · 痛点 · 时节</text>
    <rect x="220" y="166" width="136" height="68" rx="8" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" />
    <text x="232" y="188" fill="var(--vp-c-text-1)" font-size="11.5" font-weight="600">最易掉人位：</text>
    <text x="232" y="206" fill="var(--vp-c-text-2)" font-size="11.5">品类 PK · 痛点转折</text>
    <text x="232" y="223" fill="var(--vp-c-text-2)" font-size="11.5">权威承接</text>
    <rect x="364" y="166" width="302" height="68" rx="8" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" />
    <text x="378" y="188" fill="var(--vp-c-text-1)" font-size="11.5" font-weight="600">1+3+N 结构（核心卖点 + 3 支撑）：</text>
    <text x="378" y="206" fill="var(--vp-c-text-2)" font-size="11.5">USP · 视觉实验 · 超级效果 · 权威证明</text>
    <text x="378" y="223" fill="var(--vp-c-text-2)" font-size="11.5">使用场景 · 每 5–8 秒埋一个卖点小钩子</text>
    <rect x="674" y="166" width="130" height="68" rx="8" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" />
    <text x="686" y="188" fill="var(--vp-c-text-1)" font-size="11.5" font-weight="600">低敏可复用：</text>
    <text x="686" y="206" fill="var(--vp-c-text-2)" font-size="11.5">福利 · 机制</text>
    <text x="686" y="223" fill="var(--vp-c-text-2)" font-size="11.5">行动截止场景</text>
    <!-- 底部诊断口诀 -->
    <rect x="16" y="244" width="788" height="24" rx="6" fill="var(--jd-accent-soft)" />
    <text x="410" y="260" text-anchor="middle" fill="var(--jd-accent)" font-size="12" font-weight="700">核心诊断口诀：有消耗、没转化 → 查后半段内核；连消耗都没有 → 先查外壳和人群</text>
  </svg>
</div>

::: tip 关键修正：停留不只靠外壳，内核里也要每 5–8 秒下小钩子
「停不停」不是只在第 1 秒问一次，用户每过几秒都会重新决定要不要划走。以 48 秒 AI 教育样片为例，钩子全程未断：`0s 反常数字` → `7s 转折悬念（后来我才知道）` → `12s 新概念（触电思维）` → `20s 分屏秒表对比 + BGM 进副歌` → `28s 结构预告（第一第二第三）` → `36s 权威数字` → `42s 限时福利`。**内核里最好的小钩子就是卖点本身**——既留人，又在说服。
:::

---

## 二、核心玩法：换壳不换核（5 壳接 1 核）

为什么要把外壳和内核切开？来自四条第一性原理：
1. **用户做的是两个决定**：停下靠新鲜与相关，买单靠卖点与证据；
2. **保质期不同**：热梗与开头句式极易疲劳（保质期短），卖点与实验证据可以打很久（保质期长）；
3. **重拍成本不同**：重拍内核贵且慢，换一个外壳往往只需改一句开头、补拍 3 秒镜头；
4. **降低组合复杂度**：把验证过的内核打包锁死，只在外壳端做乘法，测新效率瞬间放大数倍。

生活里最贴切的类比是**手机和手机壳**（手机贵几年不换，手机壳便宜天天换），或者**店铺门头和店里的货**（门头随季节换，好货不用天天换）。

<div style="margin:24px 0;padding:22px 18px 18px;border-radius:16px;border:1px solid var(--vp-c-border);background:var(--vp-c-bg-elv);">
  <svg viewBox="0 0 820 264" role="img" aria-label="换壳不换核：5 个外壳接入同 1 个验证内核流程图" style="width:100%;height:auto;display:block;font-family:var(--jd-font-sans),sans-serif;">
    <text x="16" y="22" fill="var(--vp-c-text-3)" font-size="11" font-weight="700" letter-spacing="1.6" font-family="var(--jd-font-mono),monospace">SWAP SHELL, KEEP CORE · 换壳不换核：只拍 5 个开头，批量跑出 5 条测新片</text>
    <!-- 左侧 5 个外壳 -->
    <rect x="16" y="42" width="248" height="34" rx="8" fill="var(--jd-accent-soft)" stroke="var(--jd-accent)" stroke-opacity="0.55" />
    <text x="30" y="63" fill="var(--vp-c-text-1)" font-size="12"><tspan font-weight="700" fill="var(--jd-accent)">外壳 A：</tspan>黑板大字「数学 29」</text>
    <rect x="16" y="84" width="248" height="34" rx="8" fill="var(--jd-accent-soft)" stroke="var(--jd-accent)" stroke-opacity="0.55" />
    <text x="30" y="105" fill="var(--vp-c-text-1)" font-size="12"><tspan font-weight="700" fill="var(--jd-accent)">外壳 B：</tspan>黑板大字「英语 38」</text>
    <rect x="16" y="126" width="248" height="34" rx="8" fill="var(--jd-accent-soft)" stroke="var(--jd-accent)" stroke-opacity="0.55" />
    <text x="30" y="147" fill="var(--vp-c-text-1)" font-size="12"><tspan font-weight="700" fill="var(--jd-accent)">外壳 C：</tspan>班主任打电话叫去学校</text>
    <rect x="16" y="168" width="248" height="34" rx="8" fill="var(--jd-accent-soft)" stroke="var(--jd-accent)" stroke-opacity="0.55" />
    <text x="30" y="189" fill="var(--vp-c-text-1)" font-size="12"><tspan font-weight="700" fill="var(--jd-accent)">外壳 D：</tspan>一桌厚厚的补习班收据</text>
    <rect x="16" y="210" width="248" height="34" rx="8" fill="var(--jd-accent-soft)" stroke="var(--jd-accent)" stroke-opacity="0.55" />
    <text x="30" y="231" fill="var(--vp-c-text-1)" font-size="12"><tspan font-weight="700" fill="var(--jd-accent)">外壳 E：</tspan>孩子写的检讨书特写</text>
    <!-- 汇聚连线 -->
    <path d="M264 59 C308 59 308 143 348 143" fill="none" stroke="var(--jd-accent)" stroke-width="1.4" stroke-opacity="0.7" />
    <path d="M264 101 C308 101 308 143 348 143" fill="none" stroke="var(--jd-accent)" stroke-width="1.4" stroke-opacity="0.7" />
    <path d="M264 143 L348 143" fill="none" stroke="var(--jd-accent)" stroke-width="1.6" />
    <path d="M264 185 C308 185 308 143 348 143" fill="none" stroke="var(--jd-accent)" stroke-width="1.4" stroke-opacity="0.7" />
    <path d="M264 227 C308 227 308 143 348 143" fill="none" stroke="var(--jd-accent)" stroke-width="1.4" stroke-opacity="0.7" />
    <polygon points="346,139 354,143 346,147" fill="var(--jd-accent)" />
    <!-- 中间：已验证同一内核 -->
    <rect x="356" y="76" width="254" height="134" rx="14" fill="var(--vp-c-green-soft)" stroke="var(--vp-c-green-1)" stroke-width="1.6" />
    <text x="483" y="102" text-anchor="middle" fill="var(--vp-c-green-1)" font-size="11.5" font-weight="700" font-family="var(--jd-font-mono),monospace">LOCKED CORE · 锁死不动</text>
    <text x="483" y="128" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="16" font-weight="700" font-family="var(--jd-font-serif),serif">同一个验证过的内核</text>
    <text x="483" y="152" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="12">触电思维（USP）</text>
    <text x="483" y="170" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="12">+ 分屏 18 分钟对 48 秒（最小内核）</text>
    <text x="483" y="188" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="12">+ 3 项功能 + 清北大厂 12 万家庭</text>
    <!-- 输出箭头 -->
    <path d="M610 143 L644 143" stroke="var(--vp-c-green-1)" stroke-width="1.8" />
    <polygon points="642,139 650,143 642,147" fill="var(--vp-c-green-1)" />
    <!-- 右侧结果 -->
    <rect x="652" y="88" width="152" height="110" rx="12" fill="var(--vp-c-yellow-soft)" stroke="var(--vp-c-yellow-1)" stroke-opacity="0.65" />
    <text x="728" y="116" text-anchor="middle" fill="var(--vp-c-yellow-1)" font-size="22" font-weight="700" font-family="var(--jd-font-mono),monospace">5 条</text>
    <text x="728" y="138" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="13" font-weight="700">低成本测新成片</text>
    <text x="728" y="160" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11.5">只拍 5 个 3 秒开头</text>
    <text x="728" y="178" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11.5">精准测出最吸量外壳</text>
  </svg>
</div>

---

## 三、0 → 1 → 10 → 100 节奏跃迁与「叠壳」放大

新品刚上，最忌讳「卖点还没验证有人买，就急着追花哨的热梗外壳」。正确顺序是**先磨内核，再测外壳，最后叠壳放量**。

<div style="margin:24px 0;padding:22px 18px 18px;border-radius:16px;border:1px solid var(--vp-c-border);background:var(--vp-c-bg-elv);">
  <svg viewBox="0 0 820 310" role="img" aria-label="0到1到10到100阶梯跃迁图与叠壳叠加示意图" style="width:100%;height:auto;display:block;font-family:var(--jd-font-sans),sans-serif;">
    <text x="16" y="22" fill="var(--vp-c-text-3)" font-size="11" font-weight="700" letter-spacing="1.6" font-family="var(--jd-font-mono),monospace">GROWTH STAIRCASE &amp; SHELL STACKING · 三阶跃迁与叠壳放大</text>
    <!-- 上半：0->1->10->100 阶梯 -->
    <!-- 阶梯 1 -->
    <rect x="16" y="114" width="244" height="72" rx="10" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-border)" />
    <text x="32" y="138" fill="var(--vp-c-text-2)" font-size="12" font-weight="700" font-family="var(--jd-font-mono),monospace">STAGE 1 · 0 → 1</text>
    <text x="32" y="158" fill="var(--vp-c-text-1)" font-size="14" font-weight="700">硬广磨内核，验证有人买</text>
    <text x="32" y="176" fill="var(--vp-c-text-2)" font-size="11.5">最朴素硬广跑出 1–5 单，确认卖点成立</text>
    <!-- 阶梯 2 -->
    <rect x="288" y="76" width="244" height="110" rx="10" fill="var(--vp-c-yellow-soft)" stroke="var(--vp-c-yellow-1)" stroke-opacity="0.6" />
    <text x="304" y="100" fill="var(--vp-c-yellow-1)" font-size="12" font-weight="700" font-family="var(--jd-font-mono),monospace">STAGE 2 · 1 → 10</text>
    <text x="304" y="122" fill="var(--vp-c-text-1)" font-size="14" font-weight="700">锁死内核，启动外壳专项</text>
    <text x="304" y="144" fill="var(--vp-c-text-2)" font-size="11.5">批量换壳测新，建立外壳库</text>
    <text x="304" y="164" fill="var(--vp-c-text-2)" font-size="11.5">按高 EV 优先攻克开头金句与画面</text>
    <!-- 阶梯 3 -->
    <rect x="560" y="38" width="244" height="148" rx="10" fill="var(--jd-accent-soft)" stroke="var(--jd-accent)" stroke-opacity="0.6" />
    <text x="576" y="62" fill="var(--jd-accent)" font-size="12" font-weight="700" font-family="var(--jd-font-mono),monospace">STAGE 3 · 10 → 100</text>
    <text x="576" y="84" fill="var(--vp-c-text-1)" font-size="14" font-weight="700">外壳细分 + 叠壳 + S 级接口</text>
    <text x="576" y="106" fill="var(--vp-c-text-2)" font-size="11.5">多壳叠加相乘，把接口也固化为 S 级</text>
    <text x="576" y="126" fill="var(--vp-c-text-2)" font-size="11.5">跨人群 / 跨品类迁移验证过的句式壳</text>
    <text x="576" y="146" fill="var(--jd-accent)" font-size="11.5" font-weight="700">规模化日产与多户持续放量</text>
    <!-- 下半：叠壳示意图 -->
    <rect x="16" y="204" width="788" height="92" rx="12" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-border)" />
    <text x="32" y="226" fill="var(--jd-accent)" font-size="11.5" font-weight="700" font-family="var(--jd-font-mono),monospace">SHELL STACKING · 叠壳放量原理（两个已爆外壳相乘）</text>
    <rect x="32" y="238" width="218" height="44" rx="8" fill="var(--vp-c-bg-elv)" stroke="var(--jd-accent)" stroke-opacity="0.45" />
    <text x="141" y="257" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="12.5" font-weight="700">已爆 A 壳：验证句式壳</text>
    <text x="141" y="274" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">「今年不流行 XX，流行 A+B+C」</text>
    <text x="270" y="266" text-anchor="middle" fill="var(--jd-accent)" font-size="18" font-weight="700">×</text>
    <rect x="290" y="238" width="218" height="44" rx="8" fill="var(--vp-c-bg-elv)" stroke="var(--vp-c-yellow-1)" stroke-opacity="0.55" />
    <text x="399" y="257" text-anchor="middle" fill="var(--vp-c-text-1)" font-size="12.5" font-weight="700">已爆 B 壳：视觉/同框壳</text>
    <text x="399" y="274" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">明星出镜 / 超级效果特写 / 强情绪</text>
    <text x="528" y="266" text-anchor="middle" fill="var(--vp-c-green-1)" font-size="18" font-weight="700">=</text>
    <rect x="548" y="238" width="240" height="44" rx="8" fill="var(--vp-c-green-soft)" stroke="var(--vp-c-green-1)" stroke-opacity="0.55" />
    <text x="668" y="257" text-anchor="middle" fill="var(--vp-c-green-1)" font-size="12.5" font-weight="700">叠壳开头（双放大系数）</text>
    <text x="668" y="274" text-anchor="middle" fill="var(--vp-c-text-2)" font-size="11">开头停留率与跑量上限同步跃升</text>
  </svg>
</div>

### 外壳是可以脱离产品的独立资产（跨人群、跨品牌迁移）
看一条公域验证过的金句外壳如何丝滑迁移：

| 拆解维度 | 原版外壳 | 跨人群迁移版 | 变化点 |
| --- | --- | --- | --- |
| **原句** | 「大家都别睡了，起来抢娇韵诗，以后有的是时间睡。」 | 「兄弟们都别睡了，起来给老婆抢海蓝之谜，以后有的是时间睡。」 | 换壳不换骨架 |
| **句式骨架** | 大家都别睡了，起来抢 XX，以后有的是时间睡 | 同一个 S 级验证句式 | **不变** |
| **人群标签** | 「大家」（默认女性自购） | 「兄弟们」（男性给伴侣送礼） | 精准切换购买人群 |
| **产品词** | 娇韵诗 | 海蓝之谜 | 替换商品零件 |

同样，像公域热梗（例如曾被饮品品牌用在开头的社会趣味热梗）拉停留极强，但因为和产品天然距离远，**极其考验「接口」的承接力**——接不住就是白花流量费。

---

## 四、前三秒 vs 外壳：本质区别在哪？

很多人误以为「外壳」就是行业常说的「黄金前三秒」。两者的区别在于**是否完成了要素化与资产化**：

| 对比维度 | 传统「前三秒」 | 内容科学「外壳」 |
| --- | --- | --- |
| **本质定义** | 一个抽象的时间位置 | 一类可命名、可归档的要素集合 |
| **能否系列化** | 不能，每条开头都是孤立的 | **能**，一个外壳类型能衍生成一个系列 |
| **能否做专项** | 很难，无从统计共性 | **能**，可以分类、聚焦、拉百条专拆 |
| **能否沉淀复用** | 很难，拍完即废 | **能**，进入外壳库被编导与 AI 反复调用 |

---

## 五、内核设计原则、跑不动排错与换核信号

### 5.1 内核里放几个卖点？坚持 1 + 3 + N
用户刷一条短视频只记得住**一件事**。「伤其十指，不如断其一指」，内核必须遵循 USP 的 **1 + 3 + N** 结构：
- **1 个核心卖点**：如「羊毛衫不扎人」或「触电思维：找到题根一片题都会」；
- <strong>3 个强支撑（是证据，不是并列卖点）</strong>：如「表层毛鳞片原理 + 独特工艺 + 定制纱线」，或「问卡点 + 讲题根 + 生成三道变式」；
- **N 个次级背书**：放在后段不抢主线，如团队背景、销量数据；
- 再配上 <strong>1 个主需求 + 1 个主痛点 + 至少 1 个可视证据（实验或超效）</strong>。

### 5.2 外壳跑不动的三个常见原因
1. **内核不够硬**：前面把人拉进来了，后面卖点讲不清，出现「投了 500 块一单不出」；
2. **外壳没被验证过**：闭门拍脑袋想的开头，没有自然流或同行消耗背书；
3. **与产品强关联不足**：硬蹭不相关热梗，引来的全是泛流量而非目标人群。

### 5.3 什么时候该换内核？（6 大换核信号）
外壳换得勤，内核换得少，但出现以下 6 种信号时，必须回到 0→1 用硬广重测新内核：
1. 换了好几轮不同外壳，停留正常但转化一直起不来；
2. 同一个内核的转化率呈单边下滑（人群看腻、说法被市场教育透了）；
3. 全行业竞品都在复述同一个卖点，已沦为标配；
4. 产品本身、价格带或促销机制发生重大变化；
5. 准备拓展全新人群（例如从「考前急救提分」切到「启蒙培养兴趣」）；
6. 强时节/周期条件失效（例如暑假内核到了开学季）。

---

## 六、从信息流推广到全平台：「承诺 ↔ 兑现」

虽然外壳内核模型最贴合短平快的信息流混剪，但它的底层逻辑适用于所有内容平台——只要把名字泛化为<strong>「外壳 = 承诺，内核 = 兑现」</strong>：

| 内容形态 | 外壳（给出承诺） | 内核（兑现承诺） |
| --- | --- | --- |
| **信息流短视频** | 开头 1–10 秒钩子 | 卖点、实验证据、下单理由 |
| **小红书图文** | 封面视觉 + 标题 | 正文干货、对比图与真实体验 |
| **达人种草视频** | 开头人设与强共鸣话题 | 真实使用过程与前后效果 |
| **知识 IP 口播** | 一个反常识的锐利提问 | 拆透逻辑的框架与可执行方法 |
| **直播间切片** | 最具情绪冲突或价格冲击的几秒 | 主播讲品与逼单节奏 |

**对 AI 内容中台的意义**：建库时务必把**外壳库**与**内核库**物理分离——内核库少而精、慢更新、标明适用需求与人群；外壳库多而快、按类型归类，最适合由 AI 每日从公域抓取热梗与验证句式自动生成候选，再由编导挑选拼接。

---

## 相关阅读
- [要素金字塔 2.0](/content/foundations/pyramid-model)
- [要素乘法模型](/content/foundations/multiplication-model)
- [新品专项顺序](/content/workflow/new-product-order)
- [测新与控制变量](/content/workflow/testing-and-attribution)
- [高手实操流程](/content/workflow/master-workflow)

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
<a class="jd-backlink-chip" href="/content/foundations/pyramid-model"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">要素金字塔 2.0</span></a>
<a class="jd-backlink-chip" href="/content/foundations/multiplication-model"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">要素乘法模型</span></a>
<a class="jd-backlink-chip" href="/content/workflow/new-product-order"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">新品专项顺序与卡关诊断</span></a>
<a class="jd-backlink-chip" href="/content/workflow/testing-and-attribution"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">测新与控制变量</span></a>
<a class="jd-backlink-chip" href="/content/workflow/master-workflow"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">高手实操 0→100 还原与一线问答精华</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">10</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/selection/expression-131-pk"><span class="jd-backlink-pillar">选品与爆品</span><span class="jd-backlink-name">爆品表达 131 模型与合法暴力 PK 四法（附模板与广告法避坑表）</span></a>
<a class="jd-backlink-chip" href="/content/"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">内容营销科学 · 知识库总览</span></a>
<a class="jd-backlink-chip" href="/content/elements/e03-type"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">03 类型：按生产方式划分的落地桥梁</span></a>
<a class="jd-backlink-chip" href="/content/elements/global-summary"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">全局四要素总览：需求 · 人群 · 类型 · 特征</span></a>
<a class="jd-backlink-chip" href="/content/elements/script-summary"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">脚本五要素总览：一条完整的五环说服链</span></a>
<a class="jd-backlink-chip" href="/content/foundations/multiplication-model"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">要素乘法模型</span></a>
<a class="jd-backlink-chip" href="/content/foundations/pyramid-model"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">要素金字塔 2.0</span></a>
<a class="jd-backlink-chip" href="/content/overview/system-map"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">核心概述与体系全貌</span></a>
<a class="jd-backlink-chip" href="/content/playbook/tools-methods"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">36 个内容方法与工具库</span></a>
<a class="jd-backlink-chip" href="/content/workflow/case-walkthrough"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">串起 14 要素拆一条 48 秒片</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->

---

**阅读导航** — [← 上一篇：要素金字塔 2.0](/content/foundations/pyramid-model) · [下一篇：要素乘法模型 →](/content/foundations/multiplication-model) · [返回交互总控台](/content-science)
