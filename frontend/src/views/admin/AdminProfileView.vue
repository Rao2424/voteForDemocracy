<template>
  <div class="admin-profile">
    <el-card shadow="never" class="card-surface admin-profile__hero">
      <div class="admin-profile__hero-top">
        <div class="admin-profile__hero-actions">
          <el-button type="primary" size="large" @click="goDashboard">返回管理控制台</el-button>
          <el-button size="large" @click="goPollList">进入测评列表</el-button>
        </div>
      </div>
    </el-card>

    <el-card v-if="loading" shadow="never" class="card-surface admin-profile__panel">
      <el-skeleton animated :rows="8" />
    </el-card>

    <template v-else-if="profile">
      <div class="admin-profile__summary">
        <el-card shadow="never" class="card-surface admin-profile__panel">
          <div class="admin-profile__summary-head">
            <el-avatar :size="68" :src="profile.avatarUrl || undefined">
              {{ avatarText }}
            </el-avatar>
            <div>
              <p class="admin-profile__eyebrow">当前账号</p>
              <h2 class="admin-profile__summary-title">{{ profile.realName || profile.username }}</h2>
              <p class="admin-profile__summary-desc">@{{ profile.username }}</p>
            </div>
          </div>

          <el-descriptions :column="1" border size="small">
            <el-descriptions-item label="状态">{{ getStatusText(profile.status) }}</el-descriptions-item>
            <el-descriptions-item label="角色">{{ profile.roles.join(', ') || '-' }}</el-descriptions-item>
            <el-descriptions-item label="权限数">{{ profile.permissions.length || 0 }}</el-descriptions-item>
            <el-descriptions-item label="最后登录">{{ formatDateTime(profile.lastLoginAt) }}</el-descriptions-item>
          </el-descriptions>
        </el-card>

        <el-card shadow="never" class="card-surface admin-profile__panel">
          <div class="admin-profile__summary-head admin-profile__summary-head--stack">
            <div>
              <p class="admin-profile__eyebrow">资料概览</p>
              <h2 class="admin-profile__summary-title">账号基础信息</h2>
            </div>
            <el-tag effect="plain" type="info">管理端个人中心</el-tag>
          </div>

          <el-descriptions :column="1" border size="small">
            <el-descriptions-item label="创建时间">{{ formatDateTime(profile.createdAt) }}</el-descriptions-item>
            <el-descriptions-item label="更新时间">{{ formatDateTime(profile.updatedAt) }}</el-descriptions-item>
            <el-descriptions-item label="手机号">{{ profile.phone || '-' }}</el-descriptions-item>
            <el-descriptions-item label="邮箱">{{ profile.email || '-' }}</el-descriptions-item>
          </el-descriptions>
        </el-card>
      </div>

      <div class="admin-profile__forms">
        <el-card shadow="never" class="card-surface admin-profile__panel">
          <div class="admin-profile__section-head">
            <div>
              <p class="admin-profile__eyebrow">资料维护</p>
              <h2 class="admin-profile__section-title">编辑基本资料</h2>
            </div>
            <el-tag effect="plain" type="success">保存后立即生效</el-tag>
          </div>

          <el-form ref="profileFormRef" :model="profileForm" :rules="profileRules" label-position="top">
            <el-form-item label="真实姓名" prop="realName">
              <el-input v-model="profileForm.realName" placeholder="请输入真实姓名" />
            </el-form-item>
            <el-form-item label="手机号" prop="phone">
              <el-input v-model="profileForm.phone" placeholder="请输入手机号" />
            </el-form-item>
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="profileForm.email" placeholder="请输入邮箱" />
            </el-form-item>
            <el-form-item label="头像地址" prop="avatarUrl">
              <el-input v-model="profileForm.avatarUrl" placeholder="请输入头像 URL" />
            </el-form-item>

            <div class="admin-profile__form-actions">
              <el-button type="primary" :loading="savingProfile" @click="saveProfile">保存资料</el-button>
              <el-button @click="resetProfile">重置</el-button>
              <el-button plain @click="goDashboard">返回控制台</el-button>
            </div>
          </el-form>
        </el-card>

        <el-card shadow="never" class="card-surface admin-profile__panel">
          <div class="admin-profile__section-head">
            <div>
              <p class="admin-profile__eyebrow">安全设置</p>
              <h2 class="admin-profile__section-title">修改登录密码</h2>
            </div>
            <el-tag effect="plain" type="warning">修改后请重新牢记</el-tag>
          </div>

          <el-form ref="passwordFormRef" :model="passwordForm" :rules="passwordRules" label-position="top">
            <el-form-item label="当前密码" prop="oldPassword">
              <el-input v-model="passwordForm.oldPassword" type="password" show-password placeholder="请输入当前密码" />
            </el-form-item>
            <el-form-item label="新密码" prop="newPassword">
              <el-input v-model="passwordForm.newPassword" type="password" show-password placeholder="请输入新密码" />
            </el-form-item>
            <el-form-item label="确认新密码" prop="confirmPassword">
              <el-input v-model="passwordForm.confirmPassword" type="password" show-password placeholder="请再次输入新密码" />
            </el-form-item>

            <div class="admin-profile__form-actions">
              <el-button type="primary" :loading="savingPassword" @click="savePassword">修改密码</el-button>
              <el-button @click="resetPassword">清空</el-button>
              <el-button plain @click="goDashboard">回到控制台</el-button>
            </div>
          </el-form>
        </el-card>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';
import type { CurrentUser, PasswordChangeRequest } from '@contracts';
import { changePassword, fetchUserProfile, updateUserProfile } from '@/api/user';
import { useAuthStore } from '@/store/auth';
import { formatDateTime } from '@/utils/format';
import { getSwitchStatusLabel } from '@/utils/domain';

