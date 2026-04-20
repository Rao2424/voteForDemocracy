<template>
  <div class="app-shell" :class="`app-shell--${scope}`">
    <AppSidebar :scope="scope" />

    <div class="app-shell__main">
      <AppHeader :scope="scope" />

      <main class="app-shell__content">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue';
import AppSidebar from '@/components/layout/AppSidebar.vue';

withDefaults(
  defineProps<{
    scope: 'admin' | 'user';
  }>(),
  {
    scope: 'admin',
  },
);
</script>
