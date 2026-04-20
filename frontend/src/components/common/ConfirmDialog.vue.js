import { computed } from 'vue';
const props = withDefaults(defineProps(), {
    title: '请确认',
    width: '520px',
    confirmText: '确定',
    cancelText: '取消',
    confirmLoading: false,
    closeOnBackdrop: false,
    closeOnEscape: true,
    destroyOnClose: true,
    alignCenter: true,
    appendToBody: true,
    closeOnConfirm: true,
});
const emit = defineEmits();
const visible = computed({
    get: () => props.modelValue,
    set: (value) => emit('update:modelValue', value),
});
function handleConfirm() {
    if (props.confirmLoading) {
        return;
    }
    emit('confirm');
    if (props.closeOnConfirm) {
        visible.value = false;
    }
}
function handleCancel() {
    emit('cancel');
    visible.value = false;
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    title: '请确认',
    width: '520px',
    confirmText: '确定',
    cancelText: '取消',
    confirmLoading: false,
    closeOnBackdrop: false,
    closeOnEscape: true,
    destroyOnClose: true,
    alignCenter: true,
    appendToBody: true,
    closeOnConfirm: true,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
const __VLS_0 = {}.ElDialog;
/** @type {[typeof __VLS_components.ElDialog, typeof __VLS_components.elDialog, typeof __VLS_components.ElDialog, typeof __VLS_components.elDialog, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onClosed': {} },
    modelValue: (__VLS_ctx.visible),
    title: (__VLS_ctx.title),
    width: (__VLS_ctx.width),
    alignCenter: (__VLS_ctx.alignCenter),
    appendToBody: (__VLS_ctx.appendToBody),
    closeOnClickModal: (__VLS_ctx.closeOnBackdrop),
    closeOnPressEscape: (__VLS_ctx.closeOnEscape),
    destroyOnClose: (__VLS_ctx.destroyOnClose),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onClosed': {} },
    modelValue: (__VLS_ctx.visible),
    title: (__VLS_ctx.title),
    width: (__VLS_ctx.width),
    alignCenter: (__VLS_ctx.alignCenter),
    appendToBody: (__VLS_ctx.appendToBody),
    closeOnClickModal: (__VLS_ctx.closeOnBackdrop),
    closeOnPressEscape: (__VLS_ctx.closeOnEscape),
    destroyOnClose: (__VLS_ctx.destroyOnClose),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    onClosed: (...[$event]) => {
        __VLS_ctx.emit('closed');
    }
};
var __VLS_8 = {};
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "confirm-dialog__body" },
});
var __VLS_9 = {};
{
    const { footer: __VLS_thisSlot } = __VLS_3.slots;
    var __VLS_11 = {};
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "confirm-dialog__footer" },
    });
    const __VLS_13 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_14 = __VLS_asFunctionalComponent(__VLS_13, new __VLS_13({
        ...{ 'onClick': {} },
        disabled: (__VLS_ctx.confirmLoading),
    }));
    const __VLS_15 = __VLS_14({
        ...{ 'onClick': {} },
        disabled: (__VLS_ctx.confirmLoading),
    }, ...__VLS_functionalComponentArgsRest(__VLS_14));
    let __VLS_17;
    let __VLS_18;
    let __VLS_19;
    const __VLS_20 = {
        onClick: (__VLS_ctx.handleCancel)
    };
    __VLS_16.slots.default;
    (__VLS_ctx.cancelText);
    var __VLS_16;
    const __VLS_21 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_22 = __VLS_asFunctionalComponent(__VLS_21, new __VLS_21({
        ...{ 'onClick': {} },
        type: "primary",
        loading: (__VLS_ctx.confirmLoading),
    }));
    const __VLS_23 = __VLS_22({
        ...{ 'onClick': {} },
        type: "primary",
        loading: (__VLS_ctx.confirmLoading),
    }, ...__VLS_functionalComponentArgsRest(__VLS_22));
    let __VLS_25;
    let __VLS_26;
    let __VLS_27;
    const __VLS_28 = {
        onClick: (__VLS_ctx.handleConfirm)
    };
    __VLS_24.slots.default;
    (__VLS_ctx.confirmText);
    var __VLS_24;
}
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['confirm-dialog__body']} */ ;
/** @type {__VLS_StyleScopedClasses['confirm-dialog__footer']} */ ;
// @ts-ignore
var __VLS_10 = __VLS_9, __VLS_12 = __VLS_11;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            emit: emit,
            visible: visible,
            handleConfirm: handleConfirm,
            handleCancel: handleCancel,
        };
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
