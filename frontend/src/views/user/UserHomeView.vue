<template>
  <div class="page-shell user-home">
    <el-card shadow="never" class="user-home__hero card-surface">
      <div class="user-home__hero-copy">
        <p class="page-shell__eyebrow">用户工作台</p>
        <h1 class="page-title">浏览评测，投票，收藏，查看结果</h1>
        <div class="user-home__actions">
          <el-button type="primary" :disabled="!primaryPoll" @click="goEvaluation(primaryPoll?.id)">
            继续投票
          </el-button>
          <el-button @click="router.push('/user/favorites')">查看收藏</el-button>
        </div>
      </div>

      <div class="user-home__stats">
        <div v-for="metric in metrics" :key="metric.label" class="user-home__stat">
          <span>{{ metric.label }}</span>
          <strong>{{ metric.value }}</strong>
        </div>
      </div>
    </el-card>

    <template v-if="loading">
      <el-skeleton animated :rows="8" />
    </template>

    <template v-else>
      <section class="user-home__section">
        <div class="user-home__section-head">
          <div>
            <p class="page-shell__eyebrow">最新评测</p>
            <h2 class="user-home__section-title">刚发布的内容</h2>
          </div>
          <el-button text type="primary" @click="router.push('/user/home')">刷新</el-button>
        </div>

        <div v-if="home?.latestPolls?.length" class="user-home__grid">
          <el-card v-for="poll in home.latestPolls" :key="poll.id" shadow="never" class="user-home__poll card-surface">
            <div class="user-home__poll-top">
              <div>
                <h3 class="user-home__poll-title">{{ poll.title }}</h3>
                <p class="user-home__poll-desc">{{ poll.description || '暂无描述' }}</p>
              </div>
              <el-tag effect="plain" :type="poll.status === 2 ? 'success' : poll.status === 1 ? 'warning' : 'info'">
                {{ poll.statusLabel }}
              </el-tag>
            </div>

            <div class="user-home__poll-tags">
              <el-tag effect="plain">{{ poll.pollTypeLabel }}</el-tag>
              <el-tag v-if="poll.anonymous" effect="plain" type="warning">匿名</el-tag>
              <el-tag effect="plain" type="info">票数 {{ poll.voteCount || 0 }}</el-tag>
            </div>

            <div class="user-home__poll-meta">
              <span>开始：{{ formatDateTime(poll.startTime) }}</span>
              <span>结束：{{ formatDateTime(poll.endTime) }}</span>
            </div>

            <div class="user-home__poll-actions">
              <el-button type="primary" size="small" @click="goEvaluation(poll.id)">
                {{ poll.status === 2 ? '去投票' : '查看详情' }}
              </el-button>
              <el-button size="small" @click="goResult(poll.id)">查看结果</el-button>
              <el-button size="small" @click="favorite(poll.id)">收藏</el-button>
            </div>
          </el-card>
        </div>
        <AppEmptyState v-else description="暂无最新评测" />
      </section>

      <section class="user-home__section">
        <div class="user-home__section-head">
          <div>
            <p class="page-shell__eyebrow">热门评测</p>
            <h2 class="user-home__section-title">当前参与度最高</h2>
          </div>
          <el-button text type="primary" @click="router.push('/user/my-votes')">我的投票</el-button>
        </div>

        <div v-if="home?.hotPolls?.length" class="user-home__grid">
          <el-card v-for="poll in home.hotPolls" :key="poll.id" shadow="never" class="user-home__poll card-surface">
            <div class="user-home__poll-top">
              <div>
                <h3 class="user-home__poll-title">{{ poll.title }}</h3>
                <p class="user-home__poll-desc">{{ poll.description || '暂无描述' }}</p>
              </div>
              <el-tag effect="plain" type="success">{{ poll.voteCount || 0 }} 票</el-tag>
            </div>

            <div class="user-home__poll-tags">
              <el-tag effect="plain">{{ poll.pollTypeLabel }}</el-tag>
              <el-tag v-if="poll.anonymous" effect="plain" type="warning">匿名</el-tag>
            </div>

            <div class="user-home__poll-actions">
              <el-button type="primary" size="small" @click="goEvaluation(poll.id)">进入</el-button>
              <el-button size="small" @click="goResult(poll.id)">结果</el-button>
            </div>
          </el-card>
        </div>
        <AppEmptyState v-else description="暂无热门评测" />
      </section>

      <section class="user-home__section">
        <div class="user-home__section-head">
          <div>
            <p class="page-shell__eyebrow">临近结束</p>
            <h2 class="user-home__section-title">优先处理即将截止的评测</h2>
          </div>
          <el-button text type="primary" @click="router.push('/user/result/' + (primaryPoll?.id ?? ''))" :disabled="!primaryPoll">
            查看结果
          </el-button>
        </div>

        <div v-if="home?.endingSoonPolls?.length" class="user-home__grid">
          <el-card v-for="poll in home.endingSoonPolls" :key="poll.id" shadow="never" class="user-home__poll card-surface">
            <div class="user-home__poll-top">
              <div>
                <h3 class="user-home__poll-title">{{ poll.title }}</h3>
                <p class="user-home__poll-desc">{{ poll.description || '暂无描述' }}</p>
              </div>
              <el-tag effect="plain" type="warning">快结束了</el-tag>
            </div>

            <div class="user-home__poll-meta">
              <span>开始：{{ formatDateTime(poll.startTime) }}</span>
              <span>结束：{{ formatDateTime(poll.endTime) }}</span>
            </div>

            <div class="user-home__poll-actions">
              <el-button type="primary" size="small" @click="goEvaluation(poll.id)">立即进入</el-button>
              <el-button size="small" @click="goResult(poll.id)">查看结果</el-button>
            </div>
          </el-card>
        </div>
        <AppEmptyState v-else description="暂无临近结束的评测" />
      </section>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import type { PollListItem, UserHome } from '@contracts';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
