---
title: 新品专项顺序与卡关诊断
description: 人手与预算有限时，新品从 0 到 100 的 6 步专项推进顺序、退回回路、14 要素投入深度矩阵与「卡在哪一关下一个专项就做哪个」分诊表。
---

# 新品专项顺序与卡关诊断

<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:18px 0 22px;">
  <div style="background:var(--jd-surface);border:1px solid var(--jd-border);border-radius:10px;padding:12px 14px;">
    <div style="font-family:var(--jd-font-mono);font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--jd-accent);margin-bottom:4px;">本篇执行目标</div>
    <div style="font-size:13.5px;color:var(--jd-ink);line-height:1.55;">用 6 步推进顺序 + 过关红黄绿线，在预算与人手有限时低成本跑通新品 0→100。</div>
  </div>
  <div style="background:var(--jd-surface);border:1px solid var(--jd-border);border-radius:10px;padding:12px 14px;">
    <div style="font-family:var(--jd-font-mono);font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--jd-amber);margin-bottom:4px;">适用角色</div>
    <div style="font-size:13.5px;color:var(--jd-ink);line-height:1.55;">新品项目负责人、操盘手、一人创业团队、电商内容主管。</div>
  </div>
  <div style="background:var(--jd-surface);border:1px solid var(--jd-border);border-radius:10px;padding:12px 14px;">
    <div style="font-family:var(--jd-font-mono);font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--jd-green);margin-bottom:4px;">预计耗时</div>
    <div style="font-size:13.5px;color:var(--jd-ink);line-height:1.55;">通读 10 分钟 · 对照排出新品前 4 周专项排期表 30 分钟。</div>
  </div>
</div>

> **一句话总原则**：先定坐标（需求、人群、场景 + 平台载体），再搭可交付的最小内核，用最便宜的硬广测出「到底有没有人买、买了退不退货」；测通了再换外壳放大，测不通立刻退回换需求。每一步都有过关门槛，过关才花下一笔钱。跨平台起盘前，建议先对照 [双平台算法机制与要素权重对照](/content/overview/dual-platform-science) 明确抖音千川与小红书搜索的载体差异。

---

## 一、全局流程图：6 步顺序与退回回路

越往右走，单个专项越贵、越依赖前面的结论。这套顺序的本质不是「流程洁癖」，而是**先用最便宜的步骤，把最可能错的致命假设试掉**。

