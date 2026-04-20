import { onMounted, onUnmounted } from 'vue';
import { RouterView, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import AppLoadingOverlay from '@/components/common/AppLoadingOverlay.vue';
import { AUTH_EXPIRED_EVENT } from '@/api/request';
const router = useRouter();
function handleAuthExpired() {
    ElMessage.warning('登录已过期，请重新登录');
    void router.replace('/login');
}
onMounted(() => {
    window.addEventListener(AUTH_EXPIRED_EVENT, handleAuthExpired);
});
onUnmounted(() => {
    window.removeEventListener(AUTH_EXPIRED_EVENT, handleAuthExpired);
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.RouterView;
/** @type {[typeof __VLS_components.RouterView, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({}));
const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
/** @type {[typeof AppLoadingOverlay, ]} */ ;
// @ts-ignore
const __VLS_4 = __VLS_asFunctionalComponent(AppLoadingOverlay, new AppLoadingOverlay({}));
const __VLS_5 = __VLS_4({}, ...__VLS_functionalComponentArgsRest(__VLS_4));
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            RouterView: RouterView,
            AppLoadingOverlay: AppLoadingOverlay,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
