<script setup lang="ts">
import { ref } from 'vue'
import { logoutZhongcaoGate } from '../gateAuth'

const locking = ref(false)

async function handleLockout() {
  if (locking.value) return
  locking.value = true
  try {
    await logoutZhongcaoGate()
  } finally {
    if (typeof window !== 'undefined') {
      window.location.replace('/zhongcao/')
    }
  }
}
</script>

<template>
  <aside class="jd-zc-logout-bar" aria-label="种草实训独立加密区状态与退出控制">
    <div class="jd-zc-logout-info">
      <span class="jd-zc-logout-badge">独立边缘加密 · ZHONGCAO ZONE</span>
      <p class="jd-zc-logout-desc">
        当前处于《2026 小红书卖货与种草实训营》独立密码授权区（与主站其他私享板块权限完全隔离）。离开公用设备前可点击右侧按钮立即锁定退出。
      </p>
    </div>
    <button
      type="button"
      class="jd-zc-logout-btn"
      data-testid="zhongcao-logout-btn"
      :disabled="locking"
      @click="handleLockout"
    >
      {{ locking ? '正在锁定...' : '锁定退出' }}
    </button>
  </aside>
</template>

<style scoped>
.jd-zc-logout-bar {
  margin: 28px 0 12px;
  padding: 16px 20px;
  border-radius: 14px;
  border: 1px solid rgba(184, 74, 57, 0.24);
  background: var(--vp-c-bg-soft);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 20px;
}

.jd-zc-logout-info {
  flex: 1 1 320px;
  min-width: 0;
}

.jd-zc-logout-badge {
  display: inline-block;
  font-family: var(--jd-font-mono), monospace;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--jd-accent, #B84A39);
  margin-bottom: 4px;
}

.jd-zc-logout-desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.jd-zc-logout-btn {
  flex: 0 0 auto;
  height: 38px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid var(--jd-accent, #B84A39);
  background: transparent;
  color: var(--jd-accent, #B84A39);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
}

.jd-zc-logout-btn:hover:not(:disabled) {
  background: var(--jd-accent, #B84A39);
  color: #ffffff;
  transform: translateY(-1px);
}

.jd-zc-logout-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}
</style>
