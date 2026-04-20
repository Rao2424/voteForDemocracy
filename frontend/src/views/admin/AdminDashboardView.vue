<template>
  <div class="admin-page">
    <div class="admin-metrics">
      <el-card v-for="item in metricCards" :key="item.label" shadow="never" class="card-surface admin-metric-card">
        <p class="admin-metric__label">{{ item.label }}</p>
        <div class="admin-metric__value">{{ item.value }}</div>
        <p class="admin-metric__hint">{{ item.hint }}</p>
      </el-card>
    </div>

    <el-card shadow="never" class="card-surface admin-panel">
      <div class="admin-section-head">
        <div>
          <h2>数据趋势</h2>
          <p>近段时间投票走势与测评分布。</p>
        </div>

        <el-space wrap>
          <el-button type="success" @click="goProfile">个人中心</el-button>
          <el-button v-if="canManagePolls" @click="goList">查看测评</el-button>
          <el-button v-if="canManagePolls" type="primary" @click="goCreate">新建测评</el-button>
          <el-button v-if="canExportResults" plain @click="goExport">导出结果</el-button>
          <el-select v-model="trendDays" style="width: 120px">
            <el-option v-for="item in trendOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
          <el-select v-model="topN" style="width: 120px">
            <el-option v-for="item in topOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-space>
      </div>

      <div class="admin-charts">
        <ChartWrapper :option="trendChartOption" height="340px" empty-text="暂无投票趋势数据" />
        <ChartWrapper :option="statusChartOption" height="340px" empty-text="暂无状态统计数据" />
      </div>
    </el-card>

    <el-card shadow="never" class="card-surface admin-panel">
      <div class="admin-section-head">
        <div>
          <h2>热门测评</h2>
          <p>按投票量排序的测评，可直接进入详情或结果页。</p>
        </div>
        <el-button v-if="canManagePolls" plain @click="goList">进入列表</el-button>
      </div>

      <el-table :data="topPolls" stripe class="admin-table">
        <el-table-column prop="title" label="标题" min-width="220" />
        <el-table-column prop="pollTypeLabel" label="类型" width="110" />
        <el-table-column prop="statusLabel" label="状态" width="110" />
        <el-table-column label="匿名" width="90">
          <template #default="{ row }">
            <el-tag effect="plain" :type="row.anonymous ? 'success' : 'info'">
              {{ row.anonymous ? '是' : '否' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="投票数" width="120" align="right">
          <template #default="{ row }">
            {{ formatNumber(row.voteCount) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-space wrap>
              <el-button text type="primary" @click="goDetail(row.pollId)">详情</el-button>
              <el-button text type="primary" @click="goResult(row.pollId)">结果</el-button>
            </el-space>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import type { EChartsOption } from 'echarts';
import ChartWrapper from '@/components/chart/ChartWrapper.vue';
import { fetchAdminDashboardOverview } from '@/api/admin';
import { useAuthStore } from '@/store/auth';
import { formatNumber } from '@/utils/format';
import { getPollStatusLabel } from '@/utils/poll';
import type { DashboardOverview } from '@contracts';

const auth = useAuthStore();
const router = useRouter();
const overview = ref<DashboardOverview | null>(null);
const trendDays = ref(7);
const topN = ref(5);
const trendOptions = [
  { label: '近 7 天', value: 7 },
  { label: '近 14 天', value: 14 },
  { label: '近 30 天', value: 30 },
];
const topOptions = [
  { label: 'Top 5', value: 5 },
  { label: 'Top 10', value: 10 },
  { label: 'Top 20', value: 20 },
];

async function loadOverview(): Promise<void> {
  overview.value = await fetchAdminDashboardOverview(trendDays.value, topN.value);
}

watch([trendDays, topN], loadOverview, { immediate: true });

const metricCards = computed(() => {
  const data = overview.value;
  return [
    { label: '用户总数', value: formatNumber(data?.totalUsers), hint: '当前系统累计用户' },
    { label: '测评总数', value: formatNumber(data?.totalPolls), hint: '所有测评与问卷' },
    { label: '投票总数', value: formatNumber(data?.totalVotes), hint: '系统累计投票记录' },
    { label: '进行中', value: formatNumber(data?.activePolls), hint: '可参与的测评数量' },
  ];
});

const topPolls = computed(() => overview.value?.topPolls ?? []);
const canManagePolls = computed(() => auth.permissions.includes('poll:manage'));
const canExportResults = computed(() => auth.permissions.includes('result:export'));

const trendChartOption = computed<EChartsOption | null>(() => {
  const trend = overview.value?.voteTrend ?? [];
  if (!trend.length) {
    return null;
  }

  return {
    grid: { left: 16, right: 20, top: 28, bottom: 18, containLabel: true },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: trend.map((item) => item.day),
      axisLabel: { color: '#64748b' },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#64748b' },
      splitLine: { lineStyle: { color: 'rgba(15, 23, 42, 0.08)' } },
    },
    series: [
      {
        type: 'line',
        data: trend.map((item) => item.voteCount),
        smooth: true,
        symbolSize: 10,
        lineStyle: { width: 3, color: '#2563eb' },
        areaStyle: { color: 'rgba(37, 99, 235, 0.18)' },
        itemStyle: { color: '#2563eb' },
      },
    ],
  };
});

const statusChartOption = computed<EChartsOption | null>(() => {
  const stats = overview.value?.pollStatusStats ?? [];
  if (!stats.length) {
    return null;
  }

  return {
    tooltip: { trigger: 'item' },
    legend: { bottom: 0 },
    series: [
      {
        type: 'pie',
        radius: ['38%', '68%'],
        center: ['50%', '46%'],
        data: stats.map((item) => ({
          name: getPollStatusLabel(item.code),
          value: item.count,
        })),
        label: {
          formatter: '{b}\n{c}',
        },
      },
    ],
  };
});

function goList(): void {
  router.push('/admin/evaluation/list');
}

function goProfile(): void {
  router.push('/admin/profile');
}

function goCreate(): void {
  router.push('/admin/evaluation/create');
}

function goExport(): void {
  router.push('/admin/export');
}

function goDetail(id: number): void {
  router.push(`/admin/evaluation/detail/${id}`);
}

function goResult(id: number): void {
  router.push(`/admin/evaluation/result/${id}`);
}
</script>

<style scoped>
.admin-page {
  position: relative;
  display: grid;
  gap: 22px;
}

.admin-page > * {
  position: relative;
  z-index: 1;
}

.admin-page::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 164px;
  border-radius: 30px;
  background:
    linear-gradient(135deg, rgba(15, 23, 42, 0.12), rgba(8, 145, 178, 0.08)),
    repeating-linear-gradient(90deg, rgba(15, 23, 42, 0.05) 0 1px, transparent 1px 28px);
  pointer-events: none;
}

.admin-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.admin-metric-card.card-surface {
  position: relative;
  overflow: hidden;
  background: linear-gradient(160deg, rgba(15, 23, 42, 0.96), rgba(30, 41, 59, 0.94) 56%, rgba(12, 74, 110, 0.92));
  border-color: rgba(148, 163, 184, 0.18);
  box-shadow: 0 26px 52px rgba(15, 23, 42, 0.24);
}

.admin-metric-card::before {
  content: '';
  position: absolute;
  inset: 0 auto auto 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, rgba(96, 165, 250, 0.96), rgba(34, 211, 238, 0.72));
}

.admin-metric-card::after {
  content: '';
  position: absolute;
  right: -32px;
  bottom: -46px;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(96, 165, 250, 0.22), transparent 72%);
}