interface ProfileFormState {
  realName: string;
  phone: string;
  email: string;
  avatarUrl: string;
}

interface PasswordFormState extends PasswordChangeRequest {}

const router = useRouter();
const auth = useAuthStore();
const loading = ref(true);
const savingProfile = ref(false);
const savingPassword = ref(false);
const profile = ref<CurrentUser | null>(null);
const profileFormRef = ref<FormInstance>();
const passwordFormRef = ref<FormInstance>();

const profileForm = reactive<ProfileFormState>({
  realName: '',
  phone: '',
  email: '',
  avatarUrl: '',
});

const passwordForm = reactive<PasswordFormState>({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
});

const avatarText = computed(() => {
  const name = profile.value?.realName || profile.value?.username || '';
  return name.slice(0, 1) || 'A';
});

const profileRules: FormRules<ProfileFormState> = {
  email: [
    {
      type: 'email',
      message: '请输入正确的邮箱格式',
      trigger: ['blur', 'change'],
    },
  ],
};

function validateConfirmPassword(_: unknown, value: string, callback: (error?: string | Error) => void): void {
  if (!value) {
    callback(new Error('请再次输入新密码'));
    return;
  }

  if (value !== passwordForm.newPassword) {
    callback(new Error('两次输入的新密码不一致'));
    return;
  }

  callback();
}

const passwordRules: FormRules<PasswordFormState> = {
  oldPassword: [{ required: true, message: '请输入当前密码', trigger: 'blur' }],
  newPassword: [{ required: true, message: '请输入新密码', trigger: 'blur' }],
  confirmPassword: [{ required: true, validator: validateConfirmPassword, trigger: ['blur', 'change'] }],
};

function syncProfileForm(data: CurrentUser): void {
  profileForm.realName = data.realName ?? '';
  profileForm.phone = data.phone ?? '';
  profileForm.email = data.email ?? '';
  profileForm.avatarUrl = data.avatarUrl ?? '';
}

async function loadProfile(): Promise<void> {
  loading.value = true;
  try {
    profile.value = await fetchUserProfile();
    syncProfileForm(profile.value);
  } finally {
    loading.value = false;
  }
}

function resetProfile(): void {
  if (profile.value) {
    syncProfileForm(profile.value);
  }
}

function resetPassword(): void {
  passwordForm.oldPassword = '';
  passwordForm.newPassword = '';
  passwordForm.confirmPassword = '';
  passwordFormRef.value?.clearValidate();
}

function getStatusText(status: number | null | undefined): string {
  return getSwitchStatusLabel(status as 0 | 1 | undefined);
}

function goDashboard(): void {
  router.push('/admin/dashboard');
}

function goPollList(): void {
  router.push('/admin/evaluation/list');
}

async function saveProfile(): Promise<void> {
  const valid = await profileFormRef.value?.validate().catch(() => false);
  if (!valid) {
    return;
  }

  savingProfile.value = true;
  try {
    const updated = await updateUserProfile({
      realName: profileForm.realName.trim() || null,
      phone: profileForm.phone.trim() || null,
      email: profileForm.email.trim() || null,
      avatarUrl: profileForm.avatarUrl.trim() || null,
    });
    profile.value = updated;
    syncProfileForm(updated);
    if (auth.session) {
      auth.setSession({ ...auth.session, user: updated }, true);
    }
    ElMessage.success('管理员资料已更新');
  } finally {
    savingProfile.value = false;
  }
}

async function savePassword(): Promise<void> {
  const valid = await passwordFormRef.value?.validate().catch(() => false);
  if (!valid) {
    return;
  }

  savingPassword.value = true;
  try {
    await changePassword({
      oldPassword: passwordForm.oldPassword,
      newPassword: passwordForm.newPassword,
      confirmPassword: passwordForm.confirmPassword,
    });
    ElMessage.success('密码修改成功');
    resetPassword();
  } finally {
    savingPassword.value = false;
  }
}

onMounted(() => {
  void loadProfile();
});
</script>

<style scoped>
.admin-profile {
  display: grid;
  gap: 22px;
}

.admin-profile__hero.card-surface {
  overflow: hidden;
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.98), rgba(30, 41, 59, 0.96) 58%, rgba(12, 74, 110, 0.94));
  border-color: rgba(148, 163, 184, 0.18);
  box-shadow: 0 26px 52px rgba(15, 23, 42, 0.22);
}

.admin-profile__hero-top {
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  gap: 24px;
}

.admin-profile__eyebrow {
  margin: 0 0 8px;
  color: #93c5fd;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.admin-profile__hero-actions,
.admin-profile__form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.admin-profile__summary,
.admin-profile__forms {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.admin-profile__panel.card-surface {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(241, 245, 249, 0.94));
  border-color: rgba(15, 23, 42, 0.12);
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.1);
}

.admin-profile__summary-head,
.admin-profile__section-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.admin-profile__summary-head {
  align-items: flex-start;
}

.admin-profile__summary-head--stack {
  align-items: center;
}

.admin-profile__summary-title,
.admin-profile__section-title {
  margin: 0;
  color: #0f172a;
}

.admin-profile__summary-title {
  font-size: 24px;
}

.admin-profile__section-title {
  font-size: 20px;
}

.admin-profile__summary-desc {
  margin: 6px 0 0;
  color: #64748b;
}

@media (max-width: 1100px) {
  .admin-profile__summary,
  .admin-profile__forms {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 900px) {
  .admin-profile__hero-top,
  .admin-profile__section-head,
  .admin-profile__summary-head {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
