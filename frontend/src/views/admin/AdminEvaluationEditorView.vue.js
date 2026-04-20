import { computed, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { createAdminPoll, fetchAdminPollDetail, publishAdminPoll, updateAdminPoll, } from '@/api/admin';
import { createPollOption } from '@/utils/poll';
const route = useRoute();
const router = useRouter();
const formRef = ref();
const submitting = ref(false);
const loadedPoll = ref(null);
const isCreate = computed(() => route.path.includes('/create'));
const pollTypeOptions = [
    { label: '单选', value: 1 },
    { label: '多选', value: 2 },
    { label: '评分', value: 3 },
];
const switchStatusOptions = [
    { label: '启用', value: 1 },
    { label: '禁用', value: 0 },
];
const rules = {
    title: [{ required: true, message: '请输入测评标题', trigger: 'blur' }],
    pollType: [{ required: true, message: '请选择测评类型', trigger: 'change' }],
};
function createOption(order) {
    const template = createPollOption(order);
    return {
        key: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        optionName: template.optionName,
        optionDesc: template.optionDesc ?? '',
        sortOrder: template.sortOrder ?? order,
        status: template.status ?? 1,
    };
}
function createEmptyForm() {
    return {
        title: '',
        description: '',
        pollType: 1,
        anonymous: true,
        startTime: null,
        endTime: null,
        sortOrder: 0,
        options: [createOption(1), createOption(2)],
    };
}
const form = reactive(createEmptyForm());
const pageTitle = computed(() => (isCreate.value ? '新建测评' : '编辑测评'));
function applyDetail(detail) {
    loadedPoll.value = detail;
    form.title = detail.title;
    form.description = detail.description ?? '';
    form.pollType = detail.pollType;
    form.anonymous = detail.anonymous;
    form.startTime = detail.startTime;
    form.endTime = detail.endTime;
    form.sortOrder = detail.sortOrder ?? 0;
    form.options = (detail.options?.length ? detail.options : []).map((item, index) => ({
        key: `${item.id}-${index}`,
        optionName: item.optionName,
        optionDesc: item.optionDesc ?? '',
        sortOrder: item.sortOrder ?? index + 1,
        status: (item.status ?? 1),
    }));
    if (form.options.length === 0) {
        form.options = [createOption(1), createOption(2)];
    }
}
function resetForm() {
    const snapshot = isCreate.value || !loadedPoll.value ? createEmptyForm() : null;
    if (snapshot) {
        Object.assign(form, snapshot);
        return;
    }
    applyDetail(loadedPoll.value);
}
function goBack() {
    router.push('/admin/evaluation/list');
}
function goDetail() {
    if (loadedPoll.value?.id) {
        router.push(`/admin/evaluation/detail/${loadedPoll.value.id}`);
    }
}
function buildPayload() {
    const options = form.options
        .map((item, index) => ({
        optionName: item.optionName.trim(),
        optionDesc: item.optionDesc.trim() || null,
        sortOrder: item.sortOrder ?? index + 1,
        status: item.status,
    }))
        .filter((item) => item.optionName.length > 0);
    if (options.length < 2) {
        ElMessage.warning('请至少保留两个有效选项');
        return null;
    }
    return {
        title: form.title.trim(),
        description: form.description.trim() || null,
        pollType: form.pollType,
        anonymous: form.anonymous,
        startTime: form.startTime,
        endTime: form.endTime,
        sortOrder: form.sortOrder ?? 0,
        options,
    };
}
function getSaveAction() {
    if (isCreate.value) {
        return createAdminPoll;
    }
    return (payload) => updateAdminPoll(loadedPoll.value?.id ?? Number(route.params.id), payload);
}
function getPublishAction() {
    if (isCreate.value) {
        return async (payload) => {
            const created = await createAdminPoll(payload);
            return publishAdminPoll(created.id, payload);
        };
    }
    return (payload) => publishAdminPoll(loadedPoll.value?.id ?? Number(route.params.id), payload);
}
async function handleSubmit(mode) {
    const valid = await formRef.value?.validate().catch(() => false);
    if (!valid) {
        return;
    }
    const payload = buildPayload();
    if (!payload) {
        return;
    }
    submitting.value = mode;
    try {
        const action = mode === 'publish' ? getPublishAction() : getSaveAction();
        const result = await action(payload);
        loadedPoll.value = result;
        ElMessage.success(mode === 'publish' ? '测评已发布' : '测评已保存');
        await router.replace(`/admin/evaluation/detail/${result.id}`);
    }
    finally {
        submitting.value = false;
    }
}
function addOption() {
    form.options.push(createOption(form.options.length + 1));
}
function removeOption(index) {
    if (form.options.length <= 1) {
        return;
    }
    form.options.splice(index, 1);
}
async function loadDetail() {
    if (isCreate.value) {
        loadedPoll.value = null;
        return;
    }
    const id = Number(route.params.id);
    if (!Number.isFinite(id)) {
        return;
    }
    const detail = await fetchAdminPollDetail(id);
    applyDetail(detail);
}
watch(() => route.path, () => {
    void loadDetail();
}, { immediate: true });
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-option-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-option__title']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-form__grid']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-form__grid--option']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-actions']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-page" },
});
const __VLS_0 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    shadow: "never",
    ...{ class: "card-surface" },
}));
const __VLS_2 = __VLS_1({
    shadow: "never",
    ...{ class: "card-surface" },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-section-head" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "admin-section-head__eyebrow" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({});
(__VLS_ctx.pageTitle);
const __VLS_4 = {}.ElSpace;
/** @type {[typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, ]} */ ;
// @ts-ignore
const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
    wrap: true,
}));
const __VLS_6 = __VLS_5({
    wrap: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_5));
