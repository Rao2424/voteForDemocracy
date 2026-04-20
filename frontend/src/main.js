import { createApp } from 'vue';
import { createPinia } from 'pinia';
import ElementPlus, { ElMessage } from 'element-plus';
import 'element-plus/dist/index.css';
import App from '@/App.vue';
import router from '@/router';
import { APP_NAME } from '@/constants/app';
import { AUTH_EXPIRED_EVENT, ApiError } from '@/api/request';
import { useAuthStore } from '@/store/auth';
import '@/styles/main.css';
const app = createApp(App);
const pinia = createPinia();
const authStore = useAuthStore(pinia);
function renderErrorMessage(error) {
    if (error instanceof ApiError) {
        ElMessage.error(error.message);
        return;
    }
    if (error instanceof Error) {
        ElMessage.error(error.message);
        return;
    }
    ElMessage.error('请求失败，请稍后重试。');
}
app.use(pinia);
app.use(router);
app.use(ElementPlus);
window.addEventListener(AUTH_EXPIRED_EVENT, () => {
    const currentPath = router.currentRoute.value.fullPath;
    authStore.clearSession();
    if (router.currentRoute.value.path !== '/login') {
        router.replace({
            path: '/login',
            query: currentPath && currentPath !== '/' ? { redirect: currentPath } : undefined,
        });
    }
    ElMessage.warning('登录已过期，请重新登录。');
});
app.config.errorHandler = (error) => {
    renderErrorMessage(error);
};
window.addEventListener('error', (event) => {
    renderErrorMessage(event.error ?? event.message);
});
window.addEventListener('unhandledrejection', (event) => {
    renderErrorMessage(event.reason);
});
document.title = APP_NAME;
app.mount('#app');
