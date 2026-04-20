<template>
  <transition name="fade">
    <div v-if="busy" class="loading-overlay">
      <div class="loading-overlay__panel card-surface">
        <el-icon class="loading-overlay__icon"><Loading /></el-icon>
        <p class="loading-overlay__title">加载中</p>
        <p class="loading-overlay__text">统一请求封装正在工作，请稍候。</p>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { Loading } from '@element-plus/icons-vue';
import { useRequestBusy } from '@/utils/request-state';

const busy = useRequestBusy();
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  inset: 0;
  z-index: 3000;
  display: grid;
  place-items: center;
  background: rgba(15, 23, 42, 0.16);
  backdrop-filter: blur(4px);
}

.loading-overlay__panel {
  min-width: 240px;
  padding: 24px 28px;
  display: grid;
  justify-items: center;
  gap: 8px;
}

.loading-overlay__icon {
  font-size: 28px;
  color: #2563eb;
  animation: spin 1.2s linear infinite;
}

.loading-overlay__title {
  margin: 0;
  font-weight: 700;
}

.loading-overlay__text {
  margin: 0;
  color: #64748b;
  font-size: 13px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
