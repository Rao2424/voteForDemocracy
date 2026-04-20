<template>
  <PublicLayout>
    <div class="landing-card">
      <el-result
        icon="info"
        title="正在进入系统"
        sub-title="如果浏览器没有自动跳转，请使用下方按钮继续。"
      >
        <template #extra>
          <el-space>
            <el-button type="primary" :loading="redirecting" @click="goLogin">前往登录</el-button>
            <el-button @click="goHome">进入工作台</el-button>
          </el-space>
        </template>
      </el-result>
    </div>
  </PublicLayout>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import PublicLayout from '@/layouts/PublicLayout.vue';
import { useAuthStore } from '@/store/auth';

const auth = useAuthStore();
const router = useRouter();
const redirecting = ref(false);

async function goHome(): Promise<void> {
  redirecting.value = true;
  await router.replace(auth.landingRoute);
}

async function goLogin(): Promise<void> {
  redirecting.value = true;
  await router.replace('/login');
}

onMounted(() => {
  void goHome().catch(() => {
    redirecting.value = false;
  });
});
</script>

<style scoped>
.landing-card {
  display: grid;
  place-items: center;
  min-height: 420px;
}
</style>
