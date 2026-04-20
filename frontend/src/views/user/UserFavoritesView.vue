<template>
  <div class="page-shell user-list">
    <el-card shadow="never" class="card-surface user-list__hero">
      <div class="user-list__hero-top">
        <div>
          <p class="page-shell__eyebrow">我的收藏</p>
          <h1 class="page-title">收藏起来，后面再看</h1>
        </div>

        <div class="user-list__hero-actions">
          <el-button @click="router.push('/user/home')">返回首页</el-button>
          <el-button type="primary" @click="router.push('/user/my-votes')">我的投票</el-button>
        </div>
      </div>
    </el-card>

    <el-card v-if="loading" shadow="never" class="card-surface">
      <el-skeleton animated :rows="6" />
    </el-card>

    <el-card v-else shadow="never" class="card-surface">
      <el-table v-if="records.length" :data="records" stripe row-key="favoriteId">
        <el-table-column prop="title" label="评测名称" min-width="240" />
        <el-table-column prop="pollTypeLabel" label="题型" width="120" />
        <el-table-column prop="statusLabel" label="状态" width="120">
          <template #default="{ row }">
            <el-tag effect="plain" :type="row.status === 2 ? 'success' : row.status === 1 ? 'warning' : 'info'">
              {{ row.statusLabel }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="favoriteAt" label="收藏时间" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.favoriteAt) }}
          </template>
        </el-table-column>
        <el-table-column prop="voteCount" label="票数" width="100">
          <template #default="{ row }">
            {{ formatNumber(row.voteCount) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="240" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="goEvaluation(row.pollId)">去投票</el-button>
            <el-button link @click="goResult(row.pollId)">查看结果</el-button>
            <el-button link type="danger" @click="removeFavorite(row.pollId)">取消收藏</el-button>
          </template>
        </el-table-column>
      </el-table>

      <AppEmptyState v-else description="暂无收藏内容" />

      <div class="user-list__footer">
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
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import type { FavoriteListItem } from '@contracts';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
import { fetchFavorites, removeFavorite as removeFavoriteApi } from '@/api/user';
import { formatDateTime, formatNumber } from '@/utils/format';

const router = useRouter();
const loading = ref(true);
const records = ref<FavoriteListItem[]>([]);
const total = ref(0);
const pageNo = ref(1);
const pageSize = ref(10);

async function loadPage(): Promise<void> {
  loading.value = true;
  try {
    const page = await fetchFavorites({ pageNo: pageNo.value, pageSize: pageSize.value });
    records.value = page.records;
    total.value = page.total;
  } finally {
    loading.value = false;
  }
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

function goEvaluation(pollId: number): void {
  router.push(`/user/evaluation/${pollId}`);
}

function goResult(pollId: number): void {
  router.push(`/user/result/${pollId}`);
}

async function removeFavorite(pollId: number): Promise<void> {
  const confirmed = await ElMessageBox.confirm('确认取消收藏该评测吗？', '取消收藏', { type: 'warning' }).catch(
    () => false,
  );
  if (!confirmed) {
    return;
  }

  await removeFavoriteApi(pollId);
  ElMessage.success('已取消收藏');
  await loadPage();
}

onMounted(() => {
  void loadPage();
});
</script>

<style scoped>
.user-list {
  gap: 20px;
}

.user-list__hero {
  padding: 28px;
}

.user-list__hero-top {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: flex-start;
}

.user-list__hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.user-list__footer {
  margin-top: 18px;
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 900px) {
  .user-list__hero-top {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
