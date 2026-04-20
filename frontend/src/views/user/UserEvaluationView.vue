<template>
  <div class="page-shell user-evaluation">
    <el-card v-if="loading" shadow="never" class="card-surface">
      <el-skeleton animated :rows="8" />
    </el-card>

    <template v-else-if="poll">
      <el-card shadow="never" class="card-surface user-evaluation__hero">
        <div class="user-evaluation__hero-top">
          <div>
            <p class="page-shell__eyebrow">参与投票</p>
            <h1 class="page-title">{{ poll.title }}</h1>
            <p class="page-description">{{ poll.description || '暂无描述' }}</p>
          </div>

          <div class="user-evaluation__hero-actions">
            <el-button @click="router.back()">返回</el-button>
            <el-button type="primary" @click="router.push(`/user/result/${poll.id}`)">查看结果</el-button>
            <el-button @click="favorite">收藏</el-button>
          </div>
        </div>

        <div class="user-evaluation__meta">
          <el-tag effect="plain">{{ poll.pollTypeLabel || getPollTypeLabel(poll.pollType) }}</el-tag>
          <el-tag effect="plain" :type="poll.status === 2 ? 'success' : poll.status === 1 ? 'warning' : 'info'">
            {{ poll.statusLabel || getPollStatusLabel(poll.status) }}
          </el-tag>
          <el-tag v-if="poll.anonymous" effect="plain" type="warning">匿名</el-tag>
          <el-tag effect="plain" type="info">创建者 {{ poll.creatorId }}</el-tag>
        </div>

        <div class="user-evaluation__timeline">
          <span>开始：{{ formatDateTime(poll.startTime) }}</span>
          <span>结束：{{ formatDateTime(poll.endTime) }}</span>
          <span>发布时间：{{ formatDateTime(poll.publishedAt) }}</span>
        </div>
      </el-card>

      <el-alert
        v-if="alreadyVoted"
        title="你已经提交过投票"
        type="success"
        :closable="false"
        show-icon
      >
        <template #default>
          <div class="user-evaluation__alert-body">
            <p>可直接进入结果页查看统计，也可以先回到收藏或记录页继续浏览。</p>
            <div class="user-evaluation__alert-actions">
              <el-button type="primary" size="small" @click="router.push(`/user/result/${poll.id}`)">查看结果</el-button>
              <el-button size="small" @click="router.push('/user/my-votes')">我的投票</el-button>
            </div>
          </div>
        </template>
      </el-alert>

      <el-alert
        v-else-if="!voteOpen"
        title="当前评测未开放投票"
        type="warning"
        :closable="false"
        show-icon
      >
        <template #default>
          <div class="user-evaluation__alert-body">
            <p>该评测当前不能提交投票，你可以先查看详情或等待开放时间。</p>
            <div class="user-evaluation__alert-actions">
              <el-button type="primary" size="small" @click="router.push(`/user/result/${poll.id}`)">查看结果</el-button>
            </div>
          </div>
        </template>
      </el-alert>

      <el-card v-if="voteOptions.length" shadow="never" class="card-surface user-evaluation__form-card">
        <template v-if="!alreadyVoted">
          <div class="user-evaluation__form-head">
            <div>
              <p class="page-shell__eyebrow">投票表单</p>
              <h2 class="user-evaluation__section-title">
                {{ poll.pollType === 1 ? '单选题' : poll.pollType === 2 ? '多选题' : '评分题' }}
              </h2>
            </div>
            <el-tag effect="plain" type="info">可选项 {{ voteOptions.length }}</el-tag>
          </div>

          <div v-if="poll.pollType === 1" class="user-evaluation__choice-list">
            <el-radio-group v-model="singleChoice" class="user-evaluation__radio-group">
              <el-radio
                v-for="option in voteOptions"
                :key="option.id"
                :label="option.id"
                class="user-evaluation__choice-card"
              >
                <div class="user-evaluation__choice-copy">
                  <strong>{{ option.optionName }}</strong>
                  <span>{{ option.optionDesc || '无说明' }}</span>
                </div>
              </el-radio>
            </el-radio-group>
          </div>

          <div v-else-if="poll.pollType === 2" class="user-evaluation__choice-list">
            <el-checkbox-group v-model="multiChoices" class="user-evaluation__checkbox-group">
              <el-checkbox
                v-for="option in voteOptions"
                :key="option.id"
                :label="option.id"
                class="user-evaluation__choice-card"
              >
                <div class="user-evaluation__choice-copy">
                  <strong>{{ option.optionName }}</strong>
                  <span>{{ option.optionDesc || '无说明' }}</span>
                </div>
              </el-checkbox>
            </el-checkbox-group>
          </div>

          <div v-else class="user-evaluation__score-list">
            <div v-for="option in voteOptions" :key="option.id" class="user-evaluation__score-row">
              <div>
                <strong>{{ option.optionName }}</strong>
                <p>{{ option.optionDesc || '无说明' }}</p>
              </div>
              <el-input-number v-model="scoreValues[option.id]" :min="1" :max="5" :step="1" controls-position="right" />
            </div>
          </div>

          <div class="user-evaluation__submit">
            <el-button type="primary" :loading="submitting" :disabled="!canSubmit" @click="submitVote">
              提交投票
            </el-button>
            <el-button @click="router.push('/user/my-votes')">我的投票</el-button>
          </div>
        </template>

        <template v-else>
          <AppEmptyState description="当前投票已完成，可以前往结果页继续查看统计。">
            <template #extra>
              <el-space>
                <el-button type="primary" @click="router.push(`/user/result/${poll.id}`)">查看结果</el-button>
                <el-button @click="router.push('/user/favorites')">我的收藏</el-button>
              </el-space>
            </template>
          </AppEmptyState>
        </template>
      </el-card>

      <AppEmptyState v-else description="当前评测没有可参与的有效选项。" />
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import type { PollDetail, VoteRecord } from '@contracts';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
import { addFavorite, fetchMyVote, fetchPollDetail, submitVote as submitVoteApi } from '@/api/user';
import { ApiError } from '@/api/request';
import { formatDateTime } from '@/utils/format';
import { getPollStatusLabel, getPollTypeLabel, isActivePoll } from '@/utils/domain';

