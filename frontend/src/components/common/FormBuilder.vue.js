import { computed, ref, useAttrs } from 'vue';
defineOptions({
    inheritAttrs: false,
});
const props = withDefaults(defineProps(), {
    labelWidth: '120px',
    labelPosition: 'right',
    gutter: 16,
    size: 'default',
    disabled: false,
    statusIcon: false,
});
const formRef = ref();
const attrs = useAttrs();
const defaultSpan = 12;
const visibleFields = computed(() => props.fields.filter((field) => field.hidden !== true));
function resolvePlaceholder(field) {
    if (field.placeholder) {
        return field.placeholder;
    }
    if (field.type === 'select' || field.type === 'radio' || field.type === 'checkbox-group' || field.type === 'switch') {
        return `请选择${field.label}`;
    }
    return `请输入${field.label}`;
}
function validate() {
    return formRef.value?.validate().then(() => true).catch(() => false) ?? Promise.resolve(false);
}
function resetFields() {
    formRef.value?.resetFields();
}
function clearValidate(fields) {
    formRef.value?.clearValidate(fields);
}
const __VLS_exposed = {
    validate,
    resetFields,
    clearValidate,
};
defineExpose(__VLS_exposed);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    labelWidth: '120px',
    labelPosition: 'right',
    gutter: 16,
    size: 'default',
    disabled: false,
    statusIcon: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
