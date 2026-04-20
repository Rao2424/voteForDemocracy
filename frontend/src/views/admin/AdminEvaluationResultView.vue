<template>
  <div class="admin-page">
    <el-card shadow="never" class="card-surface">
      <div class="admin-section-head">
        <div>
          <p class="admin-section-head__eyebrow">测评管理</p>
          <h1>测评结果</h1>
          <p>查看结果分布、排行榜，并可直接导出当前测评结果。</p>
        </div>

        <el-space wrap>
          <el-input-number v-model="topN" :min="1" :max="100" controls-position="right" />
          <el-button @click="goDetail">返回详情</el-button>
          <el-button plain @click="goExport">导出页面</el-button>
          <el-button type="primary" :loading="exporting" @click="downloadResult">直接导出</el-button>
        </el-space>
      </div>
    </el-card>

    <el-card shadow="never" class="card-surface" v-if="result">
      <el-descriptions :column="3" border>
        <el-descriptions-item label="标题">{{ result.title }}</el-descriptions-item>
        <el-descriptions-item label="类型">{{ result.pollTypeLabel }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag effect="plain" :type="statusTagType(result.status)">{{ result.statusLabel }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="总票数">{{ formatNumber(result.totalVotes) }}</el-descriptions-item>
        <el-descriptions-item label="匿名">{{ result.anonymous ? '是' : '否' }}</el-descriptions-item>
        <el-descriptions-item label="发布时间">{{ formatDateTime(result.publishedAt) }}</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card shadow="never" class="card-surface">
      <div class="admin-section-head admin-section-head--compact">
        <div>
          <h2>结果图表</h2>
          <p>按照当前 Top N 展示选项票数分布。</p>
        </div>
      </div>
      <ChartWrapper :option="chartOption" height="360px" empty-text="暂无结果数据" />
    </el-card>

    <el-card shadow="never" class="card-surface">
      <div class="admin-section-head admin-section-head--compact">
        <div>
          <h2>排行明细</h2>
          <p>显示选项票数、得分和占比。</p>
        </div>
      </div>

      <el-table :data="result?.rankings ?? []" stripe class="admin-table">
        <el-table-column type="index" width="80" />
        <el-table-column prop="optionName" label="选项名称" min-width="180" />
        <el-table-column prop="optionDesc" label="说明" min-width="220" show-overflow-tooltip />
        <el-table-column label="票数" width="110" align="right">
          <template #default="{ row }">
            {{ formatNumber(row.selectionCount) }}
          </template>
        </el-table-column>
        <el-table-column label="得分" width="110" align="right">
          <template #default="{ row }">
            {{ formatNumber(row.scoreCount) }}
          </template>
        </el-table-column>
        <el-table-column label="平均分" width="110" align="right">
          <template #default="{ row }">
            {{ row.averageScore ?? '-' }}
          </template>
        </el-table-column>
        <el-table-column label="占比" width="110" align="right">
          <template #default="{ row }">
            {{ formatPercent(row.selectionRate) }}
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { EChartsOption } from 'echarts';
import { ElMessage } from 'element-plus';
import type { PollResult } from '@contracts';
import ChartWrapper from '@/components/chart/ChartWrapper.vue';
import { exportAdminPollResult, fetchAdminPollResult } from '@/api/admin';
import { downloadBlob } from '@/utils/download';
import { formatDateTime, formatNumber, formatPercent } from '@/utils/format';

const route = useRoute();
const router = useRouter();
const result = ref<PollResult | null>(null);
const topN = ref(10);
const exporting = ref(false);

const pollId = computed(() => Number(route.params.id));

function statusTagType(status: number | null | undefined): 'info' | 'success' | 'warning' | 'danger' {
  switch (status) {
    case 0:
      return 'info';
    case 1:
      return 'warning';
    case 2:
      return 'success';
    case 3:
      return 'danger';
    default:
      return 'info';
  }
}

const chartOption = computed<EChartsOption | null>(() => {
  const points = result.value?.chartPoints ?? [];
  if (!points.length) {
    return null;
  }

  return {
    grid: { left: 12, right: 20, top: 20, bottom: 16, containLabel: true },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
    },
    xAxis: {
      type: 'value',
      axisLabel: { color: '#64748b' },
      splitLine: { lineStyle: { color: 'rgba(15, 23, 42, 0.08)' } },
    },
    yAxis: {
      type: 'category',
      data: points.map((item) => item.name),
      axisLabel: { color: '#64748b' },
    },
    series: [
      {
        type: 'bar',
        data: points.map((item) => ({
          value: item.value,
          itemStyle: { color: '#2563eb' },
        })),
        label: { show: true, position: 'right' },
      },
    ],
  };
});

async function loadResult(): Promise<void> {
  if (!Number.isFinite(pollId.value)) {
    return;
  }

  result.value = await fetchAdminPollResult(pollId.value, topN.value);
}

async function downloadResult(): Promise<void> {
  if (!result.value) {
    return;
  }

  exporting.value = true;
  try {
    const blob = await exportAdminPollResult(result.value.pollId, topN.value);
    downloadBlob(blob, `${result.value.title}-结果导出.xlsx`);
    ElMessage.success('已开始下载');
  } finally {
    exporting.value = false;
  }
}

function goDetail(): void {
  router.push(`/admin/evaluation/detail/${pollId.value}`);
}

function goExport(): void {
  router.push(`/admin/export?pollId=${pollId.value}`);
}

watch([pollId, topN], () => {
  void loadResult();
}, { immediate: true });
</script>

<style scoped>
.admin-page {
  display: grid;
  gap: 20px;
}

.admin-section-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.admin-section-head--compact {
  margin-bottom: 16px;
}

.admin-section-head__eyebrow {
  margin: 0 0 8px;
  color: #64748b;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.admin-section-head h1,
.admin-section-head h2 {
  margin: 0;
}

.admin-section-head p {
  margin: 6px 0 0;
  color: #64748b;
}

@media (max-width: 900px) {
  .admin-section-head {
    flex-direction: column;
  }
}
</style>
