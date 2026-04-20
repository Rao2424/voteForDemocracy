<template>
  <div class="admin-page">
    <el-card shadow="never" class="card-surface">
      <div class="admin-section-head">
        <div>
          <p class="admin-section-head__eyebrow">公告管理</p>
          <h1>{{ pageTitle }}</h1>
        </div>

        <el-space wrap>
          <el-button @click="goBack">返回列表</el-button>
        </el-space>
      </div>

    </el-card>

    <el-form ref="formRef" :model="form" :rules="rules" label-position="top" class="admin-form">
      <el-card shadow="never" class="card-surface">
        <template #header>
          <span>公告内容</span>
        </template>

        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入公告标题" maxlength="200" show-word-limit />
        </el-form-item>

        <el-form-item label="正文" prop="content">
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="10"
            placeholder="请输入公告正文内容"
            maxlength="5000"
            show-word-limit
          />
        </el-form-item>
      </el-card>

      <el-card shadow="never" class="card-surface">
        <div class="admin-actions">
          <el-space wrap>
            <el-button type="primary" :loading="submitting === 'save'" @click="handleSubmit('save')">
              {{ isCreate ? '保存草稿' : '保存修改' }}
            </el-button>
            <el-button type="success" :loading="submitting === 'publish'" @click="handleSubmit('publish')">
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
import type { AnnouncementDetail, AnnouncementSaveRequest, AnnouncementStatusCode } from '@contracts';
import {
  createAdminAnnouncement,
  fetchAdminAnnouncementDetail,
  publishAdminAnnouncement,
  updateAdminAnnouncement,
} from '@/api/admin';

interface NoticeFormState {
  title: string;
  content: string;
}

const route = useRoute();
const router = useRouter();
const formRef = ref<FormInstance>();
const submitting = ref<false | 'save' | 'publish'>(false);
const loadedNotice = ref<AnnouncementDetail | null>(null);
const isCreate = computed(() => route.path.includes('/create'));

const form = reactive<NoticeFormState>({ title: '', content: '' });

const rules: FormRules<NoticeFormState> = {
  title: [{ required: true, message: '请输入公告标题', trigger: 'blur' }],
  content: [{ required: true, message: '请输入公告正文', trigger: 'blur' }],
};

const pageTitle = computed(() => (isCreate.value ? '发布公告' : '编辑公告'));

function resetForm(): void {
  if (isCreate.value || !loadedNotice.value) {
    form.title = '';
    form.content = '';
    formRef.value?.clearValidate();
    return;
  }

  form.title = loadedNotice.value.title;
  form.content = loadedNotice.value.content;
  formRef.value?.clearValidate();
}

function goBack(): void {
  router.push('/admin/notice/list');
}

function buildPayload(status: AnnouncementStatusCode): AnnouncementSaveRequest {
  return {
    title: form.title.trim(),
    content: form.content.trim(),
    status,
  };
}

async function handleSubmit(mode: 'save' | 'publish'): Promise<void> {
  const valid = await formRef.value?.validate().catch(() => false);
  if (!valid) {
    return;
  }

  submitting.value = mode;
  try {
    const targetStatus: AnnouncementStatusCode = 0;

    if (isCreate.value) {
      const created = await createAdminAnnouncement(buildPayload(targetStatus));
      loadedNotice.value = created;

      if (mode === 'publish') {
        await publishAdminAnnouncement(created.id);
        ElMessage.success('公告已发布');
      } else {
        ElMessage.success('公告已保存为草稿');
      }

      await router.replace('/admin/notice/list');
      return;
    }

    const id = loadedNotice.value?.id ?? Number(route.params.id);
    const updated = await updateAdminAnnouncement(id, buildPayload(targetStatus));
    loadedNotice.value = updated;

    if (mode === 'publish') {
      await publishAdminAnnouncement(id);
      ElMessage.success('公告已更新并发布');
    } else {
      ElMessage.success('公告已保存');
    }

    await router.replace('/admin/notice/list');
  } finally {
    submitting.value = false;
  }
}

async function loadDetail(): Promise<void> {
  if (isCreate.value) {
    loadedNotice.value = null;
    return;
  }

  const id = Number(route.params.id);
  if (!Number.isFinite(id)) {
    return;
  }

  const detail = await fetchAdminAnnouncementDetail(id);
  loadedNotice.value = detail;
  form.title = detail.title;
  form.content = detail.content;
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

.admin-form {
  display: grid;
  gap: 20px;
}

.admin-actions {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 900px) {
  .admin-section-head {
    flex-direction: column;
  }

  .admin-actions {
    justify-content: stretch;
  }
}
</style>
