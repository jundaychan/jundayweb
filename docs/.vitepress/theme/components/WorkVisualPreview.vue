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

const wfInputs = [
  { k: 'INPUT 01', v: '信源雷达' },
  { k: 'INPUT 02', v: '一线实证' },
]

const wfOutputs = [
  { k: 'OUT 01', v: '深度长文' },
  { k: 'OUT 02', v: '矩阵资产' },
]

const brandCells = [
  { k: 'MODEL', v: '一人公司' },
  { k: 'ASSETS', v: '独立门户' },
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

    <!-- 02. 《企业最小盈利模型分析》：S/A/B/C 帕累托柱状图 + 经营毛利仪表盘 -->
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

    <!-- 04. 《一人公司与独立品牌实验》：杂志网格封面视觉 -->
    <div v-else class="brand-cover">
      <div class="bc-top">
        <span>JUNDAY.NET</span>
        <span>ISSUE 2026 · SOLO LAB</span>
      </div>
      <div class="bc-mid">
        <div class="bc-serif">Compound<br /><em>Brand Lab</em></div>
        <div class="bc-stamp">
          <span>SOLO</span>
          <strong>ROI</strong>
        </div>
      </div>
      <div class="bc-bottom">
        <div v-for="cell in brandCells" :key="cell.k" class="bc-grid-cell">
          <span>{{ cell.k }}</span>
          <strong>{{ cell.v }}</strong>
        </div>
        <div class="bc-grid-cell is-curve">
          <svg viewBox="0 0 80 30" preserveAspectRatio="none">
            <path
              d="M 2 26 Q 32 24, 52 14 T 78 3"
              fill="none"
              stroke="#b84a39"
              stroke-width="2"
            />
          </svg>
        </div>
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

.vis-mpm {
  background: linear-gradient(145deg, #1b1d22 0%, #242120 100%);
}

.vis-workflow {
  background: linear-gradient(145deg, #17191c 0%, #202329 100%);
}

.vis-brand {
  background: linear-gradient(145deg, #f3ede2 0%, #e7dfd0 100%);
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

/* --- 02: 最小盈利模型 --- */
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
</style>
