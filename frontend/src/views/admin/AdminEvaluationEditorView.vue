<template>
  <div class="admin-page">
    <el-card shadow="never" class="card-surface">
      <div class="admin-section-head">
        <div>
          <p class="admin-section-head__eyebrow">测评管理</p>
          <h1>{{ pageTitle }}</h1>
        </div>

        <el-space wrap>
          <el-button @click="goBack">返回列表</el-button>
          <el-button v-if="!isCreate" plain @click="goDetail">查看详情</el-button>
        </el-space>
      </div>

    </el-card>

    <el-form ref="formRef" :model="form" :rules="rules" label-position="top" class="admin-form">
      <el-card shadow="never" class="card-surface">
        <template #header>
          <span>基础信息</span>
        </template>

        <div class="admin-form__grid">
          <el-form-item label="标题" prop="title">
            <el-input v-model="form.title" placeholder="请输入测评标题" maxlength="120" show-word-limit />
          </el-form-item>

          <el-form-item label="测评类型" prop="pollType">
            <el-select v-model="form.pollType" style="width: 100%">
              <el-option v-for="item in pollTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>

          <el-form-item label="匿名投票" prop="anonymous">
            <el-switch v-model="form.anonymous" />
          </el-form-item>

          <el-form-item label="排序权重" prop="sortOrder">
            <el-input-number v-model="form.sortOrder" :min="0" :max="9999" controls-position="right" style="width: 100%" />
          </el-form-item>

          <el-form-item label="开始时间" prop="startTime">
            <el-date-picker
              v-model="form.startTime"
              type="datetime"
              format="YYYY-MM-DD HH:mm:ss"
              value-format="YYYY-MM-DD HH:mm:ss"
              placeholder="请选择开始时间"
              style="width: 100%"
            />
          </el-form-item>

          <el-form-item label="结束时间" prop="endTime">
            <el-date-picker
              v-model="form.endTime"
              type="datetime"
              format="YYYY-MM-DD HH:mm:ss"
              value-format="YYYY-MM-DD HH:mm:ss"
              placeholder="请选择结束时间"
              style="width: 100%"
            />
          </el-form-item>
        </div>

        <el-form-item label="描述" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="4" placeholder="请输入测评说明" maxlength="500" show-word-limit />
        </el-form-item>
      </el-card>

      <el-card shadow="never" class="card-surface">
        <template #header>
          <div class="admin-option-head">
            <span>选项设置</span>
            <el-button plain @click="addOption">新增选项</el-button>
          </div>
        </template>

        <div class="admin-option-list">
          <el-card v-for="(option, index) in form.options" :key="option.key" shadow="never" class="admin-option">
            <template #header>
              <div class="admin-option__title">
                <strong>选项 {{ index + 1 }}</strong>
                <el-button v-if="form.options.length > 1" text type="danger" @click="removeOption(index)">删除</el-button>
              </div>
            </template>

            <div class="admin-form__grid admin-form__grid--option">
              <el-form-item
                label="选项名称"
                :prop="`options.${index}.optionName`"
                :rules="[{ required: true, message: '请输入选项名称', trigger: 'blur' }]"
              >
                <el-input v-model="option.optionName" placeholder="请输入选项名称" maxlength="120" show-word-limit />
              </el-form-item>

              <el-form-item label="排序" :prop="`options.${index}.sortOrder`">
                <el-input-number v-model="option.sortOrder" :min="1" :max="9999" controls-position="right" style="width: 100%" />
              </el-form-item>

              <el-form-item label="状态" :prop="`options.${index}.status`">
                <el-select v-model="option.status" style="width: 100%">
                  <el-option v-for="item in switchStatusOptions" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
            </div>

            <el-form-item label="选项说明" :prop="`options.${index}.optionDesc`">
              <el-input v-model="option.optionDesc" type="textarea" :rows="3" placeholder="请输入选项说明" maxlength="300" show-word-limit />
            </el-form-item>
          </el-card>
        </div>
      </el-card>

      <el-card shadow="never" class="card-surface">
        <div class="admin-actions">
          <el-space wrap>
            <el-button :loading="submitting === 'save'" type="primary" @click="handleSubmit('save')">
              {{ isCreate ? '保存草稿' : '保存修改' }}
            </el-button>
            <el-button :loading="submitting === 'publish'" type="success" @click="handleSubmit('publish')">
              {{ isCreate ? '保存并发布' : '更新并发布' }}
            </el-button>
            <el-button @click="resetForm">重置</el-button>
          </el-space>
        </div>
      </el-card>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import type { FormInstance, FormRules } from 'element-plus';
import type { PollDetail, PollSaveRequest, PollTypeCode, SwitchStatusCode } from '@contracts';
import {
  createAdminPoll,
  fetchAdminPollDetail,
  publishAdminPoll,
  updateAdminPoll,
} from '@/api/admin';
import { createPollOption } from '@/utils/poll';

interface PollOptionForm {
  key: string;
  optionName: string;
  optionDesc: string;
  sortOrder: number;
  status: SwitchStatusCode;
}

interface PollFormState {
  title: string;
  description: string;
  pollType: PollTypeCode;
  anonymous: boolean;
  startTime: string | null;
  endTime: string | null;
  sortOrder: number | null;
  options: PollOptionForm[];
}

const route = useRoute();
const router = useRouter();
const formRef = ref<FormInstance>();
const submitting = ref<false | 'save' | 'publish'>(false);
const loadedPoll = ref<PollDetail | null>(null);
const isCreate = computed(() => route.path.includes('/create'));

