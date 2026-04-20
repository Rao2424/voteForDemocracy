<template>
  <aside class="app-sidebar" :class="`app-sidebar--${currentScope}`">
    <div class="app-sidebar__brand">
      <BrandMark compact />
      <el-tag effect="dark" class="app-sidebar__scope-tag">{{ scopeLabel }}</el-tag>
    </div>

    <el-scrollbar class="app-sidebar__scroll">
      <div class="app-sidebar__nav">
        <el-menu
          class="app-sidebar__menu"
          :default-active="activePath"
          :router="true"
          background-color="transparent"
          :text-color="menuTextColor"
          :active-text-color="menuActiveTextColor"
        >
          <el-menu-item
            v-for="item in visibleItems"
            :key="item.path"
            :index="item.path"
            :route="{ path: item.path }"
          >
            <span class="app-sidebar__item-title">{{ item.title }}</span>
          </el-menu-item>
        </el-menu>
      </div>
    </el-scrollbar>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import type { RouteSpec } from '@contracts';
import { useAuthStore } from '@/store/auth';
import { getAccessibleMenuRoutes } from '@/utils/permission';
import BrandMark from '@/components/layout/BrandMark.vue';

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

const currentScope = computed<'admin' | 'user'>(() => {
  if (route.meta.layout === 'admin' || route.path.startsWith('/admin')) {
    return 'admin';
  }

  if (route.meta.layout === 'user' || route.path.startsWith('/user')) {
    return 'user';
  }

  return props.scope;
});

const scopeLabel = computed(() => (currentScope.value === 'admin' ? '管理端' : '用户端'));
const menuTextColor = computed(() => (currentScope.value === 'admin' ? '#dbeafe' : '#4c3416'));
const menuActiveTextColor = computed(() => '#ffffff');

function resolveActivePath(currentPath: string, items: RouteSpec[]): string {
  if (items.some((item) => item.path === currentPath)) {
    return currentPath;
  }

  const pathSegments = currentPath.split('/').filter(Boolean);
  const sectionPrefix = `/${pathSegments.slice(0, 2).join('/')}`;
  const sectionMatch = items.find((item) => item.path.startsWith(sectionPrefix));

  return sectionMatch?.path ?? items[0]?.path ?? currentPath;
}

const visibleItems = computed(() => getAccessibleMenuRoutes(auth.session, currentScope.value));
const activePath = computed(() => resolveActivePath(route.path, visibleItems.value));
</script>

<style scoped>
.app-sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  padding: 22px 18px;
  display: grid;
  gap: 18px;
  border-right: 1px solid var(--sidebar-border);
  box-shadow: var(--sidebar-shadow);
  background: var(--sidebar-bg);
  overflow: hidden;
}

.app-sidebar::before {
  content: '';
  position: absolute;
  inset: 18px 12px auto;
  height: 220px;
  border-radius: 28px;
  background: var(--sidebar-glow);
  opacity: 0.9;
  pointer-events: none;
}

.app-sidebar--admin {
  --sidebar-bg:
    linear-gradient(180deg, rgba(15, 23, 42, 0.98) 0%, rgba(17, 24, 39, 0.97) 42%, rgba(15, 23, 42, 0.96) 100%);
  --sidebar-border: rgba(148, 163, 184, 0.18);
  --sidebar-shadow: inset -1px 0 0 rgba(255, 255, 255, 0.04);
  --sidebar-glow: radial-gradient(circle at top left, rgba(59, 130, 246, 0.26), transparent 64%);
  --sidebar-brand-bg: rgba(15, 23, 42, 0.46);
  --sidebar-brand-border: rgba(148, 163, 184, 0.18);
  --sidebar-brand-text: #f8fbff;
  --sidebar-tag-bg: rgba(59, 130, 246, 0.24);
  --sidebar-tag-text: #eff6ff;
  --sidebar-nav-bg: rgba(15, 23, 42, 0.32);
  --sidebar-nav-border: rgba(148, 163, 184, 0.14);
  --sidebar-item-hover: rgba(59, 130, 246, 0.14);
  --sidebar-item-active: linear-gradient(135deg, rgba(59, 130, 246, 0.92), rgba(29, 78, 216, 0.94));
  --sidebar-item-shadow: 0 14px 24px rgba(37, 99, 235, 0.28);
}

.app-sidebar--user {
  --sidebar-bg:
    linear-gradient(180deg, rgba(255, 247, 237, 0.98) 0%, rgba(254, 252, 232, 0.96) 46%, rgba(236, 253, 245, 0.96) 100%);
  --sidebar-border: rgba(217, 119, 6, 0.14);
  --sidebar-shadow: inset -1px 0 0 rgba(120, 53, 15, 0.04);
  --sidebar-glow: radial-gradient(circle at top left, rgba(249, 115, 22, 0.18), transparent 64%);
  --sidebar-brand-bg: rgba(255, 255, 255, 0.56);
  --sidebar-brand-border: rgba(217, 119, 6, 0.12);
  --sidebar-brand-text: #7c2d12;
  --sidebar-tag-bg: rgba(13, 148, 136, 0.14);
  --sidebar-tag-text: #0f766e;
  --sidebar-nav-bg: rgba(255, 255, 255, 0.48);
  --sidebar-nav-border: rgba(217, 119, 6, 0.1);
  --sidebar-item-hover: rgba(249, 115, 22, 0.1);
  --sidebar-item-active: linear-gradient(135deg, rgba(13, 148, 136, 0.96), rgba(15, 118, 110, 0.94));
  --sidebar-item-shadow: 0 14px 24px rgba(13, 148, 136, 0.18);
}

.app-sidebar__brand,
.app-sidebar__scroll {
  position: relative;
  z-index: 1;
}

.app-sidebar__brand {
  padding: 18px 16px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  color: var(--sidebar-brand-text);
  border-radius: 24px;
  background: var(--sidebar-brand-bg);
  border: 1px solid var(--sidebar-brand-border);
  backdrop-filter: blur(14px);
}

.app-sidebar__scope-tag {
  flex-shrink: 0;
  margin-top: 4px;
  border: 0;
  background: var(--sidebar-tag-bg);
  color: var(--sidebar-tag-text);
}

.app-sidebar__scroll {
  min-height: 0;
}

.app-sidebar__nav {
  padding: 10px;
  border-radius: 28px;
  background: var(--sidebar-nav-bg);
  border: 1px solid var(--sidebar-nav-border);
  backdrop-filter: blur(16px);
}

.app-sidebar__menu {
  border-right: 0;
  display: grid;
  gap: 6px;
}

.app-sidebar__item-title {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.app-sidebar :deep(.el-menu-item) {
  height: 52px;
  margin: 0;
  border-radius: 18px;
  padding: 0 16px;
}

.app-sidebar :deep(.el-menu-item:hover) {
  background: var(--sidebar-item-hover);
}

.app-sidebar :deep(.el-menu-item.is-active) {
  background: var(--sidebar-item-active);
  box-shadow: var(--sidebar-item-shadow);
}
</style>