<div style="margin: 24px 0; padding: 18px 16px; border: 1px solid var(--jd-border); border-radius: 12px; background: var(--jd-surface-soft); overflow-x: auto;">
  <svg viewBox="0 0 880 320" style="width: 100%; max-width: 880px; height: auto; display: block; margin: 0 auto;" role="img" aria-label="新品专项6步顺序流程图与阶段3退回回路">
    <defs>
      <marker id="arr-np-main" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--jd-ink-secondary)" />
      </marker>
      <marker id="arr-np-back" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--jd-danger)" />
      </marker>
      <marker id="arr-np-pass" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--jd-green)" />
      </marker>
    </defs>
    <text x="16" y="24" font-size="14" font-weight="700" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">新品从 0 到 100 的 6 步推进顺序与双回路</text>
    <text x="16" y="42" font-size="11" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">按「依赖关系」排先后，按「错的概率 ÷ 试错成本」排轻重；阶段 3 是全链路的生死校验门</text>
    <!-- 6 个主节点 -->
    <!-- 0 事实卡 -->
    <rect x="16" y="66" width="122" height="122" rx="8" fill="var(--jd-surface)" stroke="var(--jd-border-strong)" stroke-width="1.2" />
    <rect x="16" y="66" width="122" height="26" rx="8" fill="var(--jd-ink-secondary)" />
    <text x="77" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">0 · 事实卡</text>
    <text x="26" y="110" font-size="10.5" font-weight="600" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">产品事实 &amp; 红线</text>
    <text x="26" y="128" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">能说什么 / 不能说</text>
    <text x="26" y="143" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">价格、规格、交付</text>
    <text x="26" y="176" font-size="9.5" font-weight="600" fill="var(--jd-ink-muted)" font-family="var(--jd-font-mono)">耗时：半天</text>
    <!-- 1 定坐标 -->
    <rect x="158" y="66" width="126" height="122" rx="8" fill="var(--jd-surface)" stroke="var(--jd-amber)" stroke-width="1.4" />
    <rect x="158" y="66" width="126" height="26" rx="8" fill="var(--jd-amber)" />
    <text x="221" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">1 · 定坐标</text>
    <text x="168" y="110" font-size="10.5" font-weight="600" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">需求→人群→场景</text>
    <text x="168" y="128" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">定大类型 + 小类型</text>
    <text x="168" y="143" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">1 主需求 + 2 备选</text>
    <text x="168" y="176" font-size="9.5" font-weight="600" fill="var(--jd-amber)" font-family="var(--jd-font-mono)">只查只问 · 2–3天</text>
    <!-- 2 搭内核 -->
    <rect x="304" y="66" width="126" height="122" rx="8" fill="var(--jd-surface)" stroke="var(--jd-amber)" stroke-width="1.4" />
    <rect x="304" y="66" width="126" height="26" rx="8" fill="var(--jd-amber)" />
    <text x="367" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">2 · 搭内核</text>
    <text x="314" y="110" font-size="10.5" font-weight="600" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">痛点→PK→USP</text>
    <text x="314" y="128" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">配 1 个可见证据</text>
    <text x="314" y="143" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">最小内核 30s / 6图</text>
    <text x="314" y="176" font-size="9.5" font-weight="600" fill="var(--jd-amber)" font-family="var(--jd-font-mono)">不花大拍钱 · 2–3天</text>
    <!-- 3 硬广测 -->
    <rect x="450" y="66" width="132" height="122" rx="8" fill="var(--jd-surface)" stroke="var(--jd-accent)" stroke-width="2" />
    <rect x="450" y="66" width="132" height="26" rx="8" fill="var(--jd-accent)" />
    <text x="516" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">3 · 硬广测策略</text>
    <text x="460" y="110" font-size="10.5" font-weight="600" fill="var(--jd-accent)" font-family="var(--jd-font-sans)">类型不动只换需求</text>
    <text x="460" y="128" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">3 需求 × 2–3 条</text>
    <text x="460" y="143" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">过关：有人买/问价</text>
    <text x="460" y="176" font-size="9.5" font-weight="700" fill="var(--jd-accent)" font-family="var(--jd-font-mono)">第一笔真钱 · 1–2周</text>
    <!-- 4 单点放大 -->
    <rect x="602" y="66" width="124" height="122" rx="8" fill="var(--jd-surface)" stroke="var(--jd-green)" stroke-width="1.4" />
    <rect x="602" y="66" width="124" height="26" rx="8" fill="var(--jd-green)" />
    <text x="664" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="#F9F7F2" font-family="var(--jd-font-sans)">4 · 单点放大</text>
    <text x="612" y="110" font-size="10.5" font-weight="600" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">内核不动换外壳</text>
    <text x="612" y="128" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">3–5 个外壳 + 符号</text>
    <text x="612" y="143" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">磨超效 + 场景年历</text>
    <text x="612" y="176" font-size="9.5" font-weight="600" fill="var(--jd-green)" font-family="var(--jd-font-mono)">预算加码 · 2–4周</text>
    <!-- 5 多点开花 -->
    <rect x="744" y="66" width="120" height="122" rx="8" fill="var(--jd-surface)" stroke="var(--jd-ink)" stroke-width="1.4" />
    <rect x="744" y="66" width="120" height="26" rx="8" fill="var(--jd-ink)" />
    <text x="804" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="var(--jd-bg)" font-family="var(--jd-font-sans)">5 · 多点开花</text>
    <text x="754" y="110" font-size="10.5" font-weight="600" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">系列化 &amp; 矩阵化</text>
    <text x="754" y="128" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">权威升级·同框·叠壳</text>
    <text x="754" y="143" font-size="9.5" fill="var(--jd-ink-secondary)" font-family="var(--jd-font-sans)">细分人群 + 建词库</text>
    <text x="754" y="176" font-size="9.5" font-weight="600" fill="var(--jd-ink-muted)" font-family="var(--jd-font-mono)">最贵放最后 · 持续</text>
    <!-- 主流程箭头 -->
    <line x1="138" y1="127" x2="154" y2="127" stroke="var(--jd-ink-secondary)" stroke-width="1.6" marker-end="url(#arr-np-main)" />
    <line x1="284" y1="127" x2="300" y2="127" stroke="var(--jd-ink-secondary)" stroke-width="1.6" marker-end="url(#arr-np-main)" />
    <line x1="430" y1="127" x2="446" y2="127" stroke="var(--jd-ink-secondary)" stroke-width="1.6" marker-end="url(#arr-np-main)" />
    <line x1="582" y1="127" x2="598" y2="127" stroke="var(--jd-green)" stroke-width="2" marker-end="url(#arr-np-pass)" />
    <line x1="726" y1="127" x2="740" y2="127" stroke="var(--jd-ink-secondary)" stroke-width="1.6" marker-end="url(#arr-np-main)" />
    <!-- 阶段3 退回回路（红虚线） -->
    <path d="M 495 188 L 495 236 L 221 236 L 221 192" fill="none" stroke="var(--jd-danger)" stroke-width="1.8" stroke-dasharray="5,4" marker-end="url(#arr-np-back)" />
    <path d="M 367 236 L 367 192" fill="none" stroke="var(--jd-danger)" stroke-width="1.8" stroke-dasharray="5,4" marker-end="url(#arr-np-back)" />
    <!-- 底部两条判定说明框 -->
    <rect x="16" y="252" width="465" height="54" rx="8" fill="var(--vp-c-red-soft)" stroke="var(--jd-danger)" stroke-width="1" stroke-dasharray="4,3" />
    <text x="28" y="272" font-size="11" font-weight="700" fill="var(--jd-danger)" font-family="var(--jd-font-sans)">阶段 3 不过关（严禁往右走）：</text>
    <text x="28" y="292" font-size="10.5" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">退回阶段 1 换需求，或退回阶段 2 换到达需求的路径（换 PK 对象 / 换 USP 说法）</text>
    <rect x="496" y="252" width="368" height="54" rx="8" fill="var(--vp-c-green-soft)" stroke="var(--jd-green)" stroke-width="1" stroke-dasharray="4,3" />
    <text x="508" y="272" font-size="11" font-weight="700" fill="var(--jd-green)" font-family="var(--jd-font-sans)">阶段 3 过关（锁定「已验证内核」）：</text>
    <text x="508" y="292" font-size="10.5" fill="var(--jd-ink)" font-family="var(--jd-font-sans)">跑通的那几条成为底座，后续一切外壳与打磨全部挂在它身上</text>
  </svg>
