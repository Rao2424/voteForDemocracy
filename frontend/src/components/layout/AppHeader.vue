<template>
  <header class="app-header card-surface" :class="`app-header--${currentScope}`">
    <div class="app-header__left">
      <div class="app-header__titles">
        <p class="app-header__eyebrow">{{ scopeLabel }}</p>
        <h2 class="app-header__title">{{ pageTitle }}</h2>
      </div>
      <el-breadcrumb separator="/">
        <el-breadcrumb-item v-for="item in breadcrumbs" :key="item.path">
          {{ item.title }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <div class="app-header__right">
      <el-tag effect="plain" type="info" class="app-header__role-tag">{{ roleText }}</el-tag>
      <el-dropdown trigger="click">
        <button class="app-header__user">
          <el-avatar :size="34">{{ avatarText }}</el-avatar>
          <span class="app-header__user-copy">
            <strong>{{ displayName }}</strong>
            <small>{{ user?.username || '访客' }}</small>
          </span>
          <el-icon><ArrowDown /></el-icon>
        </button>

        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="goProfile">个人中心</el-dropdown-item>
            <el-dropdown-item divided @click="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ArrowDown } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { APP_NAME } from '@/constants/app';
import { useAuthStore } from '@/store/auth';

const props = withDefaults(
  defineProps<{
    scope: 'admin' | 'user';
  }>(),
  {
    scope: 'admin',
  },
);

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();

const currentScope = computed<'admin' | 'user'>(() => {
  if (route.meta.layout === 'admin' || route.path.startsWith('/admin')) {
    return 'admin';
  }

  if (route.meta.layout === 'user' || route.path.startsWith('/user')) {
    return 'user';
  }

  return props.scope;
});

const user = computed(() => auth.currentUser);
const pageTitle = computed(() => (route.meta.title ? String(route.meta.title) : APP_NAME));
const scopeLabel = computed(() => (currentScope.value === 'admin' ? '管理员工作台' : '用户工作台'));
const roleText = computed(() => (auth.roles.includes('ADMIN') ? '管理员' : auth.roles[0] || '访客'));
const displayName = computed(() => user.value?.realName || user.value?.username || '访客');
const avatarText = computed(() => (displayName.value ? displayName.value.slice(0, 1) : '永'));
const breadcrumbs = computed(() => route.matched.filter((item) => item.meta.title).map((item) => ({ path: item.path, title: String(item.meta.title) })));

function goProfile(): void {
  if (auth.roles.includes('ADMIN') || auth.roles.includes('USER')) {
    router.push(currentScope.value === 'admin' ? '/admin/profile' : '/user/profile');
    return;
  }

  ElMessage.info('当前未登录。');
}

function logout(): void {
  auth.clearSession();
  router.push('/login');
  ElMessage.success('已退出登录。');
}
</script>

<style scoped>
.app-header {
  position: relative;
  overflow: hidden;
  margin: 20px 20px 0;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  color: var(--header-text);
  background: var(--header-bg);
  border: 1px solid var(--header-border);
  box-shadow: var(--header-shadow);
}

.app-header::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--header-overlay);
  pointer-events: none;
}

.app-header--admin {
  --header-bg: linear-gradient(135deg, rgba(15, 23, 42, 0.98), rgba(30, 41, 59, 0.96) 58%, rgba(12, 74, 110, 0.94));
  --header-border: rgba(148, 163, 184, 0.18);
  --header-shadow: 0 22px 50px rgba(15, 23, 42, 0.24);
  --header-overlay: linear-gradient(135deg, rgba(59, 130, 246, 0.12), transparent 45%);
  --header-text: #e2e8f0;
  --header-title: #f8fafc;
  --header-eyebrow: #93c5fd;
  --header-breadcrumb: rgba(226, 232, 240, 0.72);
  --header-tag-bg: rgba(59, 130, 246, 0.14);
  --header-tag-border: rgba(96, 165, 250, 0.24);
  --header-tag-text: #dbeafe;
  --header-user-bg: rgba(255, 255, 255, 0.08);
  --header-user-border: rgba(148, 163, 184, 0.16);
  --header-user-text: #f8fafc;
  --header-user-subtext: rgba(226, 232, 240, 0.74);
  --header-title-font: 'Segoe UI', 'Microsoft YaHei', sans-serif;
}

.app-header--user {
  --header-bg: linear-gradient(135deg, rgba(255, 250, 240, 0.98), rgba(255, 247, 237, 0.96) 42%, rgba(236, 253, 245, 0.94));
  --header-border: rgba(217, 119, 6, 0.14);
  --header-shadow: 0 22px 46px rgba(180, 83, 9, 0.12);
  --header-overlay: linear-gradient(135deg, rgba(249, 115, 22, 0.12), transparent 45%);
  --header-text: #7c2d12;
  --header-title: #7c2d12;
  --header-eyebrow: #0f766e;
  --header-breadcrumb: rgba(146, 64, 14, 0.62);
  --header-tag-bg: rgba(13, 148, 136, 0.08);
  --header-tag-border: rgba(13, 148, 136, 0.18);
  --header-tag-text: #0f766e;
  --header-user-bg: rgba(255, 255, 255, 0.7);
  --header-user-border: rgba(217, 119, 6, 0.14);
  --header-user-text: #7c2d12;
  --header-user-subtext: rgba(120, 53, 15, 0.7);
  --header-title-font: 'STZhongsong', 'PingFang SC', 'Microsoft YaHei', serif;
}

.app-header__left,
.app-header__right {
  position: relative;
  z-index: 1;
}

.app-header__left {
  min-width: 0;
  display: grid;
  gap: 10px;
}

.app-header__titles {
  display: grid;
  gap: 4px;
}

.app-header__eyebrow {
  margin: 0;
  color: var(--header-eyebrow);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.app-header__title {
  margin: 0;
  color: var(--header-title);
  font-size: 24px;
  line-height: 1.15;
  font-family: var(--header-title-font);
}

.app-header :deep(.el-breadcrumb__inner),
.app-header :deep(.el-breadcrumb__separator) {
  color: var(--header-breadcrumb);
}

.app-header__right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.app-header__role-tag {
  border-color: var(--header-tag-border);
  background: var(--header-tag-bg);
  color: var(--header-tag-text);
}

.app-header__user {
  appearance: none;
  border: 1px solid var(--header-user-border);
  background: var(--header-user-bg);
  color: var(--header-user-text);
  border-radius: 18px;
  padding: 8px 10px 8px 8px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  backdrop-filter: blur(10px);
}

.app-header__user-copy {
  display: grid;
  gap: 2px;
  text-align: left;
}

.app-header__user-copy strong {
  font-size: 13px;
  font-weight: 700;
}

.app-header__user-copy small {
  color: var(--header-user-subtext);
  font-size: 12px;
}

@media (max-width: 900px) {
  .app-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .app-header__right {
    width: 100%;
    justify-content: space-between;
  }
}
</style>
