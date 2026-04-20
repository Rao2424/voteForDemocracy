import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '@/store/auth';
import { getAccessibleMenuRoutes } from '@/utils/permission';
import BrandMark from '@/components/layout/BrandMark.vue';
const props = withDefaults(defineProps(), {
    scope: 'admin',
});
const auth = useAuthStore();
const route = useRoute();
const currentScope = computed(() => {
    if (route.meta.layout === 'admin' || route.path.startsWith('/admin')) {
        return 'admin';
    }
    if (route.meta.layout === 'user' || route.path.startsWith('/user')) {
        return 'user';
    }
    return props.scope;
});
const scopeLabel = computed(() => (currentScope.value === 'admin' ? '管理端' : '用户端'));
const menuTextColor = computed(() => (currentScope.value === 'admin' ? '#dbeafe' : '#4c3416'));
const menuActiveTextColor = computed(() => '#ffffff');
function resolveActivePath(currentPath, items) {
    if (items.some((item) => item.path === currentPath)) {
        return currentPath;
    }
    const pathSegments = currentPath.split('/').filter(Boolean);
    const sectionPrefix = `/${pathSegments.slice(0, 2).join('/')}`;
    const sectionMatch = items.find((item) => item.path.startsWith(sectionPrefix));
    return sectionMatch?.path ?? items[0]?.path ?? currentPath;
}
const visibleItems = computed(() => getAccessibleMenuRoutes(auth.session, currentScope.value));
const activePath = computed(() => resolveActivePath(route.path, visibleItems.value));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    scope: 'admin',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['app-sidebar']} */ ;
/** @type {__VLS_StyleScopedClasses['app-sidebar__brand']} */ ;
/** @type {__VLS_StyleScopedClasses['app-sidebar__scroll']} */ ;
/** @type {__VLS_StyleScopedClasses['app-sidebar']} */ ;
/** @type {__VLS_StyleScopedClasses['app-sidebar']} */ ;
/** @type {__VLS_StyleScopedClasses['el-menu-item']} */ ;
/** @type {__VLS_StyleScopedClasses['app-sidebar']} */ ;
/** @type {__VLS_StyleScopedClasses['el-menu-item']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.aside, __VLS_intrinsicElements.aside)({
    ...{ class: "app-sidebar" },
    ...{ class: (`app-sidebar--${__VLS_ctx.currentScope}`) },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "app-sidebar__brand" },
});
/** @type {[typeof BrandMark, ]} */ ;
// @ts-ignore
const __VLS_0 = __VLS_asFunctionalComponent(BrandMark, new BrandMark({
    compact: true,
}));
const __VLS_1 = __VLS_0({
    compact: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_0));
const __VLS_3 = {}.ElTag;
/** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
// @ts-ignore
const __VLS_4 = __VLS_asFunctionalComponent(__VLS_3, new __VLS_3({
    effect: "dark",
    ...{ class: "app-sidebar__scope-tag" },
}));
const __VLS_5 = __VLS_4({
    effect: "dark",
    ...{ class: "app-sidebar__scope-tag" },
}, ...__VLS_functionalComponentArgsRest(__VLS_4));
__VLS_6.slots.default;
(__VLS_ctx.scopeLabel);
var __VLS_6;
const __VLS_7 = {}.ElScrollbar;
/** @type {[typeof __VLS_components.ElScrollbar, typeof __VLS_components.elScrollbar, typeof __VLS_components.ElScrollbar, typeof __VLS_components.elScrollbar, ]} */ ;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
    ...{ class: "app-sidebar__scroll" },
}));
const __VLS_9 = __VLS_8({
    ...{ class: "app-sidebar__scroll" },
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
__VLS_10.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "app-sidebar__nav" },
});
const __VLS_11 = {}.ElMenu;
/** @type {[typeof __VLS_components.ElMenu, typeof __VLS_components.elMenu, typeof __VLS_components.ElMenu, typeof __VLS_components.elMenu, ]} */ ;
// @ts-ignore
const __VLS_12 = __VLS_asFunctionalComponent(__VLS_11, new __VLS_11({
    ...{ class: "app-sidebar__menu" },
    defaultActive: (__VLS_ctx.activePath),
    router: (true),
    backgroundColor: "transparent",
    textColor: (__VLS_ctx.menuTextColor),
    activeTextColor: (__VLS_ctx.menuActiveTextColor),
}));
const __VLS_13 = __VLS_12({
    ...{ class: "app-sidebar__menu" },
    defaultActive: (__VLS_ctx.activePath),
    router: (true),
    backgroundColor: "transparent",
    textColor: (__VLS_ctx.menuTextColor),
    activeTextColor: (__VLS_ctx.menuActiveTextColor),
}, ...__VLS_functionalComponentArgsRest(__VLS_12));
__VLS_14.slots.default;
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.visibleItems))) {
    const __VLS_15 = {}.ElMenuItem;
    /** @type {[typeof __VLS_components.ElMenuItem, typeof __VLS_components.elMenuItem, typeof __VLS_components.ElMenuItem, typeof __VLS_components.elMenuItem, ]} */ ;
    // @ts-ignore
    const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
        key: (item.path),
        index: (item.path),
        route: ({ path: item.path }),
    }));
    const __VLS_17 = __VLS_16({
        key: (item.path),
        index: (item.path),
        route: ({ path: item.path }),
    }, ...__VLS_functionalComponentArgsRest(__VLS_16));
    __VLS_18.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "app-sidebar__item-title" },
    });
    (item.title);
    var __VLS_18;
}
var __VLS_14;
var __VLS_10;
/** @type {__VLS_StyleScopedClasses['app-sidebar']} */ ;
/** @type {__VLS_StyleScopedClasses['app-sidebar__brand']} */ ;
/** @type {__VLS_StyleScopedClasses['app-sidebar__scope-tag']} */ ;
/** @type {__VLS_StyleScopedClasses['app-sidebar__scroll']} */ ;
/** @type {__VLS_StyleScopedClasses['app-sidebar__nav']} */ ;
/** @type {__VLS_StyleScopedClasses['app-sidebar__menu']} */ ;
/** @type {__VLS_StyleScopedClasses['app-sidebar__item-title']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            BrandMark: BrandMark,
            currentScope: currentScope,
            scopeLabel: scopeLabel,
            menuTextColor: menuTextColor,
            menuActiveTextColor: menuActiveTextColor,
            visibleItems: visibleItems,
            activePath: activePath,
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