const route = useRoute();
const router = useRouter();
const loading = ref(true);
const submitting = ref(false);
const poll = ref<PollDetail | null>(null);
const myVote = ref<VoteRecord | null>(null);
const singleChoice = ref<number | null>(null);
const multiChoices = ref<number[]>([]);
const scoreValues = reactive<Record<number, number>>({});

const pollId = computed<number | null>(() => {
  const raw = route.params.id;
  const value = Array.isArray(raw) ? raw[0] : raw;
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : null;
});

const voteOptions = computed(() => {
  return poll.value?.options.filter((option) => option.status == null || option.status === 1) ?? [];
});

const voteOpen = computed(() => Boolean(poll.value && isActivePoll(poll.value.status)));
const alreadyVoted = computed(() => Boolean(myVote.value));

const canSubmit = computed(() => {
  if (!poll.value || !voteOpen.value || alreadyVoted.value) {
    return false;
  }

  if (poll.value.pollType === 1) {
    return singleChoice.value != null;
  }

  if (poll.value.pollType === 2) {
    return multiChoices.value.length > 0;
  }

  return voteOptions.value.length > 0 && voteOptions.value.every((option) => {
    const score = scoreValues[option.id];
    return Number.isInteger(score) && score >= 1 && score <= 5;
  });
});

function resetScoreValues(options: PollDetail['options']): void {
  Object.keys(scoreValues).forEach((key) => {
    delete scoreValues[Number(key)];
  });

  options.forEach((option) => {
    scoreValues[option.id] = 3;
  });
}

function fillFormState(detail: PollDetail, vote: VoteRecord | null): void {
  const activeOptions = detail.options.filter((option) => option.status == null || option.status === 1);
  singleChoice.value = null;
  multiChoices.value = [];
  resetScoreValues(activeOptions);

  if (!vote) {
    return;
  }

  if (detail.pollType === 1) {
    singleChoice.value = vote.items[0]?.optionId ?? null;
    return;
  }

  if (detail.pollType === 2) {
    multiChoices.value = vote.items.map((item) => item.optionId).filter((optionId) => activeOptions.some((option) => option.id === optionId));
    return;
  }

  vote.items.forEach((item) => {
    if (item.scoreValue != null && item.optionId in scoreValues) {
      scoreValues[item.optionId] = item.scoreValue;
    }
  });
}

