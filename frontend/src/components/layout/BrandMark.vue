<template>
  <div class="brand-mark" :class="{ 'brand-mark--compact': compact }">
    <div class="brand-mark__copy">
      <p class="brand-mark__title">{{ title }}</p>
      <p class="brand-mark__subtitle">{{ subtitle }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { APP_NAME, APP_SHORT_NAME } from '@/constants/app';

withDefaults(
  defineProps<{
    compact?: boolean;
    title?: string;
    subtitle?: string;
  }>(),
  {
    compact: false,
    title: APP_SHORT_NAME,
    subtitle: APP_NAME,
  },
);
</script>

<style scoped>
.brand-mark {
  display: inline-flex;
  align-items: center;
  color: inherit;
  min-width: 0;
}

.brand-mark__copy {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.brand-mark__title {
  margin: 0;
  color: inherit;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.04em;
}

.brand-mark__subtitle {
  margin: 0;
  color: inherit;
  opacity: 0.74;
  font-size: 12px;
}

.brand-mark--compact .brand-mark__copy {
  gap: 6px;
}

.brand-mark--compact .brand-mark__title {
  font-size: 22px;
  line-height: 1.1;
  font-weight: 900;
  letter-spacing: 0.06em;
}

.brand-mark--compact .brand-mark__subtitle {
  font-size: 16px;
  line-height: 1.15;
  font-weight: 700;
  opacity: 0.96;
}
</style>
