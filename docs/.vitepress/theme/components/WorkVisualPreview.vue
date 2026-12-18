<script setup lang="ts">
import type { WorkVisualId } from '../../data/brandHome'

defineProps<{
  visualId: WorkVisualId
  compact?: boolean
}>()

const guideMenu = [
  { label: '学习路线图', active: true },
  { label: '大模型与 Prompt', active: false },
  { label: 'Agent Skills', active: false },
  { label: 'MCP 协议实战', active: false },
  { label: 'RAG 知识库', active: false },
  { label: '电商 AI 落地', active: false },
]

const guideCards = [
  { num: '01', title: 'AI 100 概念', pct: '84%', accent: true },
  { num: '02', title: 'Agent Skills', pct: '74%', accent: false },
  { num: '03', title: 'MCP 工具链', pct: '68%', accent: false },
  { num: '04', title: '商业案例库', pct: '92%', accent: false },
]

const paretoBars = [
  { tier: 'S', pct: '54%', height: '86%', cls: 'is-s' },
  { tier: 'A', pct: '27%', height: '58%', cls: 'is-a' },
  { tier: 'B', pct: '13%', height: '31%', cls: 'is-b' },
  { tier: 'C', pct: '6%', height: '16%', cls: 'is-c' },
]

const xuanpinUeSteps = [
  { label: '售价 P', val: '¥128', left: '0%', width: '100%', cls: 'is-rev' },
  { label: '税费+投流', val: '-¥54', left: '57%', width: '43%', cls: 'is-cost' },
  { label: '成本+履约', val: '-¥34', left: '31%', width: '26%', cls: 'is-cost' },
  { label: '首单真净利', val: '¥39.6', left: '0%', width: '31%', cls: 'is-net' },
]

const xuanpinGates = [
  { code: 'G1', label: '≤30万资金', pass: true },
  { code: 'G2', label: 'M_roi≥1.35x', pass: true },
  { code: 'G3', label: '合规零红线', pass: true },
  { code: 'AUC', label: '1.00 实证', pass: true },
]

const csPyramidLayers = [
  { label: '顶层 · 全局 4 要素', code: '01–04', width: '58%', cls: 'is-top' },
  { label: '中层 · 脚本 5 要素', code: '05–09', width: '78%', cls: 'is-mid' },
  { label: '底层 · 视觉 5 要素', code: '10–14', width: '100%', cls: 'is-bot' },
]

const csHeatStars = [
  { id: '01', grade: 's' },
  { id: '02', grade: 's' },
  { id: '03', grade: 'a' },
  { id: '04', grade: 's' },
  { id: '05', grade: 's' },
  { id: '06', grade: 'a' },
  { id: '07', grade: 'a' },
  { id: '08', grade: 's' },
  { id: '09', grade: 'a' },
  { id: '10', grade: 's' },
  { id: '11', grade: 's' },
  { id: '12', grade: 'a' },
  { id: '13', grade: 'b' },
  { id: '14', grade: 's' },
]

const csDualTracks = [
  { name: '外壳 · 前 3s 吸睛', val: '88%', width: '88%', cls: 'is-shell' },
  { name: '内核 · 15–40s 转化', val: '94%', width: '94%', cls: 'is-core' },
]

const wfInputs = [
  { k: 'INPUT 01', v: '信源雷达' },
  { k: 'INPUT 02', v: '一线实证' },
]

const wfOutputs = [
  { k: 'OUT 01', v: '深度长文' },
  { k: 'OUT 02', v: '矩阵资产' },
]

const brandSenses = [
  { code: '视', label: '符号', pct: '94%', cls: 'is-red' },
  { code: '听', label: '音律', pct: '78%', cls: 'is-gold' },
  { code: '嗅', label: '香氛', pct: '86%', cls: 'is-red' },
  { code: '触', label: '肌理', pct: '90%', cls: 'is-gold' },
  { code: '味', label: '记忆', pct: '72%', cls: 'is-ivory' },
]

const brandCases = [
  { tag: '美妆投放', name: 'HFP 复购拷问', metric: 'ROI→LTV' },
  { tag: '情绪资产', name: '泡泡玛特盲盒', metric: 'IP 溢价' },
  { tag: '重服务', name: '多抓鱼 C2B2C', metric: '高粘会员' },
  { tag: '周期跃迁', name: '消费升降级带', metric: '银弹破圈' },
]

const consumerTriad = [
  { code: 'L1', title: '心理底层机制', desc: '五感·阈限·图式·介入度·心理账户', cls: 'is-red' },
  { code: 'L2', title: '定性田野洞察', desc: '1000+ 差评挖矿 · 真实经历深访', cls: 'is-gold' },
  { code: 'L3', title: '定量交叉证伪', desc: '72h 控制变量 A/B · 显著性防假象', cls: 'is-green' },
]

const consumerChecks = [
  { name: '15 概念对照总表', val: 'PASS' },
  { name: 'AI 72h 实测流', val: '≤¥3k' },
  { name: '假门/定价检验', val: 'PSM+CBC' },
  { name: '全球循证信源', val: '7 机构' },
]
</script>

