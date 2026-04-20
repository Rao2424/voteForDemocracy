<template>
  <div class="admin-page">
    <el-card shadow="never" class="card-surface">
      <div class="admin-section-head">
        <div>
          <p class="admin-section-head__eyebrow">用户管理</p>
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
          <span>基础信息</span>
        </template>

        <div class="admin-form__grid">
          <el-form-item v-if="isCreate" label="用户名" prop="username">
            <el-input v-model="form.username" placeholder="请输入登录用户名" maxlength="64" />
          </el-form-item>

          <el-form-item :label="isCreate ? '初始密码' : '重置密码'" prop="password">
            <el-input
              v-model="form.password"
              type="password"
              show-password
              :placeholder="isCreate ? '请输入 6-64 位密码' : '留空则不修改密码'"
              maxlength="64"
            />
          </el-form-item>

          <el-form-item label="真实姓名" prop="realName">
            <el-input v-model="form.realName" placeholder="请输入真实姓名" maxlength="64" />
          </el-form-item>

          <el-form-item label="手机号" prop="phone">
            <el-input v-model="form.phone" placeholder="请输入手机号" maxlength="20" />
          </el-form-item>

          <el-form-item label="邮箱" prop="email">
            <el-input v-model="form.email" placeholder="请输入邮箱" maxlength="128" />
          </el-form-item>

          <el-form-item label="头像地址" prop="avatarUrl">
            <el-input v-model="form.avatarUrl" placeholder="请输入头像 URL" maxlength="255" />
          </el-form-item>

          <el-form-item label="账号状态" prop="status">
            <el-radio-group v-model="form.status">
              <el-radio-button :value="1">启用</el-radio-button>
              <el-radio-button :value="0">停用</el-radio-button>
            </el-radio-group>
          </el-form-item>

          <el-form-item label="角色分配" prop="roleIds">
            <el-checkbox-group v-model="form.roleIds">
              <el-checkbox v-for="item in roleOptions" :key="item.id" :value="item.id">
                {{ item.label }}
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>
        </div>
      </el-card>

      <el-card shadow="never" class="card-surface">
        <div class="admin-actions">
          <el-space wrap>
            <el-button type="primary" :loading="submitting" @click="handleSubmit">
              {{ isCreate ? '创建用户' : '保存修改' }}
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
import type { AdminUser, AdminUserCreateRequest, AdminUserUpdateRequest, SwitchStatusCode } from '@contracts';
import { createAdminUser, fetchAdminUserDetail, updateAdminUser } from '@/api/admin';

interface UserFormState {
  username: string;
  password: string;
  realName: string;
  phone: string;
  email: string;
  avatarUrl: string;
  status: SwitchStatusCode;
  roleIds: number[];
}

const roleOptions = [
  { id: 1, label: '管理员' },
  { id: 2, label: '普通用户' },
];

const route = useRoute();
const router = useRouter();
const formRef = ref<FormInstance>();
const submitting = ref(false);
const loadedUser = ref<AdminUser | null>(null);
const isCreate = computed(() => route.path.includes('/create'));

const form = reactive<UserFormState>(createEmptyForm());

const rules: FormRules<UserFormState> = {
  username: [
    {
      validator: (_rule, value: string, callback) => {
        if (!isCreate.value) {
          callback();
          return;
        }

        if (!value.trim()) {
          callback(new Error('请输入用户名'));
          return;
        }

        callback();
      },
      trigger: 'blur',
    },
  ],
  password: [
    {
      validator: (_rule, value: string, callback) => {
        const trimmed = value.trim();
        if (isCreate.value && !trimmed) {
          callback(new Error('请输入初始密码'));
          return;
        }

        if (trimmed && (trimmed.length < 6 || trimmed.length > 64)) {
          callback(new Error('密码长度需为 6-64 位'));
          return;
        }

        callback();
      },
      trigger: 'blur',
    },
  ],
  email: [{ type: 'email', message: '请输入正确的邮箱格式', trigger: ['blur', 'change'] }],
};

const pageTitle = computed(() => (isCreate.value ? '新建后台用户' : '编辑后台用户'));

function createEmptyForm(): UserFormState {
  return {
    username: '',
    password: '',
    realName: '',
    phone: '',
    email: '',
    avatarUrl: '',
    status: 1,
    roleIds: [2],
  };
}

function applyDetail(detail: AdminUser): void {
  loadedUser.value = detail;
  form.username = detail.username;
  form.password = '';
  form.realName = detail.realName ?? '';
  form.phone = detail.phone ?? '';
  form.email = detail.email ?? '';
  form.avatarUrl = detail.avatarUrl ?? '';
  form.status = (detail.status ?? 1) as SwitchStatusCode;
  form.roleIds = [...detail.roleIds];
}

function resetForm(): void {
  if (isCreate.value || !loadedUser.value) {
    Object.assign(form, createEmptyForm());
    return;
  }

  applyDetail(loadedUser.value);
}

function goBack(): void {
  router.push('/admin/user/list');
}

function buildCreatePayload(): AdminUserCreateRequest {
  return {
    username: form.username.trim(),
    password: form.password.trim(),
    realName: form.realName.trim() || null,
    phone: form.phone.trim() || null,
    email: form.email.trim() || null,
    avatarUrl: form.avatarUrl.trim() || null,
    status: form.status,
    roleIds: [...form.roleIds],
  };
}

function buildUpdatePayload(): AdminUserUpdateRequest {
  return {
    realName: form.realName.trim() || null,
    phone: form.phone.trim() || null,
    email: form.email.trim() || null,
    avatarUrl: form.avatarUrl.trim() || null,
    status: form.status,
    password: form.password.trim() || null,
    roleIds: [...form.roleIds],
  };
}

async function handleSubmit(): Promise<void> {
  const valid = await formRef.value?.validate().catch(() => false);
  if (!valid) {
    return;
  }

  submitting.value = true;
  try {
    if (isCreate.value) {
      await createAdminUser(buildCreatePayload());
      ElMessage.success('用户已创建');
    } else {
      const id = Number(route.params.id);
      await updateAdminUser(id, buildUpdatePayload());
      ElMessage.success('用户已更新');
    }

    await router.push('/admin/user/list');
  } finally {
    submitting.value = false;
  }
}

async function loadDetail(): Promise<void> {
  if (isCreate.value) {
    loadedUser.value = null;
    Object.assign(form, createEmptyForm());
    return;
  }

  const id = Number(route.params.id);
  if (!Number.isFinite(id)) {
    return;
  }

  const detail = await fetchAdminUserDetail(id);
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

.admin-actions {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 900px) {
  .admin-section-head,
  .admin-actions {
    flex-direction: column;
    align-items: flex-start;
  }

  .admin-form__grid {
    grid-template-columns: 1fr;
  }
}
</style>
