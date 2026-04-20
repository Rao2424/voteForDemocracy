import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ArrowDown } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { APP_NAME } from '@/constants/app';
import { useAuthStore } from '@/store/auth';
const props = withDefaults(defineProps(), {
    scope: 'admin',
});
const auth = useAuthStore();
const route = useRoute();
const router = useRouter();
const currentScope = computed(() => {
    if (route.meta.layout === 'admin' || route.path.startsWith('/admin')) {
        return 'admin';
    }
    if (route.meta.layout === 'user' || route.path.startsWith('/user')) {
        return 'user';
    }
    return props.scope;
});
const user = computed(() => auth.currentUser);
const pageTitle = computed(() => (route.meta.title ? String(route.meta.title) : APP_NAME));
const scopeLabel = computed(() => (currentScope.value === 'admin' ? '管理员工作台' : '用户工作台'));
const roleText = computed(() => (auth.roles.includes('ADMIN') ? '管理员' : auth.roles[0] || '访客'));
const displayName = computed(() => user.value?.realName || user.value?.username || '访客');
const avatarText = computed(() => (displayName.value ? displayName.value.slice(0, 1) : '永'));
const breadcrumbs = computed(() => route.matched.filter((item) => item.meta.title).map((item) => ({ path: item.path, title: String(item.meta.title) })));
function goProfile() {
    if (auth.roles.includes('ADMIN') || auth.roles.includes('USER')) {
        router.push(currentScope.value === 'admin' ? '/admin/profile' : '/user/profile');
        return;
    }
    ElMessage.info('当前未登录。');
}
function logout() {
    auth.clearSession();
    router.push('/login');
    ElMessage.success('已退出登录。');
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    scope: 'admin',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['app-header']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header__left']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header__right']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header__user-copy']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header__user-copy']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header__right']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.header, __VLS_intrinsicElements.header)({
    ...{ class: "app-header card-surface" },
    ...{ class: (`app-header--${__VLS_ctx.currentScope}`) },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "app-header__left" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "app-header__titles" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "app-header__eyebrow" },
});
(__VLS_ctx.scopeLabel);
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "app-header__title" },
});
(__VLS_ctx.pageTitle);
const __VLS_0 = {}.ElBreadcrumb;
/** @type {[typeof __VLS_components.ElBreadcrumb, typeof __VLS_components.elBreadcrumb, typeof __VLS_components.ElBreadcrumb, typeof __VLS_components.elBreadcrumb, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    separator: "/",
}));
const __VLS_2 = __VLS_1({
    separator: "/",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_3.slots.default;
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.breadcrumbs))) {
    const __VLS_4 = {}.ElBreadcrumbItem;
    /** @type {[typeof __VLS_components.ElBreadcrumbItem, typeof __VLS_components.elBreadcrumbItem, typeof __VLS_components.ElBreadcrumbItem, typeof __VLS_components.elBreadcrumbItem, ]} */ ;
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
        key: (item.path),
    }));
    const __VLS_6 = __VLS_5({
        key: (item.path),
    }, ...__VLS_functionalComponentArgsRest(__VLS_5));
    __VLS_7.slots.default;
    (item.title);
    var __VLS_7;
}
var __VLS_3;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "app-header__right" },
});
const __VLS_8 = {}.ElTag;
/** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
// @ts-ignore
const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
    effect: "plain",
    type: "info",
    ...{ class: "app-header__role-tag" },
}));
const __VLS_10 = __VLS_9({
    effect: "plain",
    type: "info",
    ...{ class: "app-header__role-tag" },
}, ...__VLS_functionalComponentArgsRest(__VLS_9));
__VLS_11.slots.default;
(__VLS_ctx.roleText);
var __VLS_11;
const __VLS_12 = {}.ElDropdown;
/** @type {[typeof __VLS_components.ElDropdown, typeof __VLS_components.elDropdown, typeof __VLS_components.ElDropdown, typeof __VLS_components.elDropdown, ]} */ ;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    trigger: "click",
}));
const __VLS_14 = __VLS_13({
    trigger: "click",
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
__VLS_15.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ class: "app-header__user" },
});
const __VLS_16 = {}.ElAvatar;
/** @type {[typeof __VLS_components.ElAvatar, typeof __VLS_components.elAvatar, typeof __VLS_components.ElAvatar, typeof __VLS_components.elAvatar, ]} */ ;
// @ts-ignore
const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
    size: (34),
}));
const __VLS_18 = __VLS_17({
    size: (34),
}, ...__VLS_functionalComponentArgsRest(__VLS_17));
__VLS_19.slots.default;
(__VLS_ctx.avatarText);
var __VLS_19;
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "app-header__user-copy" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
(__VLS_ctx.displayName);
__VLS_asFunctionalElement(__VLS_intrinsicElements.small, __VLS_intrinsicElements.small)({});
(__VLS_ctx.user?.username || '访客');
const __VLS_20 = {}.ElIcon;
/** @type {[typeof __VLS_components.ElIcon, typeof __VLS_components.elIcon, typeof __VLS_components.ElIcon, typeof __VLS_components.elIcon, ]} */ ;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({}));
const __VLS_22 = __VLS_21({}, ...__VLS_functionalComponentArgsRest(__VLS_21));
__VLS_23.slots.default;
const __VLS_24 = {}.ArrowDown;
/** @type {[typeof __VLS_components.ArrowDown, ]} */ ;
// @ts-ignore
const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({}));
const __VLS_26 = __VLS_25({}, ...__VLS_functionalComponentArgsRest(__VLS_25));
var __VLS_23;
{
    const { dropdown: __VLS_thisSlot } = __VLS_15.slots;
    const __VLS_28 = {}.ElDropdownMenu;
    /** @type {[typeof __VLS_components.ElDropdownMenu, typeof __VLS_components.elDropdownMenu, typeof __VLS_components.ElDropdownMenu, typeof __VLS_components.elDropdownMenu, ]} */ ;
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({}));
    const __VLS_30 = __VLS_29({}, ...__VLS_functionalComponentArgsRest(__VLS_29));
    __VLS_31.slots.default;
    const __VLS_32 = {}.ElDropdownItem;
    /** @type {[typeof __VLS_components.ElDropdownItem, typeof __VLS_components.elDropdownItem, typeof __VLS_components.ElDropdownItem, typeof __VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
        ...{ 'onClick': {} },
    }));
    const __VLS_34 = __VLS_33({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_33));
    let __VLS_36;
    let __VLS_37;
    let __VLS_38;
    const __VLS_39 = {
        onClick: (__VLS_ctx.goProfile)
    };
    __VLS_35.slots.default;
    var __VLS_35;
    const __VLS_40 = {}.ElDropdownItem;
    /** @type {[typeof __VLS_components.ElDropdownItem, typeof __VLS_components.elDropdownItem, typeof __VLS_components.ElDropdownItem, typeof __VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
        ...{ 'onClick': {} },
        divided: true,
    }));
    const __VLS_42 = __VLS_41({
        ...{ 'onClick': {} },
        divided: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_41));
    let __VLS_44;
    let __VLS_45;
    let __VLS_46;
    const __VLS_47 = {
        onClick: (__VLS_ctx.logout)
    };
    __VLS_43.slots.default;
    var __VLS_43;
    var __VLS_31;
}
var __VLS_15;
/** @type {__VLS_StyleScopedClasses['app-header']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header__left']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header__titles']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header__title']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header__right']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header__role-tag']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header__user']} */ ;
/** @type {__VLS_StyleScopedClasses['app-header__user-copy']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ArrowDown: ArrowDown,
            currentScope: currentScope,
            user: user,
            pageTitle: pageTitle,
            scopeLabel: scopeLabel,
            roleText: roleText,
            displayName: displayName,
            avatarText: avatarText,
            breadcrumbs: breadcrumbs,
            goProfile: goProfile,
            logout: logout,
        };
    },
    __typeProps: {},
    props: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
    props: {},
});
; /* PartiallyEnd: #4569/main.vue */
