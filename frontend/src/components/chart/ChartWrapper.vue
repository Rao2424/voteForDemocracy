<template>
  <div class="chart-wrapper card-surface" :style="{ height }">
    <div ref="chartRef" class="chart-wrapper__canvas" />

    <div v-if="!hasOption" class="chart-wrapper__empty">
      <AppEmptyState :description="emptyText" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts';
import type { EChartsOption } from 'echarts';
import AppEmptyState from '@/components/common/AppEmptyState.vue';

const props = withDefaults(
  defineProps<{
    option?: EChartsOption | null;
    height?: string;
    emptyText?: string;
  }>(),
  {
    height: '320px',
    emptyText: '暂无图表数据',
  },
);

const chartRef = ref<HTMLDivElement | null>(null);
let chart: echarts.ECharts | null = null;
let resizeObserver: ResizeObserver | null = null;

const hasOption = computed(() => Boolean(props.option));

function renderChart(): void {
  if (!chartRef.value) {
    return;
  }

  if (!props.option) {
    chart?.clear();
    return;
  }

  chart ??= echarts.init(chartRef.value);
  chart.setOption(props.option, true);
}

function resizeChart(): void {
  chart?.resize();
}

onMounted(async () => {
  await nextTick();
  renderChart();

  if (typeof ResizeObserver !== 'undefined' && chartRef.value) {
    resizeObserver = new ResizeObserver(() => resizeChart());
    resizeObserver.observe(chartRef.value);
  } else {
    window.addEventListener('resize', resizeChart);
  }
});

watch(
  () => props.option,
  async () => {
    await nextTick();
    renderChart();
  },
  { deep: true },
);

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  resizeObserver = null;
  window.removeEventListener('resize', resizeChart);
  chart?.dispose();
  chart = null;
});
</script>

<style scoped>
.chart-wrapper {
  position: relative;
  overflow: hidden;
  padding: 16px;
}

.chart-wrapper__canvas {
  width: 100%;
  height: 100%;
}

.chart-wrapper__empty {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
}
</style>
