<template>
  <div class="page-shell user-notice">
    <el-card shadow="never" class="card-surface user-notice__hero">
      <div class="user-notice__hero-top">
        <div>
          <p class="page-shell__eyebrow">公告中心</p>
          <h1 class="page-title">查看发布通知和系统公告</h1>
        </div>

        <div class="user-notice__hero-actions">
          <el-button @click="router.push('/user/home')">返回首页</el-button>
          <el-button type="primary" @click="router.push('/user/profile')">个人信息</el-button>
        </div>
      </div>

      <div class="user-notice__toolbar">
        <el-input v-model="keyword" clearable placeholder="搜索公告标题" class="user-notice__search" @keyup.enter="search">
          <template #append>
            <el-button @click="search">搜索</el-button>
          </template>
        </el-input>
        <el-button :loading="loading" @click="loadPage">刷新</el-button>
      </div>
    </el-card>

    <el-card v-if="loading" shadow="never" class="card-surface">
      <el-skeleton animated :rows="6" />
    </el-card>

    <template v-else>
      <div v-if="records.length" class="user-notice__list">
        <el-card
          v-for="item in records"
          :key="item.id"
          shadow="never"
          class="card-surface user-notice__item"
          @click="openDetail(item.id)"
        >
          <div class="user-notice__item-top">
            <div>
              <h3 class="user-notice__item-title">{{ item.title }}</h3>
              <p class="user-notice__item-desc">{{ item.contentPreview }}</p>
            </div>

            <el-tag effect="plain" :type="item.status === 1 ? 'success' : item.status === 0 ? 'warning' : 'info'">
              {{ item.statusLabel || getAnnouncementStatusLabel(item.status) }}
            </el-tag>
          </div>

          <div class="user-notice__item-meta">
            <span>发布时间：{{ formatDateTime(item.publishTime) }}</span>
            <span>创建时间：{{ formatDateTime(item.createdAt) }}</span>
          </div>
        </el-card>
      </div>

      <AppEmptyState v-else description="暂无公告" />
    </template>

    <div class="user-notice__footer">
      <el-pagination
        background
        layout="total, prev, pager, next, sizes"
        :total="total"
        :current-page="pageNo"
        :page-size="pageSize"
        :page-sizes="[5, 10, 20]"
        @current-change="changePage"
        @size-change="changePageSize"
      />
    </div>

    <el-drawer v-model="drawerVisible" size="48%" :with-header="false">
      <template v-if="detail">
        <div class="user-notice__drawer">
          <div class="user-notice__drawer-head">
            <div>
              <p class="page-shell__eyebrow">公告详情</p>
              <h2 class="user-notice__drawer-title">{{ detail.title }}</h2>
            </div>
            <el-button @click="drawerVisible = false">关闭</el-button>
          </div>

          <div class="user-notice__drawer-meta">
            <el-tag effect="plain">{{ detail.statusLabel || getAnnouncementStatusLabel(detail.status) }}</el-tag>
            <span>发布时间：{{ formatDateTime(detail.publishTime) }}</span>
          </div>

          <div class="user-notice__drawer-content">{{ detail.content }}</div>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import type { AnnouncementDetail, AnnouncementListItem } from '@contracts';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
import { fetchAnnouncementDetail, fetchAnnouncements } from '@/api/user';
import { formatDateTime } from '@/utils/format';
import { getAnnouncementStatusLabel } from '@/utils/domain';

const router = useRouter();
const loading = ref(true);
const records = ref<AnnouncementListItem[]>([]);
const total = ref(0);
const pageNo = ref(1);
const pageSize = ref(10);
const keyword = ref('');
const drawerVisible = ref(false);
const detail = ref<AnnouncementDetail | null>(null);

async function loadPage(): Promise<void> {
  loading.value = true;
  try {
    const page = await fetchAnnouncements({
      pageNo: pageNo.value,
      pageSize: pageSize.value,
      keyword: keyword.value.trim() || undefined,
    });
    records.value = page.records;
    total.value = page.total;
  } finally {
    loading.value = false;
  }
}

function search(): void {
  pageNo.value = 1;
  void loadPage();
}

function changePage(value: number): void {
  pageNo.value = value;
  void loadPage();
}

function changePageSize(value: number): void {
  pageSize.value = value;
  pageNo.value = 1;
  void loadPage();
}

async function openDetail(id: number): Promise<void> {
  detail.value = await fetchAnnouncementDetail(id);
  drawerVisible.value = true;
}

onMounted(() => {
  void loadPage();
});
</script>

<style scoped>
.user-notice {
  gap: 20px;
}

.user-notice__hero {
  padding: 28px;
}

.user-notice__hero-top {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: flex-start;
}

.user-notice__hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.user-notice__toolbar {
  margin-top: 18px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.user-notice__search {
  flex: 1;
  min-width: 280px;
}

.user-notice__list {
  display: grid;
  gap: 14px;
}

.user-notice__item {
  padding: 18px;
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.user-notice__item:hover {
  transform: translateY(-2px);
}

.user-notice__item-top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
}

.user-notice__item-title {
  margin: 0 0 8px;
  font-size: 18px;
}

.user-notice__item-desc {
  margin: 0;
  color: #64748b;
  line-height: 1.7;
}

.user-notice__item-meta {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  color: #64748b;
  font-size: 13px;
}

.user-notice__footer {
  display: flex;
  justify-content: flex-end;
}

.user-notice__drawer {
  display: grid;
  gap: 16px;
}

.user-notice__drawer-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
}

.user-notice__drawer-title {
  margin: 0;
  font-size: 22px;
}

.user-notice__drawer-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  color: #64748b;
}

.user-notice__drawer-content {
  white-space: pre-wrap;
  line-height: 1.8;
  color: #0f172a;
}

@media (max-width: 900px) {
  .user-notice__hero-top,
  .user-notice__drawer-head {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
