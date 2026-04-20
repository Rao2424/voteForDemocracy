<template>
  <div class="admin-page">
    <el-card v-if="selectedPoll" shadow="never" class="card-surface">
      <div class="admin-section-head">
        <div>
          <p class="admin-section-head__eyebrow">当前测评</p>
          <h1>{{ selectedPoll.title }}</h1>
          <p>{{ selectedPoll.description || '该测评暂无描述' }}</p>
        </div>

        <el-space wrap>
          <el-tag effect="plain" :type="statusTagType(selectedPoll.status)">{{ selectedPoll.statusLabel }}</el-tag>
          <el-tag effect="plain">{{ selectedPoll.pollTypeLabel }}</el-tag>
          <el-button type="primary" :loading="selectedExporting" @click="downloadSelected">导出当前测评</el-button>
        </el-space>
      </div>
    </el-card>

    <el-card shadow="never" class="card-surface">
      <div class="admin-section-head">
        <div>
          <p class="admin-section-head__eyebrow">导出中心</p>
          <h1>测评结果导出</h1>
        </div>

        <el-space wrap>
          <el-button @click="goBack">返回列表</el-button>
          <el-button type="primary" @click="loadPage">刷新数据</el-button>
        </el-space>
      </div>

      <el-form :inline="true" :model="query" class="admin-filter" @submit.prevent="loadPage">
        <el-form-item label="关键词">
          <el-input v-model="query.keyword" placeholder="标题或描述" clearable style="width: 220px" />
        </el-form-item>
        <el-form-item label="Top N">
          <el-input-number v-model="topN" :min="1" :max="100" controls-position="right" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadPage">查询</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never" class="card-surface">
      <el-table :data="records" stripe class="admin-table">
        <el-table-column prop="title" label="标题" min-width="240" />
        <el-table-column label="状态" width="110">
          <template #default="{ row }">
            <el-tag effect="plain" :type="statusTagType(row.status)">{{ row.statusLabel }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="类型" width="110">
          <template #default="{ row }">
            <el-tag effect="plain">{{ row.pollTypeLabel }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="投票数" width="120" align="right">
          <template #default="{ row }">
            {{ formatNumber(row.voteCount) }}
          </template>
        </el-table-column>
        <el-table-column label="结束时间" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.endTime) }}
          </template>
        </el-table-column>
        <el-table-column label="导出" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" text :loading="exportingId === row.id" @click="download(row.id, row.title)">
              下载
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="admin-pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :current-page="query.pageNo"
          :page-size="query.pageSize"
          :page-sizes="[10, 20, 50]"
          @current-change="handlePageChange"
          @size-change="handleSizeChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import type { PollDetail, PollListItem, PollQueryRequest } from '@contracts';
import { exportAdminPollResult, fetchAdminPollDetail, fetchAdminPollPage } from '@/api/admin';
import { downloadBlob } from '@/utils/download';
import { formatDateTime, formatNumber } from '@/utils/format';

const route = useRoute();
const router = useRouter();
const records = ref<PollListItem[]>([]);
const total = ref(0);
const exportingId = ref<number | null>(null);
const selectedPoll = ref<PollDetail | null>(null);
const selectedExporting = ref(false);
const topN = ref(10);
const query = reactive<PollQueryRequest>({
  keyword: '',
  pageNo: 1,
  pageSize: 10,
});
const selectedPollId = computed(() => {
  const value = route.query.pollId;
  const raw = Array.isArray(value) ? value[0] : value;
  const id = Number(raw);
  return Number.isFinite(id) ? id : null;
});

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

async function loadPage(): Promise<void> {
  const page = await fetchAdminPollPage({
    keyword: query.keyword?.trim() || undefined,
    pageNo: query.pageNo,
    pageSize: query.pageSize,
  });

  records.value = page.records;
  total.value = page.total;
}

async function loadSelectedPoll(): Promise<void> {
  if (!selectedPollId.value) {
    selectedPoll.value = null;
    return;
  }

  selectedPoll.value = await fetchAdminPollDetail(selectedPollId.value);
}

function handlePageChange(pageNo: number): void {
  query.pageNo = pageNo;
  void loadPage();
}

function handleSizeChange(pageSize: number): void {
  query.pageSize = pageSize;
  query.pageNo = 1;
  void loadPage();
}

function goBack(): void {
  router.push('/admin/evaluation/list');
}

async function downloadSelected(): Promise<void> {
  if (!selectedPoll.value) {
    return;
  }

  selectedExporting.value = true;
  try {
    const blob = await exportAdminPollResult(selectedPoll.value.id, topN.value);
    downloadBlob(blob, `${selectedPoll.value.title}-结果导出.xlsx`);
    ElMessage.success('导出已开始下载');
  } finally {
    selectedExporting.value = false;
  }
}

async function download(id: number, title: string): Promise<void> {
  exportingId.value = id;
  try {
    const blob = await exportAdminPollResult(id, topN.value);
    downloadBlob(blob, `${title}-结果导出.xlsx`);
    ElMessage.success('导出已开始下载');
  } finally {
    exportingId.value = null;
  }
}

watch(selectedPollId, loadSelectedPoll, { immediate: true });

onMounted(() => {
  void loadPage();
});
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
  margin-bottom: 18px;
}

.admin-section-head__eyebrow {
  margin: 0 0 8px;
  color: #64748b;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.admin-section-head h1 {
  margin: 0;
  font-size: 26px;
}

.admin-section-head p {
  margin: 6px 0 0;
  color: #64748b;
}

.admin-filter {
  margin-top: 4px;
}

.admin-pagination {
  margin-top: 18px;
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 900px) {
  .admin-section-head {
    flex-direction: column;
  }

  .admin-pagination {
    justify-content: center;
  }
}
</style>
