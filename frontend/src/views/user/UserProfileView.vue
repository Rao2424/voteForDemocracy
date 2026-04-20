<template>
  <div class="page-shell user-profile">
    <el-card shadow="never" class="card-surface user-profile__hero">
      <div class="user-profile__hero-top">
        <div>
          <p class="page-shell__eyebrow">个人中心</p>
          <h1 class="page-title">管理个人资料和登录密码</h1>
        </div>

        <div class="user-profile__hero-actions">
          <el-button @click="router.push('/user/home')">返回首页</el-button>
          <el-button type="primary" @click="router.push('/user/my-votes')">我的投票</el-button>
        </div>
      </div>
    </el-card>

    <el-card v-if="loading" shadow="never" class="card-surface">
      <el-skeleton animated :rows="8" />
    </el-card>

    <template v-else-if="profile">
      <div class="user-profile__summary">
        <el-card shadow="never" class="card-surface user-profile__summary-card">
          <div class="user-profile__summary-head">
            <el-avatar :size="64" :src="profile.avatarUrl || undefined">
              {{ avatarText }}
            </el-avatar>
            <div>
              <h2 class="user-profile__summary-title">{{ profile.realName || profile.username }}</h2>
              <p class="user-profile__summary-desc">@{{ profile.username }}</p>
            </div>
          </div>

          <el-descriptions :column="1" border size="small" class="user-profile__desc">
            <el-descriptions-item label="状态">{{ getStatusText(profile.status) }}</el-descriptions-item>
            <el-descriptions-item label="角色">{{ profile.roles.join(', ') || '-' }}</el-descriptions-item>
            <el-descriptions-item label="权限">{{ profile.permissions.length || 0 }}</el-descriptions-item>
            <el-descriptions-item label="最后登录">{{ formatDateTime(profile.lastLoginAt) }}</el-descriptions-item>
          </el-descriptions>
        </el-card>

        <el-card shadow="never" class="card-surface user-profile__summary-card">
          <div class="user-profile__summary-head">
            <div>
              <p class="page-shell__eyebrow">账户信息</p>
              <h2 class="user-profile__section-title">当前账号</h2>
            </div>
          </div>

          <el-descriptions :column="1" border size="small">
            <el-descriptions-item label="创建时间">{{ formatDateTime(profile.createdAt) }}</el-descriptions-item>
            <el-descriptions-item label="更新时间">{{ formatDateTime(profile.updatedAt) }}</el-descriptions-item>
            <el-descriptions-item label="手机号">{{ profile.phone || '-' }}</el-descriptions-item>
            <el-descriptions-item label="邮箱">{{ profile.email || '-' }}</el-descriptions-item>
          </el-descriptions>
        </el-card>
      </div>

      <div class="user-profile__forms">
        <el-card shadow="never" class="card-surface">
          <div class="user-profile__form-head">
            <div>
              <p class="page-shell__eyebrow">资料维护</p>
              <h2 class="user-profile__section-title">编辑基本资料</h2>
            </div>
            <el-tag effect="plain" type="info">只更新你需要修改的项</el-tag>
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

            <div class="user-profile__form-actions">
              <el-button type="primary" :loading="savingProfile" @click="saveProfile">保存资料</el-button>
              <el-button @click="resetProfile">重置</el-button>
            </div>
          </el-form>
        </el-card>

        <el-card shadow="never" class="card-surface">
          <div class="user-profile__form-head">
            <div>
              <p class="page-shell__eyebrow">安全设置</p>
              <h2 class="user-profile__section-title">修改登录密码</h2>
            </div>
            <el-tag effect="plain" type="warning">提交后立即生效</el-tag>
          </div>

          <el-form ref="passwordFormRef" :model="passwordForm" :rules="passwordRules" label-position="top">
            <el-form-item label="当前密码" prop="oldPassword">
              <el-input v-model="passwordForm.oldPassword" type="password" show-password placeholder="请输入当前密码" />
            </el-form-item>
            <el-form-item label="新密码" prop="newPassword">
              <el-input v-model="passwordForm.newPassword" type="password" show-password placeholder="请输入新密码" />
            </el-form-item>
            <el-form-item label="确认新密码" prop="confirmPassword">
              <el-input v-model="passwordForm.confirmPassword" type="password" show-password placeholder="再次输入新密码" />
            </el-form-item>

            <div class="user-profile__form-actions">
              <el-button type="primary" :loading="savingPassword" @click="savePassword">修改密码</el-button>
              <el-button @click="resetPassword">清空</el-button>
            </div>
          </el-form>
        </el-card>
      </div>
    </template>

    <AppEmptyState v-else description="未能读取到个人信息" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';
import type { CurrentUser, PasswordChangeRequest } from '@contracts';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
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
  return name.slice(0, 1) || 'U';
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

function validateConfirmPassword(_: any, value: string, callback: (error?: string | Error) => void): void {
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
    ElMessage.success('个人资料已更新');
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
.user-profile {
  gap: 20px;
}

.user-profile__hero {
  padding: 28px;
}

.user-profile__hero-top {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: flex-start;
}

.user-profile__hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.user-profile__summary {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.user-profile__summary-card {
  padding: 20px;
}

.user-profile__summary-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}

.user-profile__summary-title {
  margin: 0;
  font-size: 22px;
}

.user-profile__summary-desc {
  margin: 4px 0 0;
  color: #64748b;
}

.user-profile__forms {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.user-profile__form-head {
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
}

.user-profile__section-title {
  margin: 0;
  font-size: 20px;
}

.user-profile__form-actions {
  margin-top: 6px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.user-profile__desc {
  margin-top: 8px;
}

@media (max-width: 1100px) {
  .user-profile__summary,
  .user-profile__forms {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 900px) {
  .user-profile__hero-top {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
