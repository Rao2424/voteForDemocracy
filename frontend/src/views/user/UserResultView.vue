<template>
  <div class="page-shell user-result">
    <el-card shadow="never" class="card-surface user-result__hero">
      <div class="user-result__hero-top">
        <div>
          <p class="page-shell__eyebrow">结果查看</p>
          <h1 class="page-title">{{ result?.title || '评测结果' }}</h1>
        </div>

        <div class="user-result__hero-actions">
          <el-button @click="router.back()">返回</el-button>
          <el-button v-if="pollId" type="primary" @click="router.push(`/user/evaluation/${pollId}`)">返回投票</el-button>
          <el-button @click="router.push('/user/home')">回到首页</el-button>
        </div>
      </div>

      <div class="user-result__meta">
        <el-tag effect="plain">{{ result?.pollTypeLabel || '未知类型' }}</el-tag>
        <el-tag effect="plain" :type="result?.status === 2 ? 'success' : result?.status === 1 ? 'warning' : 'info'">
          {{ result?.statusLabel || '未知状态' }}
        </el-tag>
        <el-tag v-if="result?.anonymous" effect="plain" type="warning">匿名</el-tag>
        <el-tag effect="plain" type="info">总票数 {{ result?.totalVotes ?? 0 }}</el-tag>
      </div>

      <div class="user-result__toolbar">
        <div class="user-result__toolbar-item">
          <span>展示前 N 项</span>
          <el-input-number v-model="topN" :min="1" :max="100" controls-position="right" />
        </div>
        <el-button :loading="loading" type="primary" @click="loadResult">刷新结果</el-button>
      </div>
    </el-card>

    <el-card v-if="loading" shadow="never" class="card-surface">
      <el-skeleton animated :rows="8" />
    </el-card>

    <template v-else-if="result">
      <ChartWrapper :option="chartOption" height="360px" empty-text="暂无图表数据" />

      <el-card shadow="never" class="card-surface">
        <div class="user-result__table-head">
          <div>
            <p class="page-shell__eyebrow">排名明细</p>
            <h2 class="user-result__section-title">选项统计</h2>
          </div>
          <el-tag effect="plain" type="info">前 {{ topN }} 项</el-tag>
        </div>

        <el-table :data="result.rankings" stripe class="user-result__table">
          <el-table-column label="#" width="70">
            <template #default="{ $index }">
              {{ $index + 1 }}
            </template>
          </el-table-column>
          <el-table-column prop="optionName" label="选项" min-width="220" />
          <el-table-column prop="selectionCount" label="得票数" width="120">
            <template #default="{ row }">
              {{ formatNumber(row.selectionCount) }}
            </template>
          </el-table-column>
          <el-table-column prop="scoreCount" label="评分数" width="120">
            <template #default="{ row }">
              {{ formatNumber(row.scoreCount) }}
            </template>
          </el-table-column>
          <el-table-column prop="averageScore" label="平均分" width="120">
            <template #default="{ row }">
              {{ row.averageScore?.toFixed?.(2) ?? '-' }}
            </template>
          </el-table-column>
          <el-table-column prop="selectionRate" label="占比" width="120">
            <template #default="{ row }">
              {{ formatPercent(row.selectionRate) }}
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </template>

    <AppEmptyState v-else description="暂无结果数据" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { EChartsOption } from 'echarts';
import ChartWrapper from '@/components/chart/ChartWrapper.vue';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
import { fetchPollResult } from '@/api/user';
import { formatNumber, formatPercent } from '@/utils/format';

const route = useRoute();
const router = useRouter();
const loading = ref(true);
const topN = ref(10);
const result = ref<Awaited<ReturnType<typeof fetchPollResult>> | null>(null);

const pollId = computed<number | null>(() => {
  const raw = route.params.id;
  const value = Array.isArray(raw) ? raw[0] : raw;
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : null;
});

const chartOption = computed<EChartsOption | null>(() => {
  if (!result.value?.chartPoints?.length) {
    return null;
  }

  const names = result.value.chartPoints.map((item) => item.name);
  const values = result.value.chartPoints.map((item) => item.value ?? 0);

  return {
    tooltip: { trigger: 'axis' },
    grid: { left: 24, right: 24, top: 36, bottom: 32, containLabel: true },
    xAxis: {
      type: 'category',
      data: names,
      axisLabel: { color: '#475569' },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#475569' },
      splitLine: { lineStyle: { color: 'rgba(15, 23, 42, 0.08)' } },
    },
    series: [
      {
        type: 'bar',
        data: values,
        barMaxWidth: 42,
        itemStyle: { color: '#2563eb', borderRadius: [10, 10, 0, 0] },
      },
    ],
  };
});

async function loadResult(): Promise<void> {
  if (pollId.value == null) {
    return;
  }

  loading.value = true;
  try {
    result.value = await fetchPollResult(pollId.value, topN.value);
  } finally {
    loading.value = false;
  }
}

watch(
  [pollId, topN],
  () => {
    void loadResult();
  },
  { immediate: true },
);
</script>

<style scoped>
.user-result {
  gap: 20px;
}

.user-result__hero {
  padding: 28px;
}

.user-result__hero-top {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: flex-start;
}

.user-result__hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
}

.user-result__meta {
  margin-top: 18px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.user-result__toolbar {
  margin-top: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.user-result__toolbar-item {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #475569;
}

.user-result__table-head {
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.user-result__section-title {
  margin: 0;
  font-size: 20px;
}

.user-result__table :deep(.cell) {
  word-break: break-word;
}

@media (max-width: 900px) {
  .user-result__hero-top,
  .user-result__toolbar,
  .user-result__table-head {
    flex-direction: column;
    align-items: stretch;
  }

  .user-result__hero-actions {
    justify-content: flex-start;
  }
}
</style>