const __VLS_0 = {}.ElForm;
/** @type {[typeof __VLS_components.ElForm, typeof __VLS_components.elForm, typeof __VLS_components.ElForm, typeof __VLS_components.elForm, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ref: "formRef",
    ...{ class: "form-builder" },
    model: (__VLS_ctx.model),
    rules: (__VLS_ctx.rules),
    size: (__VLS_ctx.size),
    disabled: (__VLS_ctx.disabled),
    labelWidth: (__VLS_ctx.labelWidth),
    labelPosition: (__VLS_ctx.labelPosition),
    statusIcon: (__VLS_ctx.statusIcon),
    ...(__VLS_ctx.attrs),
}));
const __VLS_2 = __VLS_1({
    ref: "formRef",
    ...{ class: "form-builder" },
    model: (__VLS_ctx.model),
    rules: (__VLS_ctx.rules),
    size: (__VLS_ctx.size),
    disabled: (__VLS_ctx.disabled),
    labelWidth: (__VLS_ctx.labelWidth),
    labelPosition: (__VLS_ctx.labelPosition),
    statusIcon: (__VLS_ctx.statusIcon),
    ...(__VLS_ctx.attrs),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
/** @type {typeof __VLS_ctx.formRef} */ ;
var __VLS_4 = {};
__VLS_3.slots.default;
const __VLS_6 = {}.ElRow;
/** @type {[typeof __VLS_components.ElRow, typeof __VLS_components.elRow, typeof __VLS_components.ElRow, typeof __VLS_components.elRow, ]} */ ;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
    gutter: (__VLS_ctx.gutter),
}));
const __VLS_8 = __VLS_7({
    gutter: (__VLS_ctx.gutter),
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
__VLS_9.slots.default;
for (const [field] of __VLS_getVForSourceType((__VLS_ctx.visibleFields))) {
    const __VLS_10 = {}.ElCol;
    /** @type {[typeof __VLS_components.ElCol, typeof __VLS_components.elCol, typeof __VLS_components.ElCol, typeof __VLS_components.elCol, ]} */ ;
    // @ts-ignore
    const __VLS_11 = __VLS_asFunctionalComponent(__VLS_10, new __VLS_10({
        key: (field.prop),
        span: (field.span ?? __VLS_ctx.defaultSpan),
    }));
    const __VLS_12 = __VLS_11({
        key: (field.prop),
        span: (field.span ?? __VLS_ctx.defaultSpan),
    }, ...__VLS_functionalComponentArgsRest(__VLS_11));
    __VLS_13.slots.default;
    const __VLS_14 = {}.ElFormItem;
    /** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    const __VLS_15 = __VLS_asFunctionalComponent(__VLS_14, new __VLS_14({
        prop: (field.prop),
        label: (field.label),
        required: (field.required),
        rules: (field.rules),
    }));
    const __VLS_16 = __VLS_15({
        prop: (field.prop),
        label: (field.label),
        required: (field.required),
        rules: (field.rules),
    }, ...__VLS_functionalComponentArgsRest(__VLS_15));
    __VLS_17.slots.default;
    var __VLS_18 = {
        field: (field),
        model: (__VLS_ctx.model),
    };
    var __VLS_19 = __VLS_tryAsConstant(`field-${field.prop}`);
    if (field.type === 'textarea' || field.type === 'password' || field.type === 'input' || !field.type) {
        const __VLS_22 = {}.ElInput;
        /** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
        // @ts-ignore
        const __VLS_23 = __VLS_asFunctionalComponent(__VLS_22, new __VLS_22({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            type: (field.type === 'password' ? 'password' : field.type === 'textarea' ? 'textarea' : 'text'),
            placeholder: (__VLS_ctx.resolvePlaceholder(field)),
            rows: (field.rows ?? 4),
            showWordLimit: (field.showWordLimit ?? false),
            disabled: (field.disabled),
            readonly: (field.readonly),
            ...{ class: "form-builder__control" },
        }));
        const __VLS_24 = __VLS_23({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            type: (field.type === 'password' ? 'password' : field.type === 'textarea' ? 'textarea' : 'text'),
            placeholder: (__VLS_ctx.resolvePlaceholder(field)),
            rows: (field.rows ?? 4),
            showWordLimit: (field.showWordLimit ?? false),
            disabled: (field.disabled),
            readonly: (field.readonly),
            ...{ class: "form-builder__control" },
        }, ...__VLS_functionalComponentArgsRest(__VLS_23));
    }
    else if (field.type === 'number') {
        const __VLS_26 = {}.ElInputNumber;
        /** @type {[typeof __VLS_components.ElInputNumber, typeof __VLS_components.elInputNumber, ]} */ ;
        // @ts-ignore
        const __VLS_27 = __VLS_asFunctionalComponent(__VLS_26, new __VLS_26({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            min: (field.min),
            max: (field.max),
            step: (field.step),
            disabled: (field.disabled),
            ...{ class: "form-builder__control" },
        }));
        const __VLS_28 = __VLS_27({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            min: (field.min),
            max: (field.max),
            step: (field.step),
            disabled: (field.disabled),
            ...{ class: "form-builder__control" },
        }, ...__VLS_functionalComponentArgsRest(__VLS_27));
    }
    else if (field.type === 'select') {
        const __VLS_30 = {}.ElSelect;
        /** @type {[typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, ]} */ ;
        // @ts-ignore
        const __VLS_31 = __VLS_asFunctionalComponent(__VLS_30, new __VLS_30({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            placeholder: (__VLS_ctx.resolvePlaceholder(field)),
            clearable: (field.clearable ?? true),
            filterable: (field.filterable ?? true),
            multiple: (field.multiple ?? false),
            disabled: (field.disabled),
            ...{ class: "form-builder__control" },
        }));
        const __VLS_32 = __VLS_31({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            placeholder: (__VLS_ctx.resolvePlaceholder(field)),
            clearable: (field.clearable ?? true),
            filterable: (field.filterable ?? true),
            multiple: (field.multiple ?? false),
            disabled: (field.disabled),
            ...{ class: "form-builder__control" },
        }, ...__VLS_functionalComponentArgsRest(__VLS_31));
        __VLS_33.slots.default;
        for (const [option] of __VLS_getVForSourceType((field.options ?? []))) {
            const __VLS_34 = {}.ElOption;
            /** @type {[typeof __VLS_components.ElOption, typeof __VLS_components.elOption, ]} */ ;
            // @ts-ignore
            const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
                key: (String(option.value)),
                label: (option.label),
                value: (option.value),
                disabled: (option.disabled ?? false),
            }));
            const __VLS_36 = __VLS_35({
                key: (String(option.value)),
                label: (option.label),
                value: (option.value),
                disabled: (option.disabled ?? false),
            }, ...__VLS_functionalComponentArgsRest(__VLS_35));
        }
        var __VLS_33;
    }
    else if (field.type === 'radio') {
        const __VLS_38 = {}.ElRadioGroup;
        /** @type {[typeof __VLS_components.ElRadioGroup, typeof __VLS_components.elRadioGroup, typeof __VLS_components.ElRadioGroup, typeof __VLS_components.elRadioGroup, ]} */ ;
        // @ts-ignore
        const __VLS_39 = __VLS_asFunctionalComponent(__VLS_38, new __VLS_38({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            disabled: (field.disabled),
            ...{ class: "form-builder__control" },
        }));
        const __VLS_40 = __VLS_39({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            disabled: (field.disabled),
            ...{ class: "form-builder__control" },
        }, ...__VLS_functionalComponentArgsRest(__VLS_39));
        __VLS_41.slots.default;
        for (const [option] of __VLS_getVForSourceType((field.options ?? []))) {
            const __VLS_42 = {}.ElRadio;
            /** @type {[typeof __VLS_components.ElRadio, typeof __VLS_components.elRadio, typeof __VLS_components.ElRadio, typeof __VLS_components.elRadio, ]} */ ;
            // @ts-ignore
            const __VLS_43 = __VLS_asFunctionalComponent(__VLS_42, new __VLS_42({
                key: (String(option.value)),
                label: (option.value),
            }));
            const __VLS_44 = __VLS_43({
                key: (String(option.value)),
                label: (option.value),
            }, ...__VLS_functionalComponentArgsRest(__VLS_43));
            __VLS_45.slots.default;
            (option.label);
            var __VLS_45;
        }
        var __VLS_41;
    }
    else if (field.type === 'checkbox-group') {
        const __VLS_46 = {}.ElCheckboxGroup;
        /** @type {[typeof __VLS_components.ElCheckboxGroup, typeof __VLS_components.elCheckboxGroup, typeof __VLS_components.ElCheckboxGroup, typeof __VLS_components.elCheckboxGroup, ]} */ ;
        // @ts-ignore
        const __VLS_47 = __VLS_asFunctionalComponent(__VLS_46, new __VLS_46({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            disabled: (field.disabled),
            ...{ class: "form-builder__control" },
        }));
        const __VLS_48 = __VLS_47({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            disabled: (field.disabled),
            ...{ class: "form-builder__control" },
        }, ...__VLS_functionalComponentArgsRest(__VLS_47));
        __VLS_49.slots.default;
        for (const [option] of __VLS_getVForSourceType((field.options ?? []))) {
            const __VLS_50 = {}.ElCheckbox;
            /** @type {[typeof __VLS_components.ElCheckbox, typeof __VLS_components.elCheckbox, typeof __VLS_components.ElCheckbox, typeof __VLS_components.elCheckbox, ]} */ ;
            // @ts-ignore
            const __VLS_51 = __VLS_asFunctionalComponent(__VLS_50, new __VLS_50({
                key: (String(option.value)),
                label: (option.value),
            }));
            const __VLS_52 = __VLS_51({
                key: (String(option.value)),
                label: (option.value),
            }, ...__VLS_functionalComponentArgsRest(__VLS_51));
            __VLS_53.slots.default;
            (option.label);
            var __VLS_53;
        }
        var __VLS_49;
    }
    else if (field.type === 'switch') {
        const __VLS_54 = {}.ElSwitch;
        /** @type {[typeof __VLS_components.ElSwitch, typeof __VLS_components.elSwitch, ]} */ ;
        // @ts-ignore
        const __VLS_55 = __VLS_asFunctionalComponent(__VLS_54, new __VLS_54({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            disabled: (field.disabled),
        }));
        const __VLS_56 = __VLS_55({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            disabled: (field.disabled),
        }, ...__VLS_functionalComponentArgsRest(__VLS_55));
    }
    else if (field.type === 'date' || field.type === 'datetime' || field.type === 'time') {
        const __VLS_58 = {}.ElDatePicker;
        /** @type {[typeof __VLS_components.ElDatePicker, typeof __VLS_components.elDatePicker, ]} */ ;
        // @ts-ignore
        const __VLS_59 = __VLS_asFunctionalComponent(__VLS_58, new __VLS_58({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            type: (field.type),
            placeholder: (__VLS_ctx.resolvePlaceholder(field)),
            disabled: (field.disabled),
            valueFormat: (field.valueFormat),
            format: (field.format),
            ...{ class: "form-builder__control" },
        }));
        const __VLS_60 = __VLS_59({
            modelValue: (__VLS_ctx.model[field.prop]),
            ...(field.componentProps),
            type: (field.type),
            placeholder: (__VLS_ctx.resolvePlaceholder(field)),
            disabled: (field.disabled),
            valueFormat: (field.valueFormat),
            format: (field.format),
            ...{ class: "form-builder__control" },
        }, ...__VLS_functionalComponentArgsRest(__VLS_59));
    }
    var __VLS_17;
    var __VLS_13;
}
var __VLS_9;
if (__VLS_ctx.$slots.actions) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "form-builder__actions" },
    });
    var __VLS_62 = {};
}
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['form-builder']} */ ;
/** @type {__VLS_StyleScopedClasses['form-builder__control']} */ ;
/** @type {__VLS_StyleScopedClasses['form-builder__control']} */ ;
/** @type {__VLS_StyleScopedClasses['form-builder__control']} */ ;
/** @type {__VLS_StyleScopedClasses['form-builder__control']} */ ;
/** @type {__VLS_StyleScopedClasses['form-builder__control']} */ ;
/** @type {__VLS_StyleScopedClasses['form-builder__control']} */ ;
/** @type {__VLS_StyleScopedClasses['form-builder__actions']} */ ;
// @ts-ignore
var __VLS_5 = __VLS_4, __VLS_20 = __VLS_19, __VLS_21 = __VLS_18, __VLS_63 = __VLS_62;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            formRef: formRef,
            attrs: attrs,
            defaultSpan: defaultSpan,
            visibleFields: visibleFields,
            resolvePlaceholder: resolvePlaceholder,
        };
    },
    __typeProps: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {
            ...__VLS_exposed,
        };
    },
    __typeProps: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