.admin-metric__label {
  margin: 0;
  color: rgba(191, 219, 254, 0.84);
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.admin-metric__value {
  margin-top: 10px;
  color: #f8fafc;
  font-size: 28px;
  font-weight: 700;
}

.admin-metric__hint {
  margin: 8px 0 0;
  color: rgba(203, 213, 225, 0.72);
  font-size: 12px;
}

.admin-panel.card-surface {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(241, 245, 249, 0.94));
  border-color: rgba(15, 23, 42, 0.12);
  box-shadow: 0 22px 48px rgba(15, 23, 42, 0.12);
}

.admin-panel::before {
  content: '';
  position: absolute;
  inset: 0 auto 0 0;
  width: 5px;
  background: linear-gradient(180deg, #1d4ed8, #0891b2);
}

.admin-section-head {
  margin-bottom: 18px;
  padding-bottom: 14px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.08);
}

.admin-section-head h2 {
  margin: 0;
  font-size: 20px;
  color: #0f172a;
  font-weight: 800;
  letter-spacing: 0.08em;
}

.admin-section-head p {
  margin: 6px 0 0;
  color: #475569;
}

.admin-charts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.admin-table {
  width: 100%;
}

.admin-panel :deep(.el-table) {
  --el-table-border-color: rgba(15, 23, 42, 0.08);
  --el-table-header-bg-color: rgba(15, 23, 42, 0.04);
  --el-table-row-hover-bg-color: rgba(59, 130, 246, 0.06);
}

.admin-panel :deep(.el-table th.el-table__cell) {
  color: #334155;
  font-weight: 700;
}

@media (max-width: 1200px) {
  .admin-metrics,
  .admin-charts {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 900px) {
  .admin-section-head {
    flex-direction: column;
  }

  .admin-metrics,
  .admin-charts {
    grid-template-columns: 1fr;
  }
}
</style>
