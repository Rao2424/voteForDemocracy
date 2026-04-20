<template>
  <PublicLayout>
    <div class="result-view">
      <el-result icon="warning" title="403" :sub-title="subtitle">
        <template #extra>
          <el-space>
            <el-button type="primary" @click="goBack">返回上一页</el-button>
            <el-button @click="goHome">返回工作台</el-button>
          </el-space>
        </template>
      </el-result>
    </div>
  </PublicLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PublicLayout from '@/layouts/PublicLayout.vue';
import { useAuthStore } from '@/store/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const subtitle = computed(() => {
  const redirect = route.query.redirect;

  if (typeof redirect === 'string' && redirect.startsWith('/')) {
    return `你没有权限访问 ${redirect}。`;
  }

  return '你没有权限访问当前页面。';
});

function goBack(): void {
  router.back();
}

function goHome(): void {
  router.replace(auth.landingRoute);
}
</script>

<style scoped>
.result-view {
  min-height: 420px;
  display: grid;
  place-items: center;
}
</style>
