<template>
  <div class="page-shell">
    <el-card shadow="never" class="page-shell__hero">
      <div class="page-shell__hero-top">
        <div>
          <p class="page-shell__eyebrow">{{ layoutLabel }}</p>
          <h1 class="page-title">{{ title }}</h1>
        </div>
        <el-tag effect="plain" type="info">{{ route.path }}</el-tag>
      </div>

      <div class="page-shell__meta">
        <el-tag v-if="route.meta.roles?.length" type="success" effect="plain">
          角色：{{ route.meta.roles.join(', ') }}
        </el-tag>
        <el-tag v-if="route.meta.permissions?.length" type="warning" effect="plain">
          权限：{{ route.meta.permissions.join(', ') }}
        </el-tag>
      </div>
    </el-card>

    <el-card shadow="never">
      <div class="page-shell__body">
        <AppEmptyState />
        <el-space>
          <el-button type="primary" @click="goLanding">返回工作台</el-button>
          <el-button @click="goBack">返回上一页</el-button>
        </el-space>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
import { useAuthStore } from '@/store/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const title = computed(() => String(route.meta.title ?? '占位页面'));
const layoutLabel = computed(() => (route.meta.layout === 'admin' ? '管理员端' : '用户端'));

function goLanding(): void {
  router.push(auth.landingRoute);
}

function goBack(): void {
  router.back();
}
</script>

<style scoped>
.page-shell__hero {
  padding: 20px;
}

.page-shell__hero-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.page-shell__eyebrow {
  margin: 0 0 6px;
  color: #64748b;
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.page-shell__meta {
  margin-top: 18px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.page-shell__body {
  min-height: 360px;
  display: grid;
  place-items: center;
  gap: 18px;
}
</style>