async function loadPage(): Promise<void> {
  if (pollId.value == null) {
    ElMessage.error('无效的评测编号');
    router.back();
    return;
  }

  loading.value = true;
  try {
    const detail = await fetchPollDetail(pollId.value);
    const vote = await fetchMyVote(pollId.value).catch((error: unknown) => {
      if (error instanceof ApiError && error.code === 404) {
        return null;
      }
      throw error;
    });

    poll.value = detail;
    myVote.value = vote;
    fillFormState(detail, vote);
  } finally {
    loading.value = false;
  }
}

async function favorite(): Promise<void> {
  if (!poll.value) {
    return;
  }

  await addFavorite(poll.value.id);
  ElMessage.success('已加入收藏');
}

async function submitVote(): Promise<void> {
  if (!poll.value || pollId.value == null) {
    return;
  }

  const items =
    poll.value.pollType === 1
      ? singleChoice.value == null
        ? []
        : [{ optionId: singleChoice.value }]
      : poll.value.pollType === 2
        ? multiChoices.value.map((optionId) => ({ optionId }))
        : voteOptions.value.map((option) => ({
            optionId: option.id,
            scoreValue: scoreValues[option.id],
          }));

  if (!items.length) {
    ElMessage.warning('请先完成投票内容');
    return;
  }

  submitting.value = true;
  try {
    const record = await submitVoteApi(pollId.value, { items });
    myVote.value = record;
    ElMessage.success('投票成功');
    await router.replace(`/user/result/${pollId.value}`);
  } finally {
    submitting.value = false;
  }
}

watch(
  pollId,
  () => {
    void loadPage();
  },
  { immediate: true },
);
</script>

<style scoped>
.user-evaluation {
  gap: 20px;
}

.user-evaluation__hero {
  padding: 28px;
}

.user-evaluation__hero-top {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: flex-start;
}

.user-evaluation__hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
}

.user-evaluation__meta {
  margin-top: 18px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.user-evaluation__timeline {
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  color: #64748b;
  font-size: 13px;
}

.user-evaluation__alert-body {
  display: grid;
  gap: 12px;
}

.user-evaluation__alert-body p {
  margin: 0;
}

.user-evaluation__alert-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.user-evaluation__form-card {
  padding: 24px;
}

.user-evaluation__form-head {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  margin-bottom: 18px;
}

.user-evaluation__section-title {
  margin: 0;
  font-size: 20px;
}

.user-evaluation__choice-list,
.user-evaluation__score-list {
  display: grid;
  gap: 12px;
}

.user-evaluation__radio-group,
.user-evaluation__checkbox-group {
  display: grid;
  gap: 12px;
}

.user-evaluation__choice-card {
  width: 100%;
  min-height: 72px;
  padding: 16px 18px;
  border: 1px solid rgba(15, 23, 42, 0.12);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.85);
  display: flex;
  align-items: center;
}

.user-evaluation__choice-copy {
  display: grid;
  gap: 4px;
}

.user-evaluation__choice-copy strong {
  font-size: 15px;
}

.user-evaluation__choice-copy span,
.user-evaluation__score-row p {
  margin: 0;
  color: #64748b;
  font-size: 13px;
  line-height: 1.6;
}

.user-evaluation__score-row {
  padding: 16px 18px;
  border: 1px solid rgba(15, 23, 42, 0.12);
  border-radius: 18px;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  background: rgba(255, 255, 255, 0.85);
}

.user-evaluation__submit {
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 900px) {
  .user-evaluation__hero-top,
  .user-evaluation__form-head,
  .user-evaluation__score-row {
    flex-direction: column;
    align-items: stretch;
  }

  .user-evaluation__hero-actions {
    justify-content: flex-start;
  }
}
</style>