import { addFavorite, fetchUserHome } from '@/api/user';
import { formatDateTime } from '@/utils/format';
import { isActivePoll } from '@/utils/domain';

const router = useRouter();
const home = ref<UserHome | null>(null);
const loading = ref(true);

const metrics = computed(() => [
  { label: '总评测', value: home.value?.totalPolls ?? 0 },
  { label: '进行中', value: home.value?.activePolls ?? 0 },
  { label: '已结束', value: home.value?.endedPolls ?? 0 },
  { label: '总投票', value: home.value?.totalVotes ?? 0 },
]);

const primaryPoll = computed<PollListItem | null>(() => {
  const candidates = [
    ...(home.value?.latestPolls ?? []),
    ...(home.value?.hotPolls ?? []),
    ...(home.value?.endingSoonPolls ?? []),
  ];
  return candidates.find((poll) => isActivePoll(poll.status)) ?? candidates[0] ?? null;
});

async function loadHome(): Promise<void> {
  loading.value = true;
  try {
    home.value = await fetchUserHome();
  } finally {
    loading.value = false;
  }
}

function goEvaluation(pollId?: number): void {
  if (!pollId) {
    return;
  }
  router.push(`/user/evaluation/${pollId}`);
}

function goResult(pollId: number): void {
  router.push(`/user/result/${pollId}`);
}

async function favorite(pollId: number): Promise<void> {
  await addFavorite(pollId);
  ElMessage.success('已加入收藏');
}

onMounted(() => {
  void loadHome();
});
</script>

<style scoped>
.user-home {
  gap: 24px;
}

.user-home__hero {
  position: relative;
  overflow: hidden;
  padding: 28px;
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(280px, 0.9fr);
  gap: 24px;
  align-items: center;
  background: linear-gradient(135deg, rgba(255, 247, 237, 0.98), rgba(255, 251, 235, 0.94) 42%, rgba(236, 253, 245, 0.92));
  border-color: rgba(217, 119, 6, 0.16);
  box-shadow: 0 24px 56px rgba(180, 83, 9, 0.12);
}

.user-home__hero::before,
.user-home__hero::after {
  content: '';
  position: absolute;
  border-radius: 999px;
  pointer-events: none;
}

.user-home__hero::before {
  top: -36px;
  right: -42px;
  width: 180px;
  height: 180px;
  background: radial-gradient(circle, rgba(249, 115, 22, 0.16), transparent 70%);
}

.user-home__hero::after {
  left: 36%;
  bottom: -90px;
  width: 220px;
  height: 220px;
  background: radial-gradient(circle, rgba(13, 148, 136, 0.12), transparent 70%);
}

.user-home__hero-copy {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 12px;
}

.user-home .page-title {
  color: #7c2d12;
  font-size: clamp(30px, 4vw, 42px);
  font-family: 'STZhongsong', 'PingFang SC', 'Microsoft YaHei', serif;
}

.user-home__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
}

.user-home__stats {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.user-home__stat {
  padding: 18px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.62);
  border: 1px solid rgba(217, 119, 6, 0.12);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.64);
  display: grid;
  gap: 8px;
}

.user-home__stat span {
  color: #9a3412;
  font-size: 13px;
}

.user-home__stat strong {
  color: #134e4a;
  font-size: 28px;
  line-height: 1;
}

.user-home__section {
  display: grid;
  gap: 16px;
}

.user-home__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 4px 12px;
  border-bottom: 1px solid rgba(217, 119, 6, 0.16);
}

.user-home__section-title {
  margin: 0;
  font-size: 20px;
  color: #7c2d12;
}

.user-home__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.user-home__poll {
  position: relative;
  overflow: hidden;
  padding: 18px;
  display: grid;
  align-content: start;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(255, 251, 235, 0.8));
  border-color: rgba(217, 119, 6, 0.12);
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease;
}

.user-home__poll::before {
  content: '';
  position: absolute;
  inset: 0 auto auto 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, rgba(249, 115, 22, 0.9), rgba(13, 148, 136, 0.72));
}

.user-home__poll:hover {
  transform: translateY(-2px);
  box-shadow: 0 24px 48px rgba(180, 83, 9, 0.14);
}

.user-home__poll-top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.user-home__poll-title {
  margin: 0 0 8px;
  font-size: 18px;
  color: #7c2d12;
}

.user-home__poll-desc {
  margin: 0;
  color: #78716c;
  line-height: 1.6;
}

.user-home__poll-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.user-home__poll-meta {
  margin-top: 14px;
  display: grid;
  gap: 4px;
  color: #78716c;
  font-size: 13px;
}

.user-home__poll-actions {
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 1200px) {
  .user-home__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .user-home__hero {
    grid-template-columns: 1fr;
  }

  .user-home__grid {
    grid-template-columns: 1fr;
  }
}
</style>