</div>

---

## 二、落地速查卡：拿到新品就能照做

| 阶段 | 核心专项 | 交付物 | 过关标准 | 1 人节奏 |
| --- | --- | --- | --- | --- |
| **0. 事实卡** | 产品事实、合规红线 | 一页纸：能说什么、禁说什么、价格与交付周期 | 团队每人能脱口背出红线 | 半天 |
| **1. 定坐标** | 需求 → 人群 → 场景，加定大/小类型 | 需求地图（1 主需求 + 2 备选，写成用户原话）；定下团队养得起且能放主证据的生产方式 | 说得清「谁、在哪一刻、卡在哪」 | 2–3 天 |
| **2. 搭内核** | 痛点 → 品类 PK → USP → 1 个可见证据 | 每个需求一版最小内核（30 秒口播或 6 张图） | 说服链五关均有人接，至少一个证据可拍出来 | 2–3 天 |
| **3. 硬广测策略** | 锁定阶段 1 的类型，**只换需求** | 3 个需求 × 2–3 条，共 6–9 条 | 有人下单或主动问价/预约（按客单价定门槛） | 1–2 周 |
| **4. 单点放大** | 外壳类型、特征、符号动作、超级效果打磨、场景年历 | 同一验证过的内核套 3–5 个外壳 | 前 3 秒留存显著拉升，后段转化不掉 | 2–4 周 |
| **5. 多点开花** | 同框、权威升级、情绪精修、细分人群、建词库、叠壳 | 系列化、矩阵化产能 | 单条跑量后能持续批量出新 | 持续 |

