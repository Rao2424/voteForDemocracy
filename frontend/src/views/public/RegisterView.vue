<template>
  <PublicLayout>
    <div class="register-view">
      <div class="register-view__header">
        <h2>注册账号</h2>
        <p>创建普通用户账号，注册成功后自动登录。</p>
      </div>

      <el-form ref="formRef" :model="form" :rules="rules" label-position="top" @submit.prevent="submit">
        <el-form-item prop="username" label="用户名">
          <el-input v-model="form.username" placeholder="3-32 位字母/数字" clearable />
        </el-form-item>

        <el-form-item prop="realName" label="姓名（选填）">
          <el-input v-model="form.realName" placeholder="请输入真实姓名" clearable />
        </el-form-item>

        <el-form-item prop="password" label="密码">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="6-64 位密码"
            show-password
            clearable
          />
        </el-form-item>

        <el-form-item prop="confirmPassword" label="确认密码">
          <el-input
            v-model="form.confirmPassword"
            type="password"
            placeholder="再次输入密码"
            show-password
            clearable
          />
        </el-form-item>

        <el-button
          type="primary"
          native-type="submit"
          :loading="submitting"
          size="large"
          class="register-view__submit"
        >
          注册
        </el-button>
      </el-form>

      <div class="register-view__footer">
        <span>已有账号？</span>
        <el-link type="primary" @click="router.push('/login')">立即登录</el-link>
      </div>
    </div>
  </PublicLayout>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';
import PublicLayout from '@/layouts/PublicLayout.vue';
import { useAuthStore } from '@/store/auth';
import { register } from '@/api/auth';

interface RegisterForm {
  username: string;
  realName: string;
  password: string;
  confirmPassword: string;
}

const auth = useAuthStore();
const router = useRouter();
const formRef = ref<FormInstance>();
const submitting = ref(false);

const form = reactive<RegisterForm>({
  username: '',
  realName: '',
  password: '',
  confirmPassword: '',
});

const rules: FormRules<RegisterForm> = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 32, message: '用户名长度为 3-32 位', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 64, message: '密码长度为 6-64 位', trigger: 'blur' },
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    {
      validator: (_rule, value: string, callback) => {
        if (value !== form.password) {
          callback(new Error('两次密码输入不一致'));
        } else {
          callback();
        }
      },
      trigger: 'blur',
    },
  ],
};

async function submit(): Promise<void> {
  const valid = await formRef.value?.validate().catch(() => false);
  if (!valid) {
    return;
  }

  submitting.value = true;
  try {
    const response = await register({
      username: form.username.trim(),
      password: form.password,
      confirmPassword: form.confirmPassword,
      realName: form.realName.trim() || null,
    });

    auth.setSession({
      token: response.token,
      tokenType: response.tokenType,
      expiresAt: response.expiresAt,
      user: response.user,
    });

    ElMessage.success('注册成功，已自动登录');
    await router.replace(auth.landingRoute);
  } finally {
    submitting.value = false;
  }
}
</script>

<style scoped>
.register-view {
  display: grid;
  gap: 22px;
}

.register-view__header {
  display: grid;
  gap: 8px;
}

.register-view__header h2 {
  margin: 0;
  font-size: 28px;
}

.register-view__header p {
  margin: 0;
  color: #64748b;
  line-height: 1.7;
}

.register-view__submit {
  width: 100%;
  margin-top: 4px;
}

.register-view__footer {
  text-align: center;
  color: #64748b;
  font-size: 14px;
}
</style>
