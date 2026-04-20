<template>
  <el-tag :type="resolvedType" :effect="resolvedEffect" :size="size">
    {{ resolvedLabel }}
  </el-tag>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { TagProps } from 'element-plus';

type StatusValue = string | number | boolean | null | undefined;

interface StatusOption {
  value: StatusValue;
  label: string;
  type?: TagProps['type'];
  effect?: TagProps['effect'];
}

const props = withDefaults(
  defineProps<{
    value?: StatusValue;
    options?: StatusOption[];
    fallbackLabel?: string;
    fallbackType?: TagProps['type'];
    effect?: TagProps['effect'];
    size?: TagProps['size'];
  }>(),
  {
    fallbackLabel: '未知',
    fallbackType: 'info',
    effect: 'plain',
    size: 'default',
  },
);

const matchedOption = computed(() => props.options?.find((option) => option.value === props.value));

const resolvedLabel = computed(() => matchedOption.value?.label ?? props.fallbackLabel);
const resolvedType = computed(() => matchedOption.value?.type ?? props.fallbackType);
const resolvedEffect = computed(() => matchedOption.value?.effect ?? props.effect);
</script>