### 阶段过关红黄绿线（放行还是退回，照表拍板）

| 阶段关口 | 🟢 绿线（立即放行进入下一步） | 🟡 黄线（原地补齐，暂不加码） | 🔴 红线（强制拦截 / 退回重做） |
| --- | --- | --- | --- |
| **阶段 0 事实卡** | 价格、规格、**可交付边界（能做/不能做）**、禁用词全员背熟，合规无漏洞 | 部分卖点边界含糊，待法务/产品确认 | 没写事实卡直接开写脚本或夸大承诺（埋下高退货地雷） |
| **阶段 1 定坐标** | 1 主需求 + 2 备选全为用户原话，搜索/评论/真实样本有据（绝不靠主观连乘拍脑袋） | 需求偏书面语或类型拍起来超出团队产能 | 无数据自嗨需求、标榜「全家适用」 |
| **阶段 2 搭内核** | 说服链五关齐备 + ≥1 个可直拍的可见证据 | 仅有口头卖点，缺实验/超效等视觉实证 | 跳过内核直接砸钱拍剧情或找达人 |
| **阶段 3 硬广测** | 稳定出单（1–5 单）或高客单稳定问价/留资，且首批交付退货率健康 | 有人点击/互动但零问价，需换 PK/USP 路径或报价承接方式 | 3 轮换需求仍零成交，或首单退货率爆表 → 退回重审产品与交付 |
| **阶段 4 单点放大** | 新外壳使 3s 完播提升且后段转化率不掉 | 完播拉高但转化折半（外壳与内核脱节） | 测通后继续拍同水平硬广，不锁内核换外壳 |

### 最快的三条铁律
1. **还没人买过，就绝不碰外壳。**
2. **转化差先查内核，前 3 秒差才查外壳。**
3. **一轮测试只改一个变量**；改了两处就分不清功劳归谁。

### 常见翻车与急救改法

| 翻车现象 | 典型表现 | 立即改法 |
| --- | --- | --- |
| 一上来搞大创意 | 第一周就拍剧情、找达人、铺系列 | 退回阶段 3，先用最朴素的硬广证明东西能卖 |
| 没定坐标就写稿 | 文案面向所有人：「送礼首选」「全家适用」 | 退回阶段 1，一条片只打一个人在某一刻的一个卡点 |
| 测不通就怪产品 | 动辄归因「品不行」「平台不给量」 | 先换需求、换 PK 与 USP 路径；换完三轮仍不通再议产品 |
| 测通后还在重拍 | 又重新写一条「水平差不多」的硬广 | 内核不动，只在它前面持续换外壳 |
| 词库建得太早 | 0→1 阶段就开始折腾效果词库、痛点词库 | 词库放到阶段 5，等跑出几十条放量素材后再系统建库 |

---

## 三、14 个要素在各阶段的投入深度矩阵

把 14 个要素铺到 5 个业务阶段里，规律一目了然：**坐标压在左侧，脚本居中，视觉集中在右侧**——与 [要素金字塔](/content/foundations/pyramid-model) 的层级依赖高度吻合。

