<template>
  <div class="page-shell user-list">
    <el-card shadow="never" class="card-surface user-list__hero">
      <div class="user-list__hero-top">
        <div>
          <p class="page-shell__eyebrow">投票记录</p>
          <h1 class="page-title">我提交过的评测</h1>
        </div>

        <div class="user-list__hero-actions">
          <el-button @click="router.push('/user/home')">返回首页</el-button>
          <el-button type="primary" @click="router.push('/user/favorites')">查看收藏</el-button>
        </div>
      </div>
    </el-card>

    <el-card v-if="loading" shadow="never" class="card-surface">
      <el-skeleton animated :rows="6" />
    </el-card>

    <el-card v-else shadow="never" class="card-surface">
      <el-table v-if="records.length" :data="records" stripe row-key="voteId">
        <el-table-column type="expand">
          <template #default="{ row }">
            <div class="user-list__expand">
              <div v-for="item in row.items" :key="item.optionId" class="user-list__expand-item">
                <strong>{{ item.optionName }}</strong>
                <span>{{ item.optionDesc || '无说明' }}</span>
                <el-tag v-if="item.scoreValue != null" effect="plain" type="warning">
                  评分 {{ item.scoreValue }}
                </el-tag>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column prop="pollTitle" label="评测名称" min-width="240" />
        <el-table-column prop="pollTypeLabel" label="题型" width="120" />
        <el-table-column prop="submitTime" label="提交时间" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.submitTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="goResult(row.pollId)">查看结果</el-button>
          </template>
        </el-table-column>
      </el-table>

      <AppEmptyState v-else description="暂无投票记录" />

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
import type { VoteRecord } from '@contracts';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
import { fetchMyVotes } from '@/api/user';
import { formatDateTime } from '@/utils/format';

const router = useRouter();
const loading = ref(true);
const records = ref<VoteRecord[]>([]);
const total = ref(0);
const pageNo = ref(1);
const pageSize = ref(10);

async function loadPage(): Promise<void> {
  loading.value = true;
  try {
    const page = await fetchMyVotes(pageNo.value, pageSize.value);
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

function goResult(pollId: number): void {
  router.push(`/user/result/${pollId}`);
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

.user-list__expand {
  padding: 8px 8px 8px 28px;
  display: grid;
  gap: 12px;
}

.user-list__expand-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.user-list__expand-item strong {
  min-width: 160px;
}

.user-list__expand-item span {
  color: #64748b;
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