const pollTypeOptions = [
  { label: '单选', value: 1 },
  { label: '多选', value: 2 },
  { label: '评分', value: 3 },
];

const switchStatusOptions = [
  { label: '启用', value: 1 },
  { label: '禁用', value: 0 },
];

const rules: FormRules = {
  title: [{ required: true, message: '请输入测评标题', trigger: 'blur' }],
  pollType: [{ required: true, message: '请选择测评类型', trigger: 'change' }],
};

function createOption(order: number): PollOptionForm {
  const template = createPollOption(order);
  return {
    key: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    optionName: template.optionName,
    optionDesc: template.optionDesc ?? '',
    sortOrder: template.sortOrder ?? order,
    status: template.status ?? 1,
  };
}

function createEmptyForm(): PollFormState {
  return {
    title: '',
    description: '',
    pollType: 1,
    anonymous: true,
    startTime: null,
    endTime: null,
    sortOrder: 0,
    options: [createOption(1), createOption(2)],
  };
}

const form = reactive<PollFormState>(createEmptyForm());

const pageTitle = computed(() => (isCreate.value ? '新建测评' : '编辑测评'));

function applyDetail(detail: PollDetail): void {
  loadedPoll.value = detail;
  form.title = detail.title;
  form.description = detail.description ?? '';
  form.pollType = detail.pollType;
  form.anonymous = detail.anonymous;
  form.startTime = detail.startTime;
  form.endTime = detail.endTime;
  form.sortOrder = detail.sortOrder ?? 0;
  form.options = (detail.options?.length ? detail.options : []).map((item, index) => ({
    key: `${item.id}-${index}`,
    optionName: item.optionName,
    optionDesc: item.optionDesc ?? '',
    sortOrder: item.sortOrder ?? index + 1,
    status: (item.status ?? 1) as SwitchStatusCode,
  }));

  if (form.options.length === 0) {
    form.options = [createOption(1), createOption(2)];
  }
}

function resetForm(): void {
  const snapshot = isCreate.value || !loadedPoll.value ? createEmptyForm() : null;

  if (snapshot) {
    Object.assign(form, snapshot);
    return;
  }

  applyDetail(loadedPoll.value as PollDetail);
}

function goBack(): void {
  router.push('/admin/evaluation/list');
}

function goDetail(): void {
  if (loadedPoll.value?.id) {
    router.push(`/admin/evaluation/detail/${loadedPoll.value.id}`);
  }
}

function buildPayload(): PollSaveRequest | null {
  const options = form.options
    .map((item, index) => ({
      optionName: item.optionName.trim(),
      optionDesc: item.optionDesc.trim() || null,
      sortOrder: item.sortOrder ?? index + 1,
      status: item.status,
    }))
    .filter((item) => item.optionName.length > 0);

  if (options.length < 2) {
    ElMessage.warning('请至少保留两个有效选项');
    return null;
  }

  return {
    title: form.title.trim(),
    description: form.description.trim() || null,
    pollType: form.pollType,
    anonymous: form.anonymous,
    startTime: form.startTime,
    endTime: form.endTime,
    sortOrder: form.sortOrder ?? 0,
    options,
  };
}

function getSaveAction() {
  if (isCreate.value) {
    return createAdminPoll;
  }

  return (payload: PollSaveRequest) => updateAdminPoll(loadedPoll.value?.id ?? Number(route.params.id), payload);
}

function getPublishAction() {
  if (isCreate.value) {
    return async (payload: PollSaveRequest) => {
      const created = await createAdminPoll(payload);
      return publishAdminPoll(created.id, payload);
    };
  }

  return (payload: PollSaveRequest) => publishAdminPoll(loadedPoll.value?.id ?? Number(route.params.id), payload);
}

async function handleSubmit(mode: 'save' | 'publish'): Promise<void> {
  const valid = await formRef.value?.validate().catch(() => false);
  if (!valid) {
    return;
  }

  const payload = buildPayload();
  if (!payload) {
    return;
  }

  submitting.value = mode;
  try {
    const action = mode === 'publish' ? getPublishAction() : getSaveAction();
    const result = await action(payload);
    loadedPoll.value = result;
    ElMessage.success(mode === 'publish' ? '测评已发布' : '测评已保存');
    await router.replace(`/admin/evaluation/detail/${result.id}`);
  } finally {
    submitting.value = false;
  }
}

function addOption(): void {
  form.options.push(createOption(form.options.length + 1));
}

function removeOption(index: number): void {
  if (form.options.length <= 1) {
    return;
  }

  form.options.splice(index, 1);
}

async function loadDetail(): Promise<void> {
  if (isCreate.value) {
    loadedPoll.value = null;
    return;
  }

  const id = Number(route.params.id);
  if (!Number.isFinite(id)) {
    return;
  }

  const detail = await fetchAdminPollDetail(id);
  applyDetail(detail);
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

.admin-form {
  display: grid;
  gap: 20px;
}

.admin-form__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px 18px;
}

.admin-form__grid--option {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.admin-option-head,
.admin-option__title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.admin-option-list {
  display: grid;
  gap: 16px;
}

.admin-option {
  border: 1px solid rgba(15, 23, 42, 0.08);
}

.admin-actions {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 900px) {
  .admin-section-head,
  .admin-option-head,
  .admin-option__title {
    flex-direction: column;
    align-items: flex-start;
  }

  .admin-form__grid,
  .admin-form__grid--option {
    grid-template-columns: 1fr;
  }

  .admin-actions {
    justify-content: stretch;
  }
}
</style>