<template>
  <div class="work-visual" :class="[`vis-${visualId}`, { 'is-compact': compact }]" aria-hidden="true">
    <!-- 01. 《AI 商业指南》：微缩知识库侧边栏 + 概念卡片矩阵 -->
    <div v-if="visualId === 'guide'" class="vis-browser">
      <div class="vis-topbar">
        <span class="dot"></span><span class="dot"></span><span class="dot"></span>
        <span class="vis-url">junday.net/guide/</span>
        <span class="vis-pill-live">200+ CONCEPTS</span>
      </div>
      <div class="guide-shell">
        <aside class="guide-sidebar">
          <div class="gs-title">AI 商业指南</div>
          <div
            v-for="item in guideMenu"
            :key="item.label"
            class="gs-item"
            :class="{ active: item.active }"
          >
            <span></span>{{ item.label }}
          </div>
        </aside>
        <div class="guide-main">
          <div class="gm-hero">
            <div class="gm-kicker">FOUNDER HANDBOOK · V2026</div>
            <div class="gm-h">用 AI 重构业务效率的完整地图</div>
          </div>
          <div class="gm-cards">
            <div
              v-for="card in guideCards"
              :key="card.num"
              class="gm-card"
              :class="{ 'is-accent': card.accent }"
            >
              <div class="gc-num">{{ card.num }}</div>
              <div class="gc-t">{{ card.title }}</div>
              <div class="gc-bar"><i :style="{ width: card.pct }"></i></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 01-B. 《内容营销科学 · 14 要素拆解体系》：暗黑 4:3 金字塔 × 14 星阵 × 外壳内核双轨仪表盘 -->
    <div v-else-if="visualId === 'content-science'" class="cs-board">
      <div class="cs-head">
        <div>
          <div class="cs-kicker">14 ELEMENTS · 3 CORE MODELS</div>
          <div class="cs-title">内容营销科学拆解仪表盘</div>
        </div>
        <div class="cs-badge-box">
          <div class="cs-badge-top">53 篇 · 双平台实证</div>
          <span class="cs-badge-sub">S×S×S · PRIVATE</span>
        </div>
      </div>

      <div class="cs-body-grid">
        <!-- 左：金字塔三层结构 + 14 要素热力星阵 -->
        <div class="cs-panel">
          <div class="cs-panel-k">金字塔三层 × 14 要素热力星阵</div>
          <div class="cs-pyramid">
            <div
              v-for="layer in csPyramidLayers"
              :key="layer.code"
              class="cs-pyr-bar"
              :class="layer.cls"
              :style="{ width: layer.width }"
            >
              <span>{{ layer.label }}</span>
              <i>{{ layer.code }}</i>
            </div>
          </div>
          <div class="cs-star-grid">
            <span
              v-for="star in csHeatStars"
              :key="star.id"
              class="cs-star-cell"
              :class="`is-${star.grade}`"
            >
              {{ star.id }}
            </span>
          </div>
        </div>

        <!-- 右：外壳 × 内核双轨指标 + 乘法木桶方程 -->
        <div class="cs-panel">
          <div class="cs-panel-k">外壳 × 内核双轨指标</div>
          <div class="cs-tracks">
            <div v-for="tr in csDualTracks" :key="tr.name" class="cs-track-item">
              <div class="cs-track-row">
                <span>{{ tr.name }}</span>
                <strong>{{ tr.val }}</strong>
              </div>
              <div class="cs-track-rail">
                <i :class="tr.cls" :style="{ width: tr.width }"></i>
              </div>
            </div>
          </div>
          <div class="cs-eq-chip">
            <span>乘法产能</span>
            <strong>∏ Eᵢ = 8.4×</strong>
          </div>
        </div>
      </div>

      <div class="cs-foot">
        <span class="cs-foot-pill"><i></i>全局 01–04</span>
        <span class="cs-foot-pill is-gold"><i></i>脚本 05–09</span>
        <span class="cs-foot-pill is-red"><i></i>视觉 10–14</span>
        <span class="cs-foot-lock">私享门控</span>
      </div>
    </div>

    <!-- 02. 《Product Selection OS（V3.0 正交实证版）》：暗黑 4:3 微缩 V3.0 正交仪表盘 -->
    <div v-else-if="visualId === 'xuanpin'" class="xp-board">
      <div class="xp-head">
        <div>
          <div class="xp-kicker">V3.0 ORTHOGONAL · 6 PILLARS</div>
          <div class="xp-title">V3.0 正交实证选品引擎</div>
        </div>
        <div class="xp-dial">
          <div class="xp-grades">
            <span class="xp-g-s">S</span>
            <span class="xp-g-sep">/</span>
            <span class="xp-g-d">D</span>
          </div>
          <span class="xp-score">88.8 · PASS</span>
        </div>
      </div>

      <div class="xp-body-grid">
        <!-- 左：微型单单真净利 UE 瀑布 -->
        <div class="xp-panel">
          <div class="xp-panel-k">UE 瀑布 · 单单真净利</div>
          <div class="xp-wf-list">
            <div v-for="step in xuanpinUeSteps" :key="step.label" class="xp-wf-row">
              <span class="xp-wf-lbl">{{ step.label }}</span>
              <span class="xp-wf-track">
                <i
                  class="xp-wf-bar"
                  :class="step.cls"
                  :style="{ left: step.left, width: step.width }"
                ></i>
              </span>
              <span class="xp-wf-val" :class="step.cls">{{ step.val }}</span>
            </div>
          </div>
        </div>

        <!-- 右：30 万冷启动水位 + 生命线熔断指示 -->
        <div class="xp-panel">
          <div class="xp-panel-k">冷启动 30 万资金水位</div>
          <div class="xp-cap-row">
            <strong>¥18.0万</strong>
            <span>/ 30万上限</span>
          </div>
          <div class="xp-meter">
            <div class="xp-meter-fill" style="width: 60%"></div>
            <span class="xp-meter-redline"></span>
          </div>
          <div class="xp-ltv-chip">
            <span>双路线真金门</span>
            <strong>复利 × 现金牛</strong>
          </div>
        </div>
      </div>

      <div class="xp-foot">
        <span v-for="gate in xuanpinGates" :key="gate.code" class="xp-gate-pill">
          <i></i>{{ gate.code }} {{ gate.label }}
        </span>
      </div>
    </div>

    <!-- 03. 《企业最小盈利模型分析》：S/A/B/C 帕累托柱状图 + 经营毛利仪表盘 -->
    <div v-else-if="visualId === 'mpm'" class="mpm-board">
      <div class="mpm-head">
        <div>
          <div class="mpm-kicker">PARETO PROFIT ENGINE</div>
          <div class="mpm-title">经营毛利 S / A / B / C 分级矩阵</div>
        </div>
        <div class="mpm-kpi">
          <span class="kpi-val">81.4%</span>
          <span class="kpi-lbl">TOP 20% 贡献</span>
        </div>
      </div>

      <div class="mpm-chart-area">
        <svg class="mpm-curve" viewBox="0 0 280 96" preserveAspectRatio="none">
          <path
            d="M 18 76 C 65 34, 128 20, 196 14 L 262 11"
            fill="none"
            stroke="#e89a72"
            stroke-width="2"
            stroke-dasharray="4 2"
          />
          <circle cx="38" cy="54" r="3.5" fill="#e37965" />
          <circle cx="106" cy="27" r="3.5" fill="#e89a72" />
          <circle cx="176" cy="16" r="3" fill="#f0b681" />
          <circle cx="244" cy="12" r="2.8" fill="#f2c48d" />
        </svg>

        <div class="mpm-bars">
          <div v-for="bar in paretoBars" :key="bar.tier" class="mpm-bar-col">
            <div class="mpm-bar" :class="bar.cls" :style="{ height: bar.height }">
              <span>{{ bar.tier }}</span>
            </div>
            <span class="mpm-lbl">{{ bar.pct }}</span>
          </div>
        </div>
      </div>

      <div class="mpm-foot">
        <span>点 · 单点打穿</span>
        <span>线 · 产品延伸</span>
        <span>面 · 品牌复利</span>
      </div>
    </div>

    <!-- 03. 《AI × 内容营销工程化实践》：多 Agent 节点连线工作流拓扑 -->
    <div v-else-if="visualId === 'workflow'" class="wf-canvas">
      <div class="wf-head">
        <span class="wf-tag">MULTI-AGENT CONTENT PIPELINE</span>
        <span class="wf-badge">80% AI / 20% HUMAN</span>
      </div>

      <div class="wf-graph">
        <svg class="wf-lines" viewBox="0 0 320 150" preserveAspectRatio="none">
          <path class="wf-wire" d="M 68 46 C 106 46, 108 75, 134 75" />
          <path class="wf-wire" d="M 68 108 C 106 108, 108 75, 134 75" />
          <path class="wf-wire is-accent" d="M 192 75 C 216 75, 220 46, 244 46" />
          <path class="wf-wire is-accent" d="M 192 75 C 216 75, 220 108, 244 108" />
        </svg>

        <div class="wf-col">
          <div v-for="inp in wfInputs" :key="inp.k" class="wf-node">
            <span class="wf-dot"></span>
            <div>
              <div class="wn-k">{{ inp.k }}</div>
              <div class="wn-v">{{ inp.v }}</div>
            </div>
          </div>
        </div>

        <div class="wf-col is-center">
          <div class="wf-node is-core">
            <div class="wn-core-ring"></div>
            <div class="wn-k">ORCHESTRATOR</div>
            <div class="wn-v">观点推演 & 审美质检</div>
          </div>
        </div>

        <div class="wf-col">
          <div v-for="out in wfOutputs" :key="out.k" class="wf-node is-out">
            <div class="wn-k">{{ out.k }}</div>
            <div class="wn-v">{{ out.v }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 04. 《消费者研究 · 行为心理 × 定性 × 定量交叉验证》：暗黑 4:3 三层验证矩阵仪表盘 -->
    <div v-else-if="visualId === 'consumer'" class="con-board">
      <div class="con-head">
        <div>
          <div class="con-kicker">CONSUMER SCIENCE · TRIANGULATION OS</div>
          <div class="con-title">心理机制 × 定性 × 定量交叉验证矩阵</div>
        </div>
        <div class="con-badge-box">
          <div class="con-badge-top">12 篇 · 12 R2 图</div>
          <span class="con-badge-sub">EVIDENCE · PRIVATE</span>
        </div>
      </div>

      <div class="con-body-grid">
        <!-- 左：心理机制 × 定性 × 定量三层矩阵 -->
        <div class="con-panel">
          <div class="con-panel-k">三层闭环矩阵 · TRIAD MATRIX</div>
          <div class="con-triad-list">
            <div v-for="row in consumerTriad" :key="row.code" class="con-triad-row" :class="row.cls">
              <span class="con-triad-code">{{ row.code }}</span>
              <div class="con-triad-copy">
                <strong>{{ row.title }}</strong>
                <span>{{ row.desc }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 右：7 段路径与循证指标卡 -->
        <div class="con-panel">
          <div class="con-panel-k">循证验证指标 · SCIENTIFIC CHECKS</div>
          <div class="con-check-grid">
            <div v-for="ck in consumerChecks" :key="ck.name" class="con-check-cell">
              <span class="con-check-name">{{ ck.name }}</span>
              <strong class="con-check-val">{{ ck.val }}</strong>
            </div>
          </div>
          <div class="con-eq-chip">
            <span>戳穿问卷高估</span>
            <strong>−20% BIAS</strong>
          </div>
        </div>
      </div>

      <div class="con-foot">
        <span class="con-foot-pill"><i></i>4 大模块 12 篇</span>
        <span class="con-foot-pill is-gold"><i></i>7 段决策路径</span>
        <span class="con-foot-pill is-green"><i></i>72h 定量实验</span>
        <span class="con-foot-lock">私享门控</span>
      </div>
    </div>

    <!-- 06. 《品牌研究 · 长期资产与心智溢价体系》：暗黑 4:3 品牌资产微缩仪表盘 -->
    <div v-else class="br-board">
      <div class="br-head">
        <div>
          <div class="br-kicker">BRAND ASSETS · PRICING POWER OS</div>
          <div class="br-title">品牌溢价与五感心智资产仪表盘</div>
        </div>
        <div class="br-badge-box">
          <div class="br-badge-top">10 篇 · 10 R2 图</div>
          <span class="br-badge-sub">ASSET · PRIVATE</span>
        </div>
      </div>

      <div class="br-body-grid">
        <!-- 左：品牌溢价曲线 + 五感心智锚点 -->
        <div class="br-panel">
          <div class="br-panel-k">品牌溢价跃迁曲线 · 流量→资产</div>
          <div class="br-curve-wrap">
            <svg class="br-curve-svg" viewBox="0 0 180 54" preserveAspectRatio="none">
              <defs>
                <linearGradient id="brCurveFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#D9624F" stop-opacity="0.34" />
                  <stop offset="100%" stop-color="#D9624F" stop-opacity="0.02" />
                </linearGradient>
              </defs>
              <path
                d="M 4 46 C 36 44, 58 34, 92 24 C 122 15, 148 10, 174 6 L 174 52 L 4 52 Z"
                fill="url(#brCurveFill)"
              />
              <path
                d="M 4 46 C 36 44, 58 34, 92 24 C 122 15, 148 10, 174 6"
                fill="none"
                stroke="#D9624F"
                stroke-width="2"
                stroke-linecap="round"
              />
              <circle cx="48" cy="39" r="2.6" fill="#E5A93C" />
              <circle cx="106" cy="20" r="2.8" fill="#D9624F" />
              <circle cx="172" cy="6.5" r="3.2" fill="#F6D58F" />
            </svg>
            <div class="br-curve-tags">
              <span>银弹切入</span>
              <span>五感溢价</span>
              <span class="is-gold">心智复利</span>
            </div>
          </div>

          <div class="br-sense-row">
            <div v-for="s in brandSenses" :key="s.code" class="br-sense-chip" :class="s.cls">
              <strong>{{ s.code }}</strong>
              <span>{{ s.label }}</span>
            </div>
          </div>
        </div>

        <!-- 右：四大经典消费品拆解矩阵 -->
        <div class="br-panel">
          <div class="br-panel-k">经典消费案例矩阵 · 4 DEEP CASES</div>
          <div class="br-case-grid">
            <div v-for="c in brandCases" :key="c.name" class="br-case-cell">
              <div class="br-case-top">
                <span class="br-case-tag">{{ c.tag }}</span>
                <span class="br-case-metric">{{ c.metric }}</span>
              </div>
              <div class="br-case-name">{{ c.name }}</div>
            </div>
          </div>
          <div class="br-eq-chip">
            <span>高毛利护城河</span>
            <strong>GM +18% ~ 35%</strong>
          </div>
        </div>
      </div>

      <div class="br-foot">
        <span class="br-foot-pill"><i></i>银弹向上延伸</span>
        <span class="br-foot-pill is-gold"><i></i>五感心智锚点</span>
        <span class="br-foot-pill is-ivory"><i></i>预期兴奋曲线</span>
        <span class="br-foot-lock">私享门控</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.work-visual {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif;
}

.vis-guide {
  background: linear-gradient(145deg, #ebe6dc 0%, #ded7ca 100%);
}

.vis-content-science {
  background: linear-gradient(145deg, #111317 0%, #1f1715 100%);
}

.vis-xuanpin {
  background: linear-gradient(145deg, #121418 0%, #1d1817 100%);
}

.vis-mpm {
  background: linear-gradient(145deg, #1b1d22 0%, #242120 100%);
}

.vis-workflow {
  background: linear-gradient(145deg, #17191c 0%, #202329 100%);
}

.vis-consumer {
  background: linear-gradient(145deg, #101518 0%, #15211d 55%, #1c1815 100%);
}

.vis-brand {
  background: linear-gradient(145deg, #111216 0%, #201615 58%, #1d1a14 100%);
}

/* --- 01: AI 商业指南 --- */
.vis-browser {
  width: 100%;
  height: 100%;
  background: #faf8f3;
  border-radius: 10px;
  border: 1px solid rgba(23, 22, 20, 0.14);
  box-shadow: 0 12px 28px rgba(23, 22, 20, 0.12);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: #171614;
}

.vis-topbar {
  height: 24px;
  padding: 0 10px;
  background: #f0ece3;
  border-bottom: 1px solid rgba(23, 22, 20, 0.08);
  display: flex;
  align-items: center;
  gap: 5px;
}

.vis-topbar .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(23, 22, 20, 0.22);
}

.vis-url {
  margin-left: 6px;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 9px;
  color: #6b655d;
}

.vis-pill-live {
  margin-left: auto;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 8px;
  letter-spacing: 0.06em;
  padding: 2px 6px;
  border-radius: 99px;
  background: rgba(184, 74, 57, 0.12);
  color: #b84a39;
  font-weight: 600;
}

.guide-shell {
  flex: 1;
  display: grid;
  grid-template-columns: 88px 1fr;
  min-height: 0;
}

.guide-sidebar {
  background: #f4f0e8;
  border-right: 1px solid rgba(23, 22, 20, 0.08);
  padding: 10px 8px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.gs-title {
  font-size: 9px;
  font-weight: 700;
  color: #171614;
  margin-bottom: 3px;
}

.gs-item {
  font-size: 8.5px;
  color: #6f6a62;
  display: flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gs-item span {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(23, 22, 20, 0.2);
  flex-shrink: 0;
}

.gs-item.active {
  color: #b84a39;
  font-weight: 600;
}

.gs-item.active span {
  background: #b84a39;
}

.guide-main {
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
}

.gm-kicker {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7.5px;
  letter-spacing: 0.1em;
  color: #b84a39;
}

.gm-h {
  font-family: 'Noto Serif SC', Georgia, serif;
  font-size: 12px;
  font-weight: 700;
  color: #171614;
  margin-top: 2px;
}

.gm-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}

.gm-card {
  background: #f5f2eb;
  border: 1px solid rgba(23, 22, 20, 0.08);
  border-radius: 6px;
  padding: 6px 7px;
}

.gm-card.is-accent {
  background: rgba(184, 74, 57, 0.09);
  border-color: rgba(184, 74, 57, 0.28);
}

.gc-num {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 8px;
  color: #8a837a;
}

.gc-t {
  font-size: 9.5px;
  font-weight: 600;
  color: #171614;
  margin: 2px 0 4px;
}

.gc-bar {
  height: 3px;
  background: rgba(23, 22, 20, 0.08);
  border-radius: 99px;
  overflow: hidden;
}

.gc-bar i {
  display: block;
  height: 100%;
  background: #b84a39;
  border-radius: 99px;
}

/* --- 02: 消费品选品量化体检系统（暗黑 4:3 微缩仪表盘） --- */
.xp-board {
  width: 100%;
  height: 100%;
  background: #121418;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 10px;
  padding: 11px 12px;
  color: #f5f2eb;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
  overflow: hidden;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.is-compact .xp-board {
  padding: 9px 10px;
  gap: 5px;
}

.is-compact .xp-title {
  font-size: 10px;
}

.is-compact .xp-panel {
  padding: 5px 7px;
}

.is-compact .xp-wf-list {
  gap: 3px;
}

.is-compact .xp-cap-row strong {
  font-size: 11.5px;
}

.is-compact .xp-meter {
  margin: 3px 0 5px;
}

.is-compact .xp-foot {
  padding-top: 4px;
}

.xp-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.xp-kicker {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7.5px;
  letter-spacing: 0.12em;
  color: #e07058;
  font-weight: 700;
}

.xp-title {
  font-size: 11px;
  font-weight: 700;
  color: #faf7f0;
  margin-top: 2px;
}

.xp-dial {
  text-align: right;
  background: rgba(70, 184, 141, 0.14);
  border: 1px solid rgba(70, 184, 141, 0.36);
  border-radius: 7px;
  padding: 3px 7px;
  flex-shrink: 0;
}

.xp-grades {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 11px;
  font-weight: 800;
  line-height: 1.1;
}

.xp-g-s {
  color: #6ce0b5;
}

.xp-g-sep {
  color: rgba(245, 242, 235, 0.35);
  margin: 0 2px;
}

.xp-g-d {
  color: #eb6565;
}

.xp-score {
  display: block;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7.5px;
  color: #9de8cb;
  margin-top: 1px;
}

.xp-body-grid {
  display: grid;
  grid-template-columns: 1.18fr 0.88fr;
  gap: 8px;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.xp-panel {
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 7px;
  padding: 7px 8px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 0;
  overflow: hidden;
}

.xp-panel-k {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7px;
  letter-spacing: 0.06em;
  color: rgba(245, 242, 235, 0.62);
  margin-bottom: 5px;
}

.xp-wf-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.xp-wf-row {
  display: grid;
  grid-template-columns: 44px 1fr 28px;
  align-items: center;
  gap: 4px;
  font-size: 7.5px;
}

.xp-wf-lbl {
  color: rgba(245, 242, 235, 0.72);
  white-space: nowrap;
}

.xp-wf-track {
  position: relative;
  height: 7px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.xp-wf-bar {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 3px;
}

.xp-wf-bar.is-rev {
  background: rgba(245, 242, 235, 0.55);
}

.xp-wf-bar.is-cost {
  background: #d9644a;
}

.xp-wf-bar.is-net {
  background: #46b88d;
}

.xp-wf-val {
  text-align: right;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7.5px;
  color: rgba(245, 242, 235, 0.8);
}

.xp-wf-val.is-net {
  color: #6ce0b5;
  font-weight: 700;
}

.xp-cap-row {
  display: flex;
  align-items: baseline;
  gap: 3px;
}

.xp-cap-row strong {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 13px;
  color: #6ce0b5;
}

.xp-cap-row span {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7px;
  color: rgba(245, 242, 235, 0.55);
}

.xp-meter {
  position: relative;
  height: 7px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
  margin: 5px 0 7px;
}

.xp-meter-fill {
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, #46b88d, #e8ae42);
}

.xp-meter-redline {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 78%;
  width: 1.5px;
  background: #eb6565;
}

.xp-ltv-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(224, 112, 88, 0.14);
  border: 1px solid rgba(224, 112, 88, 0.3);
  border-radius: 5px;
  padding: 4px 6px;
}

.xp-ltv-chip span {
  font-size: 7px;
  color: rgba(245, 242, 235, 0.72);
}

.xp-ltv-chip strong {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 9px;
  color: #f3a28e;
}

.xp-foot {
  display: flex;
  justify-content: space-between;
  gap: 4px;
  padding-top: 5px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  flex-shrink: 0;
}

.xp-gate-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7px;
  color: rgba(245, 242, 235, 0.76);
  white-space: nowrap;
}

.xp-gate-pill i {
  width: 4.5px;
  height: 4.5px;
  border-radius: 50%;
  background: #46b88d;
  box-shadow: 0 0 6px rgba(70, 184, 141, 0.7);
}

/* --- 03: 最小盈利模型 --- */
.mpm-board {
  width: 100%;
  height: 100%;
  background: #141518;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 13px 14px;
  color: #f4f1ea;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.mpm-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.mpm-kicker {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 8px;
  letter-spacing: 0.12em;
  color: #d97757;
}

.mpm-title {
  font-size: 11.5px;
  font-weight: 600;
  margin-top: 2px;
}

.mpm-kpi {
  text-align: right;
  background: rgba(184, 74, 57, 0.16);
  border: 1px solid rgba(217, 119, 87, 0.34);
  border-radius: 6px;
  padding: 3px 7px;
}

.kpi-val {
  display: block;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 12px;
  font-weight: 700;
  color: #f2b49d;
  line-height: 1.1;
}

.kpi-lbl {
  font-size: 7.5px;
  color: rgba(244, 241, 234, 0.65);
}

.mpm-chart-area {
  position: relative;
  height: 112px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  padding: 10px 8px 0;
}

.mpm-curve {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.mpm-bars {
  position: relative;
  z-index: 1;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  align-items: end;
}

.mpm-bar-col {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
}

.mpm-bar {
  width: 100%;
  border-radius: 5px 5px 0 0;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 4px;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
}

.mpm-bar.is-s {
  background: linear-gradient(180deg, #d9644a 0%, #993927 100%);
  color: #fff;
}

.mpm-bar.is-a {
  background: linear-gradient(180deg, rgba(217, 119, 87, 0.68) 0%, rgba(184, 74, 57, 0.35) 100%);
  color: #fdf6ee;
}

.mpm-bar.is-b {
  background: rgba(244, 241, 234, 0.22);
  color: #e5e1d8;
}

.mpm-bar.is-c {
  background: rgba(244, 241, 234, 0.12);
  color: #b7b1a6;
}

.mpm-lbl {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 8.5px;
  color: rgba(244, 241, 234, 0.68);
  padding-bottom: 3px;
}

.mpm-foot {
  display: flex;
  justify-content: space-between;
  font-size: 8.5px;
  color: rgba(244, 241, 234, 0.64);
  font-family: ui-monospace, Menlo, monospace;
}

/* --- 03: 多 Agent 工作流 --- */
.wf-canvas {
  width: 100%;
  height: 100%;
  background: #14161a;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 12px 13px;
  color: #f4f1ea;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
  background-size: 14px 14px;
}

.wf-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.wf-tag {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 8px;
  letter-spacing: 0.1em;
  color: rgba(244, 241, 234, 0.68);
}

.wf-badge {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 8px;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(184, 74, 57, 0.2);
  color: #f0957f;
}

.wf-graph {
  position: relative;
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1.18fr 1fr;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}

.wf-lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.wf-wire {
  fill: none;
  stroke: rgba(244, 241, 234, 0.28);
  stroke-width: 1.4;
  stroke-dasharray: 4 3;
}

.wf-wire.is-accent {
  stroke: #d9644a;
}

.wf-col {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.wf-node {
  background: #1e2127;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 7px;
  padding: 6px 8px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.wf-node.is-core {
  flex-direction: column;
  align-items: flex-start;
  background: linear-gradient(145deg, #2b1d1b 0%, #1f1c1d 100%);
  border-color: rgba(217, 100, 74, 0.55);
  box-shadow: 0 0 24px rgba(184, 74, 57, 0.22);
  padding: 9px 10px;
}

.wf-node.is-out {
  flex-direction: column;
  align-items: flex-start;
  border-color: rgba(217, 100, 74, 0.34);
}

.wf-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #87b39d;
  flex-shrink: 0;
}

.wn-core-ring {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #d9644a;
  box-shadow: 0 0 10px #d9644a;
  margin-bottom: 2px;
}

.wn-k {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7px;
  color: rgba(244, 241, 234, 0.55);
  letter-spacing: 0.08em;
}

.wn-v {
  font-size: 9.5px;
  font-weight: 600;
  color: #f6f3ec;
}

/* --- 04: 独立品牌杂志封面 --- */
.brand-cover {
  width: 100%;
  height: 100%;
  background: #faf6ee;
  border: 1px solid rgba(23, 22, 20, 0.14);
  border-radius: 10px;
  padding: 13px 14px;
  color: #171614;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 12px 28px rgba(23, 22, 20, 0.1);
}

.bc-top {
  display: flex;
  justify-content: space-between;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 8px;
  letter-spacing: 0.12em;
  color: #6b655d;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(23, 22, 20, 0.12);
}

.bc-mid {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 0;
}

.bc-serif {
  font-family: 'Instrument Serif', 'Newsreader', Georgia, serif;
  font-size: 28px;
  line-height: 0.96;
  color: #171614;
  letter-spacing: -0.02em;
}

.bc-serif em {
  color: #b84a39;
  font-style: italic;
}

.bc-stamp {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 1.5px solid #b84a39;
  color: #b84a39;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transform: rotate(-10deg);
  flex-shrink: 0;
}

.bc-stamp span {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7px;
  letter-spacing: 0.1em;
}

.bc-stamp strong {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 12px;
  line-height: 1.1;
}

.bc-bottom {
  display: grid;
  grid-template-columns: 1fr 1fr 1.1fr;
  border-top: 1px solid rgba(23, 22, 20, 0.12);
  padding-top: 8px;
  gap: 8px;
  align-items: center;
}

.bc-grid-cell span {
  display: block;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7px;
  color: #7d776e;
  letter-spacing: 0.1em;
}

.bc-grid-cell strong {
  font-size: 10px;
  color: #171614;
}

.bc-grid-cell.is-curve svg {
  width: 100%;
  height: 24px;
  display: block;
}

/* --- 01-B: 内容营销科学 · 14 要素拆解体系（暗黑 4:3 微缩仪表盘） --- */
.cs-board {
  width: 100%;
  height: 100%;
  background: #121418;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 10px;
  padding: 11px 12px;
  color: #f5f2eb;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
  overflow: hidden;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.is-compact .cs-board {
  padding: 9px 10px;
  gap: 5px;
}

.is-compact .cs-title {
  font-size: 10px;
}

.is-compact .cs-panel {
  padding: 5px 7px;
}

.is-compact .cs-star-cell {
  font-size: 6.5px;
  height: 13px;
}

.is-compact .cs-foot {
  padding-top: 4px;
}

.cs-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.cs-kicker {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7.5px;
  letter-spacing: 0.12em;
  color: #d9624f;
  font-weight: 700;
}

.cs-title {
  font-size: 11px;
  font-weight: 700;
  color: #faf7f0;
  margin-top: 2px;
}

.cs-badge-box {
  text-align: right;
  background: rgba(217, 98, 79, 0.14);
  border: 1px solid rgba(217, 98, 79, 0.36);
  border-radius: 7px;
  padding: 3px 7px;
  flex-shrink: 0;
}

.cs-badge-top {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 8.5px;
  font-weight: 800;
  color: #f5b3a6;
  line-height: 1.2;
}

.cs-badge-sub {
  display: block;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7px;
  color: #d9a03e;
  letter-spacing: 0.06em;
  margin-top: 1px;
}

.cs-body-grid {
  display: grid;
  grid-template-columns: 1.18fr 0.88fr;
  gap: 8px;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.cs-panel {
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 7px;
  padding: 7px 8px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 5px;
  min-height: 0;
  overflow: hidden;
}

.cs-panel-k {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7px;
  letter-spacing: 0.05em;
  color: rgba(245, 242, 235, 0.62);
}

.cs-pyramid {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}

.cs-pyr-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 7px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
}

.cs-pyr-bar i {
  font-style: normal;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 6.5px;
  opacity: 0.85;
}

.cs-pyr-bar.is-top {
  background: rgba(217, 98, 79, 0.24);
  border: 1px solid rgba(217, 98, 79, 0.52);
  color: #ffd5cc;
}

.cs-pyr-bar.is-mid {
  background: rgba(217, 160, 62, 0.2);
  border: 1px solid rgba(217, 160, 62, 0.45);
  color: #f6d58f;
}

.cs-pyr-bar.is-bot {
  background: rgba(245, 242, 235, 0.08);
  border: 1px solid rgba(245, 242, 235, 0.2);
  color: rgba(245, 242, 235, 0.86);
}

.cs-star-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 3px;
}

.cs-star-cell {
  height: 15px;
  border-radius: 3px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7px;
  font-weight: 700;
}

.cs-star-cell.is-s {
  background: rgba(217, 98, 79, 0.34);
  border: 1px solid rgba(217, 98, 79, 0.68);
  color: #ffded6;
}

.cs-star-cell.is-a {
  background: rgba(217, 160, 62, 0.24);
  border: 1px solid rgba(217, 160, 62, 0.55);
  color: #f8da96;
}

.cs-star-cell.is-b {
  background: rgba(245, 242, 235, 0.08);
  border: 1px solid rgba(245, 242, 235, 0.2);
  color: rgba(245, 242, 235, 0.7);
}

.cs-tracks {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cs-track-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 7.5px;
  margin-bottom: 3px;
}

.cs-track-row span {
  color: rgba(245, 242, 235, 0.74);
  white-space: nowrap;
}

.cs-track-row strong {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 8px;
  color: #faf7f0;
}

.cs-track-rail {
  height: 6px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.09);
  overflow: hidden;
}

.cs-track-rail i {
  display: block;
  height: 100%;
  border-radius: 99px;
}

.cs-track-rail i.is-shell {
  background: linear-gradient(90deg, #d9624f, #ea8472);
}

.cs-track-rail i.is-core {
  background: linear-gradient(90deg, #d9a03e, #f2c36b);
}

.cs-eq-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(217, 160, 62, 0.14);
  border: 1px solid rgba(217, 160, 62, 0.34);
  border-radius: 5px;
  padding: 4px 6px;
}

.cs-eq-chip span {
  font-size: 7px;
  color: rgba(245, 242, 235, 0.74);
}

.cs-eq-chip strong {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 8.5px;
  color: #f6d58f;
}

.cs-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 4px;
  padding-top: 5px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  flex-shrink: 0;
}

.cs-foot-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7px;
  color: rgba(245, 242, 235, 0.78);
  white-space: nowrap;
}

.cs-foot-pill i {
  width: 4.5px;
  height: 4.5px;
  border-radius: 50%;
  background: #d9624f;
  box-shadow: 0 0 6px rgba(217, 98, 79, 0.7);
}

.cs-foot-pill.is-gold i {
  background: #d9a03e;
  box-shadow: 0 0 6px rgba(217, 160, 62, 0.7);
}

.cs-foot-pill.is-red i {
  background: #f5f2eb;
  box-shadow: 0 0 6px rgba(245, 242, 235, 0.55);
}

.cs-foot-lock {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 6.5px;
  padding: 1.5px 5px;
  border-radius: 99px;
  background: rgba(217, 98, 79, 0.16);
  border: 1px solid rgba(217, 98, 79, 0.42);
  color: #f5b3a6;
  white-space: nowrap;
}

/* --- 05: 品牌研究 · 长期资产与心智溢价微缩仪表盘 --- */
.br-board {
  width: 100%;
  height: 100%;
  background: #121317;
  border: 1px solid rgba(243, 239, 230, 0.12);
  border-radius: 10px;
  padding: 11px 12px;
  color: #f3efe6;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
  overflow: hidden;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.is-compact .br-board {
  padding: 9px 10px;
  gap: 5px;
}

.br-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.br-kicker {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7px;
  letter-spacing: 0.12em;
  color: #e5a93c;
  font-weight: 700;
}

.br-title {
  font-size: 10.5px;
  font-weight: 700;
  color: #faf7f0;
  margin-top: 2px;
}

.is-compact .br-title {
  font-size: 9.8px;
}

.br-badge-box {
  text-align: right;
  background: rgba(217, 98, 79, 0.15);
  border: 1px solid rgba(217, 98, 79, 0.4);
  border-radius: 7px;
  padding: 3px 7px;
  flex-shrink: 0;
}

.br-badge-top {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 8px;
  font-weight: 700;
  color: #ffd5cc;
  line-height: 1.2;
}

.br-badge-sub {
  display: block;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 6.5px;
  color: #f6d58f;
  margin-top: 1px;
}

.br-body-grid {
  display: grid;
  grid-template-columns: 1.04fr 1fr;
  gap: 7px;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.br-panel {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(243, 239, 230, 0.09);
  border-radius: 7px;
  padding: 6px 7px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 5px;
  min-height: 0;
  overflow: hidden;
}

.br-panel-k {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 6.8px;
  letter-spacing: 0.05em;
  color: rgba(243, 239, 230, 0.62);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.br-curve-wrap {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.br-curve-svg {
  width: 100%;
  height: 46px;
  display: block;
}

.is-compact .br-curve-svg {
  height: 36px;
}

.br-curve-tags {
  display: flex;
  justify-content: space-between;
  font-size: 6.8px;
  color: rgba(243, 239, 230, 0.68);
}

.br-curve-tags .is-gold {
  color: #f6d58f;
  font-weight: 600;
}

.br-sense-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 3px;
}

.br-sense-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3px 1px;
  border-radius: 4px;
  text-align: center;
  line-height: 1.15;
}

.br-sense-chip strong {
  font-size: 8px;
  font-weight: 700;
}

.br-sense-chip span {
  font-size: 6px;
  opacity: 0.8;
}

.br-sense-chip.is-red {
  background: rgba(217, 98, 79, 0.24);
  border: 1px solid rgba(217, 98, 79, 0.52);
  color: #ffd5cc;
}

.br-sense-chip.is-gold {
  background: rgba(229, 169, 60, 0.2);
  border: 1px solid rgba(229, 169, 60, 0.48);
  color: #f8da96;
}

.br-sense-chip.is-ivory {
  background: rgba(243, 239, 230, 0.08);
  border: 1px solid rgba(243, 239, 230, 0.22);
  color: #f3efe6;
}

.br-case-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
}

.br-case-cell {
  background: rgba(243, 239, 230, 0.045);
  border: 1px solid rgba(243, 239, 230, 0.1);
  border-radius: 5px;
  padding: 4px 5px;
}

.br-case-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2px;
  margin-bottom: 2px;
}

.br-case-tag {
  font-size: 6px;
  color: #e5a93c;
  font-weight: 600;
  white-space: nowrap;
}

.br-case-metric {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 5.8px;
  color: #f3a28e;
  white-space: nowrap;
}

.br-case-name {
  font-size: 7.4px;
  font-weight: 600;
  color: #faf7f0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.br-eq-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(229, 169, 60, 0.14);
  border: 1px solid rgba(229, 169, 60, 0.34);
  border-radius: 5px;
  padding: 3.5px 6px;
}

.br-eq-chip span {
  font-size: 6.8px;
  color: rgba(243, 239, 230, 0.74);
}

.br-eq-chip strong {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 8px;
  color: #f6d58f;
}

.br-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 4px;
  padding-top: 5px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  flex-shrink: 0;
}

.br-foot-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 6.8px;
  color: rgba(243, 239, 230, 0.78);
  white-space: nowrap;
}

.br-foot-pill i {
  width: 4.5px;
  height: 4.5px;
  border-radius: 50%;
  background: #d9624f;
  box-shadow: 0 0 6px rgba(217, 98, 79, 0.7);
}

.br-foot-pill.is-gold i {
  background: #e5a93c;
  box-shadow: 0 0 6px rgba(229, 169, 60, 0.7);
}

.br-foot-pill.is-ivory i {
  background: #f3efe6;
  box-shadow: 0 0 6px rgba(243, 239, 230, 0.55);
}

/* --- 04: 消费者研究（暗黑 4:3 心理机制 × 定性 × 定量三层验证矩阵仪表盘） --- */
.con-board {
  width: 100%;
  height: 100%;
  background: #121517;
  border: 1px solid rgba(243, 239, 230, 0.12);
  border-radius: 10px;
  padding: 11px 12px;
  color: #f3efe6;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
  overflow: hidden;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.is-compact .con-board {
  padding: 9px 10px;
  gap: 5px;
}

.con-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.con-kicker {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7px;
  letter-spacing: 0.11em;
  color: #5cc094;
  font-weight: 700;
}

.con-title {
  font-size: 10.4px;
  font-weight: 700;
  color: #faf7f0;
  margin-top: 2px;
}

.is-compact .con-title {
  font-size: 9.6px;
}

.con-badge-box {
  text-align: right;
  background: rgba(72, 168, 126, 0.16);
  border: 1px solid rgba(72, 168, 126, 0.42);
  border-radius: 7px;
  padding: 3px 7px;
  flex-shrink: 0;
}

.con-badge-top {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7.8px;
  font-weight: 700;
  color: #b7f2d6;
  line-height: 1.2;
}

.con-badge-sub {
  display: block;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 6.3px;
  color: #f6d58f;
  margin-top: 1px;
}

.con-body-grid {
  display: grid;
  grid-template-columns: 1.12fr 0.94fr;
  gap: 7px;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.con-panel {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(243, 239, 230, 0.09);
  border-radius: 7px;
  padding: 6px 7px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 4px;
  min-height: 0;
  overflow: hidden;
}

.con-panel-k {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 6.6px;
  letter-spacing: 0.05em;
  color: rgba(243, 239, 230, 0.62);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.con-triad-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  justify-content: center;
}

.con-triad-row {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 5px;
  border-radius: 5px;
  background: rgba(243, 239, 230, 0.045);
  border-left: 2.5px solid #d9624f;
}

.con-triad-row.is-gold {
  border-left-color: #e5a93c;
}

.con-triad-row.is-green {
  border-left-color: #48a87e;
}

.con-triad-code {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7.2px;
  font-weight: 800;
  color: #ffd5cc;
  flex-shrink: 0;
}

.con-triad-row.is-gold .con-triad-code {
  color: #f6d58f;
}

.con-triad-row.is-green .con-triad-code {
  color: #8ee5be;
}

.con-triad-copy {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.con-triad-copy strong {
  font-size: 7.6px;
  color: #faf7f0;
  line-height: 1.2;
}

.con-triad-copy span {
  font-size: 6.1px;
  color: rgba(243, 239, 230, 0.66);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.con-check-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
}

.con-check-cell {
  background: rgba(243, 239, 230, 0.045);
  border: 1px solid rgba(243, 239, 230, 0.09);
  border-radius: 5px;
  padding: 4px 5px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.con-check-name {
  font-size: 6.2px;
  color: rgba(243, 239, 230, 0.68);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.con-check-val {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7.4px;
  color: #8ee5be;
  font-weight: 700;
}

.con-eq-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(217, 98, 79, 0.14);
  border: 1px solid rgba(217, 98, 79, 0.36);
  border-radius: 5px;
  padding: 3.5px 6px;
}

.con-eq-chip span {
  font-size: 6.6px;
  color: rgba(243, 239, 230, 0.76);
}

.con-eq-chip strong {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 7.8px;
  color: #f8b3a5;
}

.con-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 4px;
  padding-top: 5px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  flex-shrink: 0;
}

.con-foot-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 6.6px;
  color: rgba(243, 239, 230, 0.78);
  white-space: nowrap;
}

.con-foot-pill i {
  width: 4.5px;
  height: 4.5px;
  border-radius: 50%;
  background: #d9624f;
  box-shadow: 0 0 6px rgba(217, 98, 79, 0.7);
}

.con-foot-pill.is-gold i {
  background: #e5a93c;
  box-shadow: 0 0 6px rgba(229, 169, 60, 0.7);
}

.con-foot-pill.is-green i {
  background: #48a87e;
  box-shadow: 0 0 6px rgba(72, 168, 126, 0.7);
}

.con-foot-lock {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 6.5px;
  padding: 1.5px 5px;
  border-radius: 99px;
  background: rgba(72, 168, 126, 0.16);
  border: 1px solid rgba(72, 168, 126, 0.44);
  color: #b7f2d6;
  white-space: nowrap;
}

.br-foot-lock {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 6.5px;
  padding: 1.5px 5px;
  border-radius: 99px;
  background: rgba(217, 98, 79, 0.16);
  border: 1px solid rgba(217, 98, 79, 0.42);
  color: #f5b3a6;
  white-space: nowrap;
}
</style>
