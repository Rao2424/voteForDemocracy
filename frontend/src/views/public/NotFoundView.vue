<template>
  <PublicLayout>
    <div class="result-view">
      <el-result icon="error" title="404" sub-title="页面不存在或已被移除。">
        <template #extra>
          <el-space>
            <el-button type="primary" @click="goHome">返回工作台</el-button>
            <el-button @click="goLogin">前往登录</el-button>
          </el-space>
        </template>
      </el-result>
    </div>
  </PublicLayout>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import PublicLayout from '@/layouts/PublicLayout.vue';
import { useAuthStore } from '@/store/auth';

const router = useRouter();
const auth = useAuthStore();

function goHome(): void {
  router.replace(auth.landingRoute);
}

function goLogin(): void {
  router.replace('/login');
}
</script>

<style scoped>
.result-view {
  min-height: 420px;
  display: grid;
  place-items: center;
}
</style>
