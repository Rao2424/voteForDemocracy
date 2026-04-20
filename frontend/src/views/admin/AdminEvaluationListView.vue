<template>
  <div class="admin-page">
    <el-card shadow="never" class="card-surface">
      <div class="admin-section-head">
        <div>
          <p class="admin-section-head__eyebrow">测评管理</p>
          <h1>测评列表</h1>
        </div>

        <el-space wrap>
          <el-button v-if="canExportResults" plain @click="goExport">导出结果</el-button>
          <el-button v-if="canManagePolls" type="primary" @click="goCreate">新建测评</el-button>
        </el-space>
      </div>

      <el-form :inline="true" :model="query" class="admin-filter" @submit.prevent="loadPage">
        <el-form-item label="关键词">
          <el-input v-model="query.keyword" placeholder="标题或描述" clearable style="width: 220px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="query.status" placeholder="全部" clearable style="width: 140px">
            <el-option v-for="item in statusOptions" :key="item.value ?? 'all'" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadPage">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never" class="card-surface">
      <el-table :data="records" stripe class="admin-table">
        <el-table-column prop="title" label="标题" min-width="220" />
        <el-table-column prop="description" label="描述" min-width="220" show-overflow-tooltip />
        <el-table-column label="类型" width="110">
          <template #default="{ row }">
            <el-tag effect="plain">{{ row.pollTypeLabel || getPollTypeLabel(row.pollType) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="110">
          <template #default="{ row }">
            <el-tag effect="plain" :type="statusTagType(row.status)">{{ row.statusLabel || getPollStatusLabel(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="匿名" width="90">
          <template #default="{ row }">
            <el-tag effect="plain" :type="row.anonymous ? 'success' : 'info'">
              {{ row.anonymous ? '是' : '否' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="开始时间" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.startTime) }}
          </template>
        </el-table-column>
        <el-table-column label="结束时间" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.endTime) }}
          </template>
        </el-table-column>
        <el-table-column label="投票数" width="110" align="right">
          <template #default="{ row }">
            {{ formatNumber(row.voteCount) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-space wrap>
              <el-button text type="primary" @click="goDetail(row.id)">详情</el-button>
              <el-button text type="primary" @click="goEdit(row.id)">编辑</el-button>
              <el-button text type="primary" @click="goResult(row.id)">结果</el-button>
              <el-button text type="danger" @click="confirmRemove(row)">删除</el-button>
            </el-space>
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
import { computed, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import type { PollListItem, PollQueryRequest } from '@contracts';
import { deleteAdminPoll, fetchAdminPollPage } from '@/api/admin';
import { useAuthStore } from '@/store/auth';
import { formatDateTime, formatNumber } from '@/utils/format';
import { getPollStatusLabel, getPollTypeLabel } from '@/utils/poll';

const auth = useAuthStore();
const router = useRouter();
const records = ref<PollListItem[]>([]);
const total = ref(0);
const query = reactive<PollQueryRequest>({
  keyword: '',
  status: undefined,
  pageNo: 1,
  pageSize: 10,
});

const statusOptions = [
  { label: '全部', value: undefined },
  { label: '草稿', value: 0 },
  { label: '待发布', value: 1 },
  { label: '进行中', value: 2 },
  { label: '已结束', value: 3 },
];
const canManagePolls = computed(() => auth.permissions.includes('poll:manage'));
const canExportResults = computed(() => auth.permissions.includes('result:export'));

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
    status: query.status,
    pageNo: query.pageNo,
    pageSize: query.pageSize,
  });

  records.value = page.records;
  total.value = page.total;
}

function resetQuery(): void {
  query.keyword = '';
  query.status = undefined;
  query.pageNo = 1;
  void loadPage();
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

function goCreate(): void {
  router.push('/admin/evaluation/create');
}

function goEdit(id: number): void {
  router.push(`/admin/evaluation/edit/${id}`);
}

function goDetail(id: number): void {
  router.push(`/admin/evaluation/detail/${id}`);
}

function goResult(id: number): void {
  router.push(`/admin/evaluation/result/${id}`);
}

function goExport(): void {
  router.push('/admin/export');
}

async function confirmRemove(row: PollListItem): Promise<void> {
  await ElMessageBox.confirm(`确认删除「${row.title}」吗？`, '删除测评', {
    confirmButtonText: '删除',
    cancelButtonText: '取消',
    type: 'warning',
  });

  await deleteAdminPoll(row.id);
  ElMessage.success('已删除');
  await loadPage();
}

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
