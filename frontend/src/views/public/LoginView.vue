<template>
  <PublicLayout compact>
    <div class="login-view">
      <div class="login-view__header">
        <h1>民主测评系统</h1>
      </div>

      <el-form ref="formRef" :model="form" :rules="rules" label-position="top" @submit.prevent="submit">
        <el-form-item prop="username" label="用户名">
          <el-input v-model="form.username" placeholder="请输入用户名" clearable />
        </el-form-item>

        <el-form-item prop="password" label="密码">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
            show-password
            clearable
          />
        </el-form-item>

        <el-button
          type="primary"
          native-type="submit"
          :loading="submitting"
          size="large"
          class="login-view__submit"
        >
          登录
        </el-button>
      </el-form>

      <div class="login-view__footer">
        <span>还没有账号？</span>
        <el-link type="primary" @click="router.push('/register')">立即注册</el-link>
      </div>
    </div>
  </PublicLayout>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';
import { useRoute, useRouter } from 'vue-router';
import PublicLayout from '@/layouts/PublicLayout.vue';
import { useAuthStore } from '@/store/auth';

interface LoginForm {
  username: string;
  password: string;
}

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();
const formRef = ref<FormInstance>();
const submitting = ref(false);

const form = reactive<LoginForm>({
  username: '',
  password: '',
});

const rules: FormRules<LoginForm> = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
};

const redirectTarget = computed(() => {
  const redirect = route.query.redirect;
  if (typeof redirect === 'string' && redirect.startsWith('/')) {
    return redirect;
  }

  return auth.landingRoute;
});

async function submit(): Promise<void> {
  const valid = await formRef.value?.validate().catch(() => false);
  if (!valid) {
    return;
  }

  submitting.value = true;
  try {
    await auth.login({
      username: form.username,
      password: form.password,
    });
    ElMessage.success('登录成功。');
    await router.replace(redirectTarget.value);
  } finally {
    submitting.value = false;
  }
}
</script>

<style scoped>
.login-view {
  display: grid;
  gap: 22px;
}

.login-view__header {
  display: grid;
  justify-items: center;
}

.login-view__header h1 {
  margin: 0;
  font-size: clamp(28px, 5vw, 36px);
  line-height: 1.15;
  letter-spacing: 0.08em;
}

.login-view__submit {
  width: 100%;
  margin-top: 4px;
}

.login-view__footer {
  text-align: center;
  color: #64748b;
  font-size: 14px;
}
</style>
