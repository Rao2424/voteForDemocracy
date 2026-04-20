<template>
  <div class="admin-page">
    <el-card shadow="never" class="card-surface">
      <div class="admin-section-head">
        <div>
          <p class="admin-section-head__eyebrow">测评管理</p>
          <h1>测评详情</h1>
          <p>查看测评基础信息和选项配置。</p>
        </div>

        <el-space wrap>
          <el-button @click="goList">返回列表</el-button>
          <el-button plain @click="goEdit">编辑测评</el-button>
          <el-button type="primary" plain @click="goResult">查看结果</el-button>
        </el-space>
      </div>
    </el-card>

    <el-card shadow="never" class="card-surface">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="标题">{{ detail?.title }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag effect="plain" :type="statusTagType(detail?.status)">{{ detail?.statusLabel }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="类型">{{ detail?.pollTypeLabel }}</el-descriptions-item>
        <el-descriptions-item label="匿名">
          <el-tag effect="plain" :type="detail?.anonymous ? 'success' : 'info'">{{ detail?.anonymous ? '是' : '否' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="开始时间">{{ formatDateTime(detail?.startTime) }}</el-descriptions-item>
        <el-descriptions-item label="结束时间">{{ formatDateTime(detail?.endTime) }}</el-descriptions-item>
        <el-descriptions-item label="发布时间">{{ formatDateTime(detail?.publishedAt) }}</el-descriptions-item>
        <el-descriptions-item label="创建人">{{ detail?.creatorId ?? '-' }}</el-descriptions-item>
        <el-descriptions-item label="排序权重">{{ detail?.sortOrder ?? '-' }}</el-descriptions-item>
        <el-descriptions-item label="描述" :span="2">{{ detail?.description || '-' }}</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card shadow="never" class="card-surface">
      <div class="admin-section-head admin-section-head--compact">
        <div>
          <h2>选项列表</h2>
          <p>展示每个选项的状态、排序与说明。</p>
        </div>
      </div>

      <el-table :data="detail?.options ?? []" stripe class="admin-table">
        <el-table-column type="index" width="80" />
        <el-table-column prop="optionName" label="选项名称" min-width="180" />
        <el-table-column prop="optionDesc" label="说明" min-width="220" show-overflow-tooltip />
        <el-table-column label="排序" width="100" align="right">
          <template #default="{ row }">
            {{ row.sortOrder ?? '-' }}
          </template>
        </el-table-column>
        <el-table-column label="状态" width="110">
          <template #default="{ row }">
            <el-tag effect="plain" :type="row.status === 1 ? 'success' : 'info'">{{ row.status === 1 ? '启用' : '禁用' }}</el-tag>
          </template>
        </el-table-column>
      </el-table>

      <el-empty v-if="!detail?.options?.length" description="暂无选项" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { fetchAdminPollDetail } from '@/api/admin';
import { formatDateTime } from '@/utils/format';
import type { PollDetail } from '@contracts';

const route = useRoute();
const router = useRouter();
const detail = ref<PollDetail | null>(null);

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

async function loadDetail(): Promise<void> {
  if (!Number.isFinite(pollId.value)) {
    return;
  }

  detail.value = await fetchAdminPollDetail(pollId.value);
}

function goList(): void {
  router.push('/admin/evaluation/list');
}

function goEdit(): void {
  router.push(`/admin/evaluation/edit/${pollId.value}`);
}

function goResult(): void {
  router.push(`/admin/evaluation/result/${pollId.value}`);
}

watch(
  () => route.path,
  () => {
    void loadDetail();
  },
  { immediate: true },
);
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