<div style="margin: 20px 0; overflow-x: auto; font-size: 12.5px; line-height: 1.45;">
<table style="border-collapse: separate; border-spacing: 3px; width: 100%; min-width: 600px;">
  <thead>
    <tr>
      <th style="padding: 6px 8px; text-align: left; background: var(--jd-surface-soft); border-radius: 5px;">要素</th>
      <th style="padding: 6px 8px; background: var(--jd-surface-soft); border-radius: 5px;">1 定坐标</th>
      <th style="padding: 6px 8px; background: var(--jd-surface-soft); border-radius: 5px;">2 搭内核</th>
      <th style="padding: 6px 8px; background: var(--jd-surface-soft); border-radius: 5px;">3 硬广测</th>
      <th style="padding: 6px 8px; background: var(--jd-surface-soft); border-radius: 5px;">4 放大</th>
      <th style="padding: 6px 8px; background: var(--jd-surface-soft); border-radius: 5px;">5 开花</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 5px 8px; font-weight: 600;">需求</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.28); font-weight: 600; border-radius: 4px;">主做</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.10); border-radius: 4px;">挂载</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.28); font-weight: 600; border-radius: 4px;">唯一变量</td><td style="padding: 5px 8px; background: var(--jd-surface-soft); border-radius: 4px;">锁定</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.16); border-radius: 4px;">拓宽</td></tr>
    <tr><td style="padding: 5px 8px; font-weight: 600;">人群</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.28); font-weight: 600; border-radius: 4px;">主做</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.10); border-radius: 4px;">挂载</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.10); border-radius: 4px;">随需求走</td><td style="padding: 5px 8px; background: var(--jd-surface-soft); border-radius: 4px;">锁定</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.28); font-weight: 600; border-radius: 4px;">细分</td></tr>
    <tr><td style="padding: 5px 8px; font-weight: 600;">场景</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.28); font-weight: 600; border-radius: 4px;">主做</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.10); border-radius: 4px;">一句代入</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.10); border-radius: 4px;">随需求走</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.28); font-weight: 600; border-radius: 4px;">时节年历</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.16); border-radius: 4px;">新场景</td></tr>
    <tr><td style="padding: 5px 8px; font-weight: 600;">类型</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.28); font-weight: 600; border-radius: 4px;">定大/小类型</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.10); border-radius: 4px;">按型写内核</td><td style="padding: 5px 8px; background: var(--jd-surface-soft); border-radius: 4px;">不换</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.28); font-weight: 600; border-radius: 4px;">外壳类型主做</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.28); font-weight: 600; border-radius: 4px;">叠壳</td></tr>
    <tr><td style="padding: 5px 8px; font-weight: 600;">特征</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.10); border-radius: 4px;">1 个名词化</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.28); font-weight: 600; border-radius: 4px;">金句、包装</td><td style="padding: 5px 8px; background: rgba(184,74,57,0.16); border-radius: 4px;">词库</td></tr>
    <tr><td style="padding: 5px 8px; font-weight: 600;">痛点</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.12); border-radius: 4px;">收原话</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.32); font-weight: 600; border-radius: 4px;">主做</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.12); border-radius: 4px;">随需求走</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.12); border-radius: 4px;">打磨</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.22); border-radius: 4px;">痛点库</td></tr>
    <tr><td style="padding: 5px 8px; font-weight: 600;">品类 PK</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.12); border-radius: 4px;">记老办法</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.32); font-weight: 600; border-radius: 4px;">主做</td><td style="padding: 5px 8px; background: var(--jd-surface-soft); border-radius: 4px;">锁定</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.12); border-radius: 4px;">画面化</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.22); border-radius: 4px;">PK 库</td></tr>
    <tr><td style="padding: 5px 8px; font-weight: 600;">USP</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.32); font-weight: 600; border-radius: 4px;">主做 1 + 3</td><td style="padding: 5px 8px; background: var(--jd-surface-soft); border-radius: 4px;">锁定</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.12); border-radius: 4px;">补 N</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.22); border-radius: 4px;">衰退时换</td></tr>
    <tr><td style="padding: 5px 8px; font-weight: 600;">权威</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.22); border-radius: 4px;">只用免费项</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.12); border-radius: 4px;">攒真实反馈</td><td style="padding: 5px 8px; background: rgba(184,122,30,0.32); font-weight: 600; border-radius: 4px;">花钱请人</td></tr>
    <tr><td style="padding: 5px 8px; font-weight: 600;">同框</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.10); border-radius: 4px;">不出戏</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.20); border-radius: 4px;">调人调场</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.32); font-weight: 600; border-radius: 4px;">主做</td></tr>
    <tr><td style="padding: 5px 8px; font-weight: 600;">超级效果</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.20); border-radius: 4px;">看品类*</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.10); border-radius: 4px;">普通即够</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.32); font-weight: 600; border-radius: 4px;">磨成 S 级</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.20); border-radius: 4px;">SOP 化</td></tr>
    <tr><td style="padding: 5px 8px; font-weight: 600;">实验</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.20); border-radius: 4px;">看品类*</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.10); border-radius: 4px;">一个即够</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.32); font-weight: 600; border-radius: 4px;">补全清单</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.20); border-radius: 4px;">换新实验</td></tr>
    <tr><td style="padding: 5px 8px; font-weight: 600;">符号动作</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.32); font-weight: 600; border-radius: 4px;">主做</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.20); border-radius: 4px;">换新动作</td></tr>
    <tr><td style="padding: 5px 8px; font-weight: 600;">情绪</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.10); border-radius: 4px;">别跑偏</td><td style="padding: 5px 8px; color: var(--jd-ink-muted);">—</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.20); border-radius: 4px;">定峰与终</td><td style="padding: 5px 8px; background: rgba(45,106,79,0.32); font-weight: 600; border-radius: 4px;">精修曲线</td></tr>
  </tbody>
