<template>
  <div class="admin-page">
    <el-card shadow="never" class="card-surface">
      <div class="admin-section-head">
        <div>
          <p class="admin-section-head__eyebrow">公告管理</p>
          <h1>后台公告列表</h1>
          <p>统一维护草稿、已发布和已归档的公告内容。</p>
        </div>

        <el-space wrap>
          <el-button @click="loadPage">刷新数据</el-button>
          <el-button type="primary" @click="goCreate">发布公告</el-button>
        </el-space>
      </div>

      <el-form :inline="true" :model="query" class="admin-filter" @submit.prevent="loadPage">
        <el-form-item label="关键字">
          <el-input v-model="query.keyword" placeholder="标题或正文关键字" clearable style="width: 240px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="query.status" placeholder="全部" clearable style="width: 140px">
            <el-option v-for="item in statusOptions" :key="String(item.value)" :label="item.label" :value="item.value" />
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
        <el-table-column prop="contentPreview" label="摘要" min-width="320" show-overflow-tooltip />
        <el-table-column label="状态" width="120">
          <template #default="{ row }">
            <el-tag effect="plain" :type="statusTagType(row.status)">
              {{ row.statusLabel || getAnnouncementStatusLabel(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="发布时间" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.publishTime) }}
          </template>
        </el-table-column>
        <el-table-column label="更新时间" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.updatedAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-space wrap>
              <el-button text type="primary" @click="openDetail(row.id)">预览</el-button>
              <el-button text type="primary" @click="goEdit(row.id)">编辑</el-button>
              <el-button v-if="row.status !== 1" text type="success" @click="publish(row.id)">发布</el-button>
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

    <el-drawer v-model="detailVisible" size="46%" :with-header="false">
      <div v-if="detailLoading" class="notice-drawer">
        <el-skeleton animated :rows="8" />
      </div>
      <div v-else-if="detail" class="notice-drawer">
        <div class="notice-drawer__head">
          <div>
            <p class="admin-section-head__eyebrow">公告预览</p>
            <h2>{{ detail.title }}</h2>
          </div>
          <el-button @click="detailVisible = false">关闭</el-button>
        </div>

        <div class="notice-drawer__meta">
          <el-tag effect="plain" :type="statusTagType(detail.status)">
            {{ detail.statusLabel || getAnnouncementStatusLabel(detail.status) }}
          </el-tag>
          <span>发布时间：{{ formatDateTime(detail.publishTime) }}</span>
          <span>更新时间：{{ formatDateTime(detail.updatedAt) }}</span>
        </div>

        <div class="notice-drawer__content">
          {{ detail.content }}
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import type { AnnouncementDetail, AnnouncementListItem, AnnouncementQueryRequest } from '@contracts';
import {
  deleteAdminAnnouncement,
  fetchAdminAnnouncementDetail,
  fetchAdminAnnouncementPage,
  publishAdminAnnouncement,
} from '@/api/admin';
import { getAnnouncementStatusLabel } from '@/utils/domain';
import { formatDateTime } from '@/utils/format';

const router = useRouter();
const records = ref<AnnouncementListItem[]>([]);
const total = ref(0);
const detailVisible = ref(false);
const detailLoading = ref(false);
const detail = ref<AnnouncementDetail | null>(null);
const query = reactive<AnnouncementQueryRequest>({
  keyword: '',
  status: undefined,
  pageNo: 1,
  pageSize: 10,
});

const statusOptions = [
  { label: '全部', value: undefined },
  { label: '草稿', value: 0 },
  { label: '已发布', value: 1 },
  { label: '已归档', value: 2 },
];

function statusTagType(status: number | null | undefined): 'info' | 'success' | 'warning' {
  switch (status) {
    case 1:
      return 'success';
    case 2:
      return 'warning';
    default:
      return 'info';
  }
}

async function loadPage(): Promise<void> {
  const page = await fetchAdminAnnouncementPage({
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
  router.push('/admin/notice/create');
}

function goEdit(id: number): void {
  router.push(`/admin/notice/edit/${id}`);
}

async function openDetail(id: number): Promise<void> {
  detailVisible.value = true;
  detailLoading.value = true;
  try {
    detail.value = await fetchAdminAnnouncementDetail(id);
  } finally {
    detailLoading.value = false;
  }
}

async function publish(id: number): Promise<void> {
  await ElMessageBox.confirm('确认直接发布该公告吗？', '发布公告', {
    confirmButtonText: '发布',
    cancelButtonText: '取消',
    type: 'warning',
  });

  await publishAdminAnnouncement(id);
  ElMessage.success('公告已发布');
  await loadPage();
}

async function confirmRemove(row: AnnouncementListItem): Promise<void> {
  await ElMessageBox.confirm(`确认删除公告“${row.title}”吗？`, '删除公告', {
    confirmButtonText: '删除',
    cancelButtonText: '取消',
    type: 'warning',
  });

  await deleteAdminAnnouncement(row.id);
  ElMessage.success('公告已删除');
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

.admin-section-head h1,
.notice-drawer__head h2 {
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

.notice-drawer {
  display: grid;
  gap: 18px;
}

.notice-drawer__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.notice-drawer__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  color: #475569;
}

.notice-drawer__content {
  white-space: pre-wrap;
  line-height: 1.7;
  color: #0f172a;
}

@media (max-width: 900px) {
  .admin-section-head,
  .notice-drawer__head {
    flex-direction: column;
  }

  .admin-pagination {
    justify-content: center;
  }
}
</style>
