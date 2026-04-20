import { computed } from 'vue';
const props = withDefaults(defineProps(), {
    fallbackLabel: '未知',
    fallbackType: 'info',
    effect: 'plain',
    size: 'default',
});
const matchedOption = computed(() => props.options?.find((option) => option.value === props.value));
const resolvedLabel = computed(() => matchedOption.value?.label ?? props.fallbackLabel);
const resolvedType = computed(() => matchedOption.value?.type ?? props.fallbackType);
const resolvedEffect = computed(() => matchedOption.value?.effect ?? props.effect);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    fallbackLabel: '未知',
    fallbackType: 'info',
    effect: 'plain',
    size: 'default',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ElTag;
/** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    type: (__VLS_ctx.resolvedType),
    effect: (__VLS_ctx.resolvedEffect),
    size: (__VLS_ctx.size),
}));
const __VLS_2 = __VLS_1({
    type: (__VLS_ctx.resolvedType),
    effect: (__VLS_ctx.resolvedEffect),
    size: (__VLS_ctx.size),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
(__VLS_ctx.resolvedLabel);
var __VLS_3;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            resolvedLabel: resolvedLabel,
            resolvedType: resolvedType,
            resolvedEffect: resolvedEffect,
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