</table>
</div>

> *注：赤陶色 = 全局坐标层；暖杏黄 = 脚本五关；森林绿 = 视觉五证据。超级效果与实验在阶段 2 内核里**至少要有一个**：结果一眼可见的品类选超级效果，结果不可见的品类选实验。唯一两头都很深的是[类型](/content/elements/e03-type)：阶段 1 定「大/小类型」（生产方式），阶段 4 做「外壳类型」（前 3 秒开场）。

---

## 四、卡关分诊表：卡在哪一关，下一个专项就做哪个

当内容发出后数据卡顿，不要全盘推翻重拍。**一次只修卡得最死的那一关**——前面的关没过，修后面的关纯属白费，因为观众根本没留到那一秒。

| 数据表现 | 观众内心的卡点 | 下一个立刻启动的专项 |
| --- | --- | --- |
| **前 3 秒就划走** | 「这跟我有什么关系？」 | 若内核已验证：做外壳（外壳类型、符号动作、开头超级效果）。若未验证：先查[需求](/content/elements/e01-demand)是否喊错了人 |
| **看到中段就流失** | 「我有这个问题吗？什么时候用？」 | [痛点](/content/elements/e05-pain-point) + [场景](/content/elements/e06-scenario)：把书面语换成用户原话，补上那一刻的真实画面 |
| **看完后评论问「和 XX 有啥区别」** | 「为什么不用老办法？你凭啥更好？」 | [品类 PK](/content/elements/e07-category-pk) + [USP](/content/elements/e08-usp)：换更痛的 PK 对象，把 USP 压成一句秒懂的话 |
| **评论反复质疑「真的假的」** | 「我凭什么相信你？」 | [实验](/content/elements/e12-experiment) + [权威](/content/elements/e09-authority)：先补一个当面演出的低成本实验，再补免费权威 |
| **有人问价但很少下单** | 「现在买值不值？麻不麻烦？」 | 品类 PK 里的「好换」+ [场景](/content/elements/e06-scenario)截止日：降低行动门槛，给出此刻下单的理由 |

---

## 五、第一性原理：为什么必须是这个顺序

这套顺序不是经验拍脑袋，而是由三条商业常识推出来的：

1. **资源有限，每个专项都在花真钱。** 任何动作启动前都要问：这笔投入能帮我规避一个多大的错误？
2. **依赖决定先后——越靠前错了，后面全白干。** 需求选错，USP 写得天花乱坠也是对空气说话；内核没过关，外壳拉来十万流量也是零转化。地基歪了，装修越贵亏得越惨。
3. **便宜的步骤必须先试掉最致命的假设。** 新品最大的不确定性不是镜头美不美，而是「到底有没有人为这件事掏钱」。最土的硬广就能低成本给出答案，验证通过后再把预算砸到放量杠杆上。

打个直观的比方：开一家社区面馆，绝不会先花十万做门头装修请达人探店，而是先支个早市摊试口味（定坐标 + 硬广测）。卖得动了再升级招牌和动线（外壳放大）；生意稳了才开分店请代言（多点开花）。摆了两周没人吃，应该换口味或换地段，而不是换招牌颜色。

---

## 六、三个跨类目案例对照

