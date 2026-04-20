<template>
  <div :class="['public-layout', { 'public-layout--compact': compact }]">
    <div class="public-layout__glow public-layout__glow--one" />
    <div class="public-layout__glow public-layout__glow--two" />

    <div class="public-layout__shell">
      <aside v-if="!compact" class="public-layout__hero card-surface">
        <BrandMark />

        <h1 class="public-layout__title">民主测评系统</h1>
        <p class="public-layout__subtitle">
          面向测评发布、用户参与、结果统计和数据导出的统一平台，提供清晰稳定的公共访问入口。
        </p>

        <ul class="public-layout__points">
          <li>统一请求封装与 Token 持久化</li>
          <li>管理员端与用户端双端布局</li>
          <li>路由守卫、权限校验与全局错误提示</li>
        </ul>
      </aside>

      <section class="public-layout__panel card-surface">
        <slot />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import BrandMark from '@/components/layout/BrandMark.vue';

defineProps<{
  compact?: boolean;
}>();
</script>