__VLS_7.slots.default;
const __VLS_8 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
    ...{ 'onClick': {} },
}));
const __VLS_10 = __VLS_9({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_9));
let __VLS_12;
let __VLS_13;
let __VLS_14;
const __VLS_15 = {
    onClick: (__VLS_ctx.goBack)
};
__VLS_11.slots.default;
var __VLS_11;
if (!__VLS_ctx.isCreate) {
    const __VLS_16 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        ...{ 'onClick': {} },
        plain: true,
    }));
    const __VLS_18 = __VLS_17({
        ...{ 'onClick': {} },
        plain: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    let __VLS_20;
    let __VLS_21;
    let __VLS_22;
    const __VLS_23 = {
        onClick: (__VLS_ctx.goDetail)
    };
    __VLS_19.slots.default;
    var __VLS_19;
}
var __VLS_7;
var __VLS_3;
const __VLS_24 = {}.ElForm;
/** @type {[typeof __VLS_components.ElForm, typeof __VLS_components.elForm, typeof __VLS_components.ElForm, typeof __VLS_components.elForm, ]} */ ;
// @ts-ignore
const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
    ref: "formRef",
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    labelPosition: "top",
    ...{ class: "admin-form" },
}));
const __VLS_26 = __VLS_25({
    ref: "formRef",
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    labelPosition: "top",
    ...{ class: "admin-form" },
}, ...__VLS_functionalComponentArgsRest(__VLS_25));
/** @type {typeof __VLS_ctx.formRef} */ ;
var __VLS_28 = {};
__VLS_27.slots.default;
const __VLS_30 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_31 = __VLS_asFunctionalComponent(__VLS_30, new __VLS_30({
    shadow: "never",
    ...{ class: "card-surface" },
}));
const __VLS_32 = __VLS_31({
    shadow: "never",
    ...{ class: "card-surface" },
}, ...__VLS_functionalComponentArgsRest(__VLS_31));
__VLS_33.slots.default;
{
    const { header: __VLS_thisSlot } = __VLS_33.slots;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-form__grid" },
});
const __VLS_34 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    label: "标题",
    prop: "title",
}));
const __VLS_36 = __VLS_35({
    label: "标题",
    prop: "title",
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
__VLS_37.slots.default;
const __VLS_38 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_39 = __VLS_asFunctionalComponent(__VLS_38, new __VLS_38({
    modelValue: (__VLS_ctx.form.title),
    placeholder: "请输入测评标题",
    maxlength: "120",
    showWordLimit: true,
}));
const __VLS_40 = __VLS_39({
    modelValue: (__VLS_ctx.form.title),
    placeholder: "请输入测评标题",
    maxlength: "120",
    showWordLimit: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_39));
var __VLS_37;
const __VLS_42 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_43 = __VLS_asFunctionalComponent(__VLS_42, new __VLS_42({
    label: "测评类型",
    prop: "pollType",
}));
const __VLS_44 = __VLS_43({
    label: "测评类型",
    prop: "pollType",
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
__VLS_45.slots.default;
const __VLS_46 = {}.ElSelect;
/** @type {[typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, ]} */ ;
// @ts-ignore
const __VLS_47 = __VLS_asFunctionalComponent(__VLS_46, new __VLS_46({
    modelValue: (__VLS_ctx.form.pollType),
    ...{ style: {} },
}));
const __VLS_48 = __VLS_47({
    modelValue: (__VLS_ctx.form.pollType),
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_47));
__VLS_49.slots.default;
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.pollTypeOptions))) {
    const __VLS_50 = {}.ElOption;
    /** @type {[typeof __VLS_components.ElOption, typeof __VLS_components.elOption, ]} */ ;
    // @ts-ignore
    const __VLS_51 = __VLS_asFunctionalComponent(__VLS_50, new __VLS_50({
        key: (item.value),
        label: (item.label),
        value: (item.value),
    }));
    const __VLS_52 = __VLS_51({
        key: (item.value),
        label: (item.label),
        value: (item.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_51));
}
var __VLS_49;
var __VLS_45;
const __VLS_54 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_55 = __VLS_asFunctionalComponent(__VLS_54, new __VLS_54({
    label: "匿名投票",
    prop: "anonymous",
}));
const __VLS_56 = __VLS_55({
    label: "匿名投票",
    prop: "anonymous",
}, ...__VLS_functionalComponentArgsRest(__VLS_55));
__VLS_57.slots.default;
const __VLS_58 = {}.ElSwitch;
/** @type {[typeof __VLS_components.ElSwitch, typeof __VLS_components.elSwitch, ]} */ ;
// @ts-ignore
const __VLS_59 = __VLS_asFunctionalComponent(__VLS_58, new __VLS_58({
    modelValue: (__VLS_ctx.form.anonymous),
}));
const __VLS_60 = __VLS_59({
    modelValue: (__VLS_ctx.form.anonymous),
}, ...__VLS_functionalComponentArgsRest(__VLS_59));
var __VLS_57;
const __VLS_62 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_63 = __VLS_asFunctionalComponent(__VLS_62, new __VLS_62({
    label: "排序权重",
    prop: "sortOrder",
}));
const __VLS_64 = __VLS_63({
    label: "排序权重",
    prop: "sortOrder",
}, ...__VLS_functionalComponentArgsRest(__VLS_63));
__VLS_65.slots.default;
const __VLS_66 = {}.ElInputNumber;
/** @type {[typeof __VLS_components.ElInputNumber, typeof __VLS_components.elInputNumber, ]} */ ;
// @ts-ignore
const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
    modelValue: (__VLS_ctx.form.sortOrder),
    min: (0),
    max: (9999),
    controlsPosition: "right",
    ...{ style: {} },
}));
const __VLS_68 = __VLS_67({
    modelValue: (__VLS_ctx.form.sortOrder),
    min: (0),
    max: (9999),
    controlsPosition: "right",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
var __VLS_65;
const __VLS_70 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_71 = __VLS_asFunctionalComponent(__VLS_70, new __VLS_70({
    label: "开始时间",
    prop: "startTime",
}));
const __VLS_72 = __VLS_71({
    label: "开始时间",
    prop: "startTime",
}, ...__VLS_functionalComponentArgsRest(__VLS_71));
__VLS_73.slots.default;
const __VLS_74 = {}.ElDatePicker;
/** @type {[typeof __VLS_components.ElDatePicker, typeof __VLS_components.elDatePicker, ]} */ ;
// @ts-ignore
const __VLS_75 = __VLS_asFunctionalComponent(__VLS_74, new __VLS_74({
    modelValue: (__VLS_ctx.form.startTime),
    type: "datetime",
    format: "YYYY-MM-DD HH:mm:ss",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
    placeholder: "请选择开始时间",
    ...{ style: {} },
}));
const __VLS_76 = __VLS_75({
    modelValue: (__VLS_ctx.form.startTime),
    type: "datetime",
    format: "YYYY-MM-DD HH:mm:ss",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
    placeholder: "请选择开始时间",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_75));
var __VLS_73;
const __VLS_78 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_79 = __VLS_asFunctionalComponent(__VLS_78, new __VLS_78({
    label: "结束时间",
    prop: "endTime",
}));
const __VLS_80 = __VLS_79({
    label: "结束时间",
    prop: "endTime",
}, ...__VLS_functionalComponentArgsRest(__VLS_79));
__VLS_81.slots.default;
const __VLS_82 = {}.ElDatePicker;
/** @type {[typeof __VLS_components.ElDatePicker, typeof __VLS_components.elDatePicker, ]} */ ;
// @ts-ignore
const __VLS_83 = __VLS_asFunctionalComponent(__VLS_82, new __VLS_82({
    modelValue: (__VLS_ctx.form.endTime),
    type: "datetime",
    format: "YYYY-MM-DD HH:mm:ss",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
    placeholder: "请选择结束时间",
    ...{ style: {} },
}));
const __VLS_84 = __VLS_83({
    modelValue: (__VLS_ctx.form.endTime),
    type: "datetime",
    format: "YYYY-MM-DD HH:mm:ss",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
    placeholder: "请选择结束时间",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_83));
var __VLS_81;
const __VLS_86 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_87 = __VLS_asFunctionalComponent(__VLS_86, new __VLS_86({
    label: "描述",
    prop: "description",
}));
const __VLS_88 = __VLS_87({
    label: "描述",
    prop: "description",
}, ...__VLS_functionalComponentArgsRest(__VLS_87));
__VLS_89.slots.default;
const __VLS_90 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_91 = __VLS_asFunctionalComponent(__VLS_90, new __VLS_90({
    modelValue: (__VLS_ctx.form.description),
    type: "textarea",
    rows: (4),
    placeholder: "请输入测评说明",
    maxlength: "500",
    showWordLimit: true,
}));
const __VLS_92 = __VLS_91({
    modelValue: (__VLS_ctx.form.description),
    type: "textarea",
    rows: (4),
    placeholder: "请输入测评说明",
    maxlength: "500",
    showWordLimit: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_91));
var __VLS_89;
var __VLS_33;
const __VLS_94 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_95 = __VLS_asFunctionalComponent(__VLS_94, new __VLS_94({
    shadow: "never",
    ...{ class: "card-surface" },
}));
const __VLS_96 = __VLS_95({
    shadow: "never",
    ...{ class: "card-surface" },
}, ...__VLS_functionalComponentArgsRest(__VLS_95));
__VLS_97.slots.default;
{
    const { header: __VLS_thisSlot } = __VLS_97.slots;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "admin-option-head" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    const __VLS_98 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_99 = __VLS_asFunctionalComponent(__VLS_98, new __VLS_98({
        ...{ 'onClick': {} },
        plain: true,
    }));
    const __VLS_100 = __VLS_99({
        ...{ 'onClick': {} },
        plain: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_99));
    let __VLS_102;
    let __VLS_103;
    let __VLS_104;
    const __VLS_105 = {
        onClick: (__VLS_ctx.addOption)
    };
    __VLS_101.slots.default;
    var __VLS_101;
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-option-list" },
});
for (const [option, index] of __VLS_getVForSourceType((__VLS_ctx.form.options))) {
    const __VLS_106 = {}.ElCard;
    /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
    // @ts-ignore
    const __VLS_107 = __VLS_asFunctionalComponent(__VLS_106, new __VLS_106({
        key: (option.key),
        shadow: "never",
        ...{ class: "admin-option" },
    }));
    const __VLS_108 = __VLS_107({
        key: (option.key),
        shadow: "never",
        ...{ class: "admin-option" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_107));
    __VLS_109.slots.default;
    {
        const { header: __VLS_thisSlot } = __VLS_109.slots;
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "admin-option__title" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
        (index + 1);
        if (__VLS_ctx.form.options.length > 1) {
            const __VLS_110 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_111 = __VLS_asFunctionalComponent(__VLS_110, new __VLS_110({
                ...{ 'onClick': {} },
                text: true,
                type: "danger",
            }));
            const __VLS_112 = __VLS_111({
                ...{ 'onClick': {} },
                text: true,
                type: "danger",
            }, ...__VLS_functionalComponentArgsRest(__VLS_111));
            let __VLS_114;
            let __VLS_115;
            let __VLS_116;
            const __VLS_117 = {
                onClick: (...[$event]) => {
                    if (!(__VLS_ctx.form.options.length > 1))
                        return;
                    __VLS_ctx.removeOption(index);
                }
            };
            __VLS_113.slots.default;
            var __VLS_113;
        }
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "admin-form__grid admin-form__grid--option" },
    });
    const __VLS_118 = {}.ElFormItem;
    /** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    const __VLS_119 = __VLS_asFunctionalComponent(__VLS_118, new __VLS_118({
        label: "选项名称",
        prop: (`options.${index}.optionName`),
        rules: ([{ required: true, message: '请输入选项名称', trigger: 'blur' }]),
    }));
    const __VLS_120 = __VLS_119({
        label: "选项名称",
        prop: (`options.${index}.optionName`),
        rules: ([{ required: true, message: '请输入选项名称', trigger: 'blur' }]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_119));
    __VLS_121.slots.default;
    const __VLS_122 = {}.ElInput;
    /** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
    // @ts-ignore
    const __VLS_123 = __VLS_asFunctionalComponent(__VLS_122, new __VLS_122({
        modelValue: (option.optionName),
        placeholder: "请输入选项名称",
        maxlength: "120",
        showWordLimit: true,
    }));
    const __VLS_124 = __VLS_123({
        modelValue: (option.optionName),
        placeholder: "请输入选项名称",
        maxlength: "120",
        showWordLimit: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_123));
    var __VLS_121;
    const __VLS_126 = {}.ElFormItem;
    /** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    const __VLS_127 = __VLS_asFunctionalComponent(__VLS_126, new __VLS_126({
        label: "排序",
        prop: (`options.${index}.sortOrder`),
    }));
    const __VLS_128 = __VLS_127({
        label: "排序",
        prop: (`options.${index}.sortOrder`),
    }, ...__VLS_functionalComponentArgsRest(__VLS_127));
    __VLS_129.slots.default;
    const __VLS_130 = {}.ElInputNumber;
    /** @type {[typeof __VLS_components.ElInputNumber, typeof __VLS_components.elInputNumber, ]} */ ;
    // @ts-ignore
    const __VLS_131 = __VLS_asFunctionalComponent(__VLS_130, new __VLS_130({
        modelValue: (option.sortOrder),
        min: (1),
        max: (9999),
        controlsPosition: "right",
        ...{ style: {} },
    }));
    const __VLS_132 = __VLS_131({
        modelValue: (option.sortOrder),
        min: (1),
        max: (9999),
        controlsPosition: "right",
        ...{ style: {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_131));
    var __VLS_129;
    const __VLS_134 = {}.ElFormItem;
    /** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    const __VLS_135 = __VLS_asFunctionalComponent(__VLS_134, new __VLS_134({
        label: "状态",
        prop: (`options.${index}.status`),
    }));
    const __VLS_136 = __VLS_135({
        label: "状态",
        prop: (`options.${index}.status`),
    }, ...__VLS_functionalComponentArgsRest(__VLS_135));
    __VLS_137.slots.default;
    const __VLS_138 = {}.ElSelect;
    /** @type {[typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, ]} */ ;
    // @ts-ignore
    const __VLS_139 = __VLS_asFunctionalComponent(__VLS_138, new __VLS_138({
        modelValue: (option.status),
        ...{ style: {} },
    }));
    const __VLS_140 = __VLS_139({
        modelValue: (option.status),
        ...{ style: {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_139));
    __VLS_141.slots.default;
    for (const [item] of __VLS_getVForSourceType((__VLS_ctx.switchStatusOptions))) {
        const __VLS_142 = {}.ElOption;
        /** @type {[typeof __VLS_components.ElOption, typeof __VLS_components.elOption, ]} */ ;
        // @ts-ignore
        const __VLS_143 = __VLS_asFunctionalComponent(__VLS_142, new __VLS_142({
            key: (item.value),
            label: (item.label),
            value: (item.value),
        }));
        const __VLS_144 = __VLS_143({
            key: (item.value),
            label: (item.label),
            value: (item.value),
        }, ...__VLS_functionalComponentArgsRest(__VLS_143));
    }
    var __VLS_141;
    var __VLS_137;
    const __VLS_146 = {}.ElFormItem;
    /** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    const __VLS_147 = __VLS_asFunctionalComponent(__VLS_146, new __VLS_146({
        label: "选项说明",
        prop: (`options.${index}.optionDesc`),
    }));
    const __VLS_148 = __VLS_147({
        label: "选项说明",
        prop: (`options.${index}.optionDesc`),
    }, ...__VLS_functionalComponentArgsRest(__VLS_147));
    __VLS_149.slots.default;
    const __VLS_150 = {}.ElInput;
    /** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
    // @ts-ignore
    const __VLS_151 = __VLS_asFunctionalComponent(__VLS_150, new __VLS_150({
        modelValue: (option.optionDesc),
        type: "textarea",
        rows: (3),
        placeholder: "请输入选项说明",
        maxlength: "300",
        showWordLimit: true,
    }));
    const __VLS_152 = __VLS_151({
        modelValue: (option.optionDesc),
        type: "textarea",
        rows: (3),
        placeholder: "请输入选项说明",
        maxlength: "300",
        showWordLimit: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_151));
    var __VLS_149;
    var __VLS_109;
}
var __VLS_97;
const __VLS_154 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_155 = __VLS_asFunctionalComponent(__VLS_154, new __VLS_154({
    shadow: "never",
    ...{ class: "card-surface" },
}));
const __VLS_156 = __VLS_155({
    shadow: "never",
    ...{ class: "card-surface" },
}, ...__VLS_functionalComponentArgsRest(__VLS_155));
__VLS_157.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-actions" },
});
const __VLS_158 = {}.ElSpace;
/** @type {[typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, ]} */ ;
// @ts-ignore
const __VLS_159 = __VLS_asFunctionalComponent(__VLS_158, new __VLS_158({
    wrap: true,
}));
const __VLS_160 = __VLS_159({
    wrap: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_159));
__VLS_161.slots.default;
const __VLS_162 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_163 = __VLS_asFunctionalComponent(__VLS_162, new __VLS_162({
    ...{ 'onClick': {} },
    loading: (__VLS_ctx.submitting === 'save'),
    type: "primary",
}));
const __VLS_164 = __VLS_163({
    ...{ 'onClick': {} },
    loading: (__VLS_ctx.submitting === 'save'),
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_163));
let __VLS_166;
let __VLS_167;
let __VLS_168;
const __VLS_169 = {
    onClick: (...[$event]) => {
        __VLS_ctx.handleSubmit('save');
    }
};
__VLS_165.slots.default;
(__VLS_ctx.isCreate ? '保存草稿' : '保存修改');
var __VLS_165;
const __VLS_170 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_171 = __VLS_asFunctionalComponent(__VLS_170, new __VLS_170({
    ...{ 'onClick': {} },
    loading: (__VLS_ctx.submitting === 'publish'),
    type: "success",
}));
const __VLS_172 = __VLS_171({
    ...{ 'onClick': {} },
    loading: (__VLS_ctx.submitting === 'publish'),
    type: "success",
}, ...__VLS_functionalComponentArgsRest(__VLS_171));
let __VLS_174;
let __VLS_175;
let __VLS_176;
const __VLS_177 = {
    onClick: (...[$event]) => {
        __VLS_ctx.handleSubmit('publish');
    }
};
__VLS_173.slots.default;
(__VLS_ctx.isCreate ? '保存并发布' : '更新并发布');
var __VLS_173;
const __VLS_178 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_179 = __VLS_asFunctionalComponent(__VLS_178, new __VLS_178({
    ...{ 'onClick': {} },
}));
const __VLS_180 = __VLS_179({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_179));
let __VLS_182;
let __VLS_183;
let __VLS_184;
const __VLS_185 = {
    onClick: (__VLS_ctx.resetForm)
};
__VLS_181.slots.default;
var __VLS_181;
var __VLS_161;
var __VLS_157;
var __VLS_27;
/** @type {__VLS_StyleScopedClasses['admin-page']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-form']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-form__grid']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-option-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-option-list']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-option']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-option__title']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-form__grid']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-form__grid--option']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-actions']} */ ;
// @ts-ignore
var __VLS_29 = __VLS_28;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            formRef: formRef,
            submitting: submitting,
            isCreate: isCreate,
            pollTypeOptions: pollTypeOptions,
            switchStatusOptions: switchStatusOptions,
            rules: rules,
            form: form,
            pageTitle: pageTitle,
            resetForm: resetForm,
            goBack: goBack,
            goDetail: goDetail,
            handleSubmit: handleSubmit,
            addOption: addOption,
            removeOption: removeOption,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