同一个 6 步顺序，落到不同类目时，**真正发生变化的只有两件事：内核放什么证据、阶段 3 用什么门槛判断「有人买」**。

| 维度 | [定制冰箱贴](/content/cases/custom-magnet) | [定制歌曲](/content/cases/custom-song) | [医美注射 IP](/content/cases/medical-aesthetics) |
| --- | --- | --- | --- |
| **阶段 0 事实卡最重红线** | 79 元；发夹等配饰可做，脸上的痣做不出，严禁承诺 | 299 / 520 / 2980 三档；前两档绝不提制作方式与「真人演唱」；7 天出歌 | 不做治疗前后对比，患者不出镜，不用名额限时；投放版须有医疗广告审查证明 |
| **阶段 1 主需求与类型** | 主需求「闺蜜结婚伴娘送新娘」；图文 · 照片对成品 | 主需求「女生送男友生日」（经 280 条小红书实证盘子修正，推翻早期拍脑袋排序）；图文 · 聊天截图 + 实物 | 主需求「想打针但怕被推卡」；真人口播 · 诊室坐播 |
| **结果长在哪里** | 长在实物上，一眼看得见 | 长在收礼人的表情与反应里 | 长在脸上，但受法规约束不能直接演 |
| **阶段 2 内核核心证据** | **超级效果**：照片对成品的那一下对比 | **情绪 + 截图实验**：问卷暗号真写进歌词 + 收礼人反应 | **笃定 + 免费权威 + 验真实验**：讲风险、医生名牌、当面拆盒验真 |
| **阶段 3 过关门槛** | 79 元冲动价位，直接看**下单数** | 客单价较高，主推 520 档，先看**私信问价**再看成交 | 线下履约，看**私信领须知与预约面诊人数** |
| **阶段 4 单点放大** | 换外壳（伴娘团对号入座、五年口红对比、拆箱）；开婚季/七夕年历 | 换评论区体、聊天截图开场、拆礼视频；节日提前 2–4 周排期 | 6 个外壳（劝退、划单、黑话翻译）只换前 5 秒测；固定「红笔划掉」符号动作 |
| **阶段 5 最晚才花钱的事** | 细分宠物/情侣/新家与企业批量单 | 2980 真人歌手演唱 + MV 拍摄与歌手出镜 | 护士长/咨询师双人同框对话；获批审查证明后开投放版 |

---

## 七、不同人手配置如何起步

- **1 个人、两周（极简启动）**：半天写事实卡；2 天刷评论区、搜索联想词与同行 Top 20 前 10 秒写出需求地图并选定做得起的类型；2 天填出 3 版最小内核；剩余时间日更硬广，**只换需求，其余专项一概不碰**。
- **3 个人、一个月（小队推进）**：1 人负责坐标与内核（策略）、1 人负责拍剪（制作）、1 人负责发布与数据统计（运营）。第 1 周同上，第 2–3 周硬广验证，第 4 周锁定过关内核，正式启动首个外壳专项。

### 四个需要调整顺序的例外情形
1. **老品换平台/换账号**：内核已被验证过，复核坐标后可直接从阶段 4 起步。
2. **几十元的冲动低价标品**：用户几乎不过完整说服链、看到就买，外壳与超级效果需在阶段 3 一并上场。
3. **极度同质化的红海品类**：同行都在喊同一个需求时，USP 与品类 PK 必须前置到阶段 1 一起定，否则只是在帮竞品教育市场。
4. **强个人 IP**：人设本身自带外壳与权威，人设片可在阶段 3 与硬广并行发，但最终转化仍由内核承接。

---

## 八、理论溯源与 AI 中台落地

- **最危险假设优先验证**：精益创业强调先用最低成本测试「如果错掉、整件事就崩盘」的核心假设。在新品内容中，这几乎永远是「这群人在这一刻愿不愿意为此掏钱」（坐标）。
- **消费者认知五级**：新品观众大多处于「不知道有问题」或「刚察觉问题」的前两级，所以阶段 2 内核必须按「痛点 → 品类 PK → USP」展开，绝不能一上来报品牌名和参数。
- **对 AI 与素材中台的意义**：每个产品在中台挂一个 `current_stage` 字段——阶段 1 只调用需求/人群/场景拆解提示词，阶段 4 才开放外壳与视觉专项；过关门槛写成看板触发器；卡关分诊表可直接由完播曲线 + 评论区高频词驱动 AI 初判、人工复核。

