import BrandMark from '@/components/layout/BrandMark.vue';
const __VLS_props = defineProps();
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (['public-layout', { 'public-layout--compact': __VLS_ctx.compact }]) },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div)({
    ...{ class: "public-layout__glow public-layout__glow--one" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div)({
    ...{ class: "public-layout__glow public-layout__glow--two" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "public-layout__shell" },
});
if (!__VLS_ctx.compact) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.aside, __VLS_intrinsicElements.aside)({
        ...{ class: "public-layout__hero card-surface" },
    });
    /** @type {[typeof BrandMark, ]} */ ;
    // @ts-ignore
    const __VLS_0 = __VLS_asFunctionalComponent(BrandMark, new BrandMark({}));
    const __VLS_1 = __VLS_0({}, ...__VLS_functionalComponentArgsRest(__VLS_0));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({
        ...{ class: "public-layout__title" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "public-layout__subtitle" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.ul, __VLS_intrinsicElements.ul)({
        ...{ class: "public-layout__points" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({});
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
    ...{ class: "public-layout__panel card-surface" },
});
var __VLS_3 = {};
/** @type {__VLS_StyleScopedClasses['public-layout__glow']} */ ;
/** @type {__VLS_StyleScopedClasses['public-layout__glow--one']} */ ;
/** @type {__VLS_StyleScopedClasses['public-layout__glow']} */ ;
/** @type {__VLS_StyleScopedClasses['public-layout__glow--two']} */ ;
/** @type {__VLS_StyleScopedClasses['public-layout__shell']} */ ;
/** @type {__VLS_StyleScopedClasses['public-layout__hero']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['public-layout__title']} */ ;
/** @type {__VLS_StyleScopedClasses['public-layout__subtitle']} */ ;
/** @type {__VLS_StyleScopedClasses['public-layout__points']} */ ;
/** @type {__VLS_StyleScopedClasses['public-layout__panel']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
// @ts-ignore
var __VLS_4 = __VLS_3;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            BrandMark: BrandMark,
        };
    },
    __typeProps: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
