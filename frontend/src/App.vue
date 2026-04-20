<template>
  <RouterView />
  <AppLoadingOverlay />
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { RouterView, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import AppLoadingOverlay from '@/components/common/AppLoadingOverlay.vue';
import { AUTH_EXPIRED_EVENT } from '@/api/request';

const router = useRouter();

function handleAuthExpired(): void {
  ElMessage.warning('登录已过期，请重新登录');
  void router.replace('/login');
}

onMounted(() => {
  window.addEventListener(AUTH_EXPIRED_EVENT, handleAuthExpired);
});

onUnmounted(() => {
  window.removeEventListener(AUTH_EXPIRED_EVENT, handleAuthExpired);
});
</script>