---

## 自检问题

- [ ] 能否完整说出新品 6 个阶段及其对应的过关标准？
- [ ] 能否向老板解释清楚，为什么内核未验证前绝不能先拍外壳？
- [ ] 能否说清「类型」的哪两层定在阶段 1、哪一层留到阶段 4？
- [ ] 面对「前 3 秒完播极高但零问价」的素材，下一步该做什么专项，为什么？

---

## 顺滑阅读导航

- **上一篇**：[串起 14 要素拆一条 48 秒片](/content/workflow/case-walkthrough)
- **下一篇**：[内容制作流程 SOP](/content/workflow/production-sop)（进入单一专项后的十阶段标准作业飞轮）
- **返回中枢**：[内容营销科学交互总控台](/content-science) ｜ [知识库首页（52 篇）](/content/) ｜ [双平台算法机制与要素权重对照](/content/overview/dual-platform-science)
- **相关实战**：[测新与控制变量](/content/workflow/testing-and-attribution) ｜ [90 天落地路线图与模板](/content/playbook/roadmap-templates)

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
<a class="jd-backlink-chip" href="/content/overview/dual-platform-science"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">双平台算法机制与要素权重对照：抖音千川 × 小红书搜索</span></a>
<a class="jd-backlink-chip" href="/content/foundations/pyramid-model"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">要素金字塔 2.0</span></a>
<a class="jd-backlink-chip" href="/content/elements/e03-type"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">03 类型：按生产方式划分的落地桥梁</span></a>
<a class="jd-backlink-chip" href="/content/elements/e01-demand"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">01 需求：用户掏钱的那个原点理由</span></a>
<a class="jd-backlink-chip" href="/content/elements/e05-pain-point"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">05 痛点：水面下的认知边界与痛点原理法</span></a>
<a class="jd-backlink-chip" href="/content/elements/e06-scenario"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">06 场景：三类时间尺度、三位置分工与时节年历</span></a>
<a class="jd-backlink-chip" href="/content/elements/e07-category-pk"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">07 品类 PK：比解法不比品牌的先破后立术（升级 AABD）</span></a>
<a class="jd-backlink-chip" href="/content/elements/e08-usp"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">08 USP：1+3+N 凳子结构、交付性三标准与防反噬闭环</span></a>
<a class="jd-backlink-chip" href="/content/elements/e12-experiment"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">12 实验：四级实拍实验光谱与防怀疑证据指南</span></a>
<a class="jd-backlink-chip" href="/content/elements/e09-authority"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">09 权威：人场事六宫格与多层免费背书叠法</span></a>
</div>
</div>
<div class="jd-backlinks-col">
<div class="jd-backlinks-col-title">站内引用本文的篇章 <span class="jd-backlinks-count">7</span></div>
<div class="jd-backlinks-chips">
<a class="jd-backlink-chip" href="/content/"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">内容营销科学 · 知识库总览</span></a>
<a class="jd-backlink-chip" href="/content/cases/"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">类目实战总览与跨类目要素借鉴</span></a>
<a class="jd-backlink-chip" href="/content/cases/medical-aesthetics"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">实战 03 · 医美医院 IP 全链路作战手册</span></a>
<a class="jd-backlink-chip" href="/content/elements/global-summary"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">全局四要素总览：需求 · 人群 · 类型 · 特征</span></a>
<a class="jd-backlink-chip" href="/content/playbook/roadmap-templates"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">90 天落地路线图与 13 张可复制表格模板</span></a>
<a class="jd-backlink-chip" href="/content/workflow/case-walkthrough"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">串起 14 要素拆一条 48 秒片</span></a>
<a class="jd-backlink-chip" href="/content/workflow/production-sop"><span class="jd-backlink-pillar">内容科学</span><span class="jd-backlink-name">内容制作流程 SOP</span></a>
</div>
</div>
</div>
</section>
<!-- BACKLINKS:END -->
