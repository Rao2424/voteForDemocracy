import { computed, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { createAdminAnnouncement, fetchAdminAnnouncementDetail, publishAdminAnnouncement, updateAdminAnnouncement, } from '@/api/admin';
const route = useRoute();
const router = useRouter();
const formRef = ref();
const submitting = ref(false);
const loadedNotice = ref(null);
const isCreate = computed(() => route.path.includes('/create'));
const form = reactive({ title: '', content: '' });
const rules = {
    title: [{ required: true, message: '请输入公告标题', trigger: 'blur' }],
    content: [{ required: true, message: '请输入公告正文', trigger: 'blur' }],
};
const pageTitle = computed(() => (isCreate.value ? '发布公告' : '编辑公告'));
function resetForm() {
    if (isCreate.value || !loadedNotice.value) {
        form.title = '';
        form.content = '';
        formRef.value?.clearValidate();
        return;
    }
    form.title = loadedNotice.value.title;
    form.content = loadedNotice.value.content;
    formRef.value?.clearValidate();
}
function goBack() {
    router.push('/admin/notice/list');
}
function buildPayload(status) {
    return {
        title: form.title.trim(),
        content: form.content.trim(),
        status,
    };
}
async function handleSubmit(mode) {
    const valid = await formRef.value?.validate().catch(() => false);
    if (!valid) {
        return;
    }
    submitting.value = mode;
    try {
        const targetStatus = 0;
        if (isCreate.value) {
            const created = await createAdminAnnouncement(buildPayload(targetStatus));
            loadedNotice.value = created;
            if (mode === 'publish') {
                await publishAdminAnnouncement(created.id);
                ElMessage.success('公告已发布');
            }
            else {
                ElMessage.success('公告已保存为草稿');
            }
            await router.replace('/admin/notice/list');
            return;
        }
        const id = loadedNotice.value?.id ?? Number(route.params.id);
        const updated = await updateAdminAnnouncement(id, buildPayload(targetStatus));
        loadedNotice.value = updated;
        if (mode === 'publish') {
            await publishAdminAnnouncement(id);
            ElMessage.success('公告已更新并发布');
        }
        else {
            ElMessage.success('公告已保存');
        }
        await router.replace('/admin/notice/list');
    }
    finally {
        submitting.value = false;
    }
}
async function loadDetail() {
    if (isCreate.value) {
        loadedNotice.value = null;
        return;
    }
    const id = Number(route.params.id);
    if (!Number.isFinite(id)) {
        return;
    }
    const detail = await fetchAdminAnnouncementDetail(id);
    loadedNotice.value = detail;
    form.title = detail.title;
    form.content = detail.content;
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
var __VLS_7;
var __VLS_3;
const __VLS_16 = {}.ElForm;
/** @type {[typeof __VLS_components.ElForm, typeof __VLS_components.elForm, typeof __VLS_components.ElForm, typeof __VLS_components.elForm, ]} */ ;
// @ts-ignore
const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
    ref: "formRef",
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    labelPosition: "top",
    ...{ class: "admin-form" },
}));
const __VLS_18 = __VLS_17({
    ref: "formRef",
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    labelPosition: "top",
    ...{ class: "admin-form" },
}, ...__VLS_functionalComponentArgsRest(__VLS_17));
/** @type {typeof __VLS_ctx.formRef} */ ;
var __VLS_20 = {};
__VLS_19.slots.default;
const __VLS_22 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_23 = __VLS_asFunctionalComponent(__VLS_22, new __VLS_22({
    shadow: "never",
    ...{ class: "card-surface" },
}));
const __VLS_24 = __VLS_23({
    shadow: "never",
    ...{ class: "card-surface" },
}, ...__VLS_functionalComponentArgsRest(__VLS_23));
__VLS_25.slots.default;
{
    const { header: __VLS_thisSlot } = __VLS_25.slots;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
}
const __VLS_26 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_27 = __VLS_asFunctionalComponent(__VLS_26, new __VLS_26({
    label: "标题",
    prop: "title",
}));
const __VLS_28 = __VLS_27({
    label: "标题",
    prop: "title",
}, ...__VLS_functionalComponentArgsRest(__VLS_27));
__VLS_29.slots.default;
const __VLS_30 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_31 = __VLS_asFunctionalComponent(__VLS_30, new __VLS_30({
    modelValue: (__VLS_ctx.form.title),
    placeholder: "请输入公告标题",
    maxlength: "200",
    showWordLimit: true,
}));
const __VLS_32 = __VLS_31({
    modelValue: (__VLS_ctx.form.title),
    placeholder: "请输入公告标题",
    maxlength: "200",
    showWordLimit: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_31));
var __VLS_29;
const __VLS_34 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    label: "正文",
    prop: "content",
}));
const __VLS_36 = __VLS_35({
    label: "正文",
    prop: "content",
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
__VLS_37.slots.default;
const __VLS_38 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_39 = __VLS_asFunctionalComponent(__VLS_38, new __VLS_38({
    modelValue: (__VLS_ctx.form.content),
    type: "textarea",
    rows: (10),
    placeholder: "请输入公告正文内容",
    maxlength: "5000",
    showWordLimit: true,
}));
const __VLS_40 = __VLS_39({
    modelValue: (__VLS_ctx.form.content),
    type: "textarea",
    rows: (10),
    placeholder: "请输入公告正文内容",
    maxlength: "5000",
    showWordLimit: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_39));
var __VLS_37;
var __VLS_25;
const __VLS_42 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_43 = __VLS_asFunctionalComponent(__VLS_42, new __VLS_42({
    shadow: "never",
    ...{ class: "card-surface" },
}));
const __VLS_44 = __VLS_43({
    shadow: "never",
    ...{ class: "card-surface" },
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
__VLS_45.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-actions" },
});
const __VLS_46 = {}.ElSpace;
/** @type {[typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, ]} */ ;
// @ts-ignore
const __VLS_47 = __VLS_asFunctionalComponent(__VLS_46, new __VLS_46({
    wrap: true,
}));
const __VLS_48 = __VLS_47({
    wrap: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_47));
__VLS_49.slots.default;
const __VLS_50 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_51 = __VLS_asFunctionalComponent(__VLS_50, new __VLS_50({
    ...{ 'onClick': {} },
    type: "primary",
    loading: (__VLS_ctx.submitting === 'save'),
}));
const __VLS_52 = __VLS_51({
    ...{ 'onClick': {} },
    type: "primary",
    loading: (__VLS_ctx.submitting === 'save'),
}, ...__VLS_functionalComponentArgsRest(__VLS_51));
let __VLS_54;
let __VLS_55;
let __VLS_56;
const __VLS_57 = {
    onClick: (...[$event]) => {
        __VLS_ctx.handleSubmit('save');
    }
};
__VLS_53.slots.default;
(__VLS_ctx.isCreate ? '保存草稿' : '保存修改');
var __VLS_53;
const __VLS_58 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_59 = __VLS_asFunctionalComponent(__VLS_58, new __VLS_58({
    ...{ 'onClick': {} },
    type: "success",
    loading: (__VLS_ctx.submitting === 'publish'),
}));
const __VLS_60 = __VLS_59({
    ...{ 'onClick': {} },
    type: "success",
    loading: (__VLS_ctx.submitting === 'publish'),
}, ...__VLS_functionalComponentArgsRest(__VLS_59));
let __VLS_62;
let __VLS_63;
let __VLS_64;
const __VLS_65 = {
    onClick: (...[$event]) => {
        __VLS_ctx.handleSubmit('publish');
    }
};
__VLS_61.slots.default;
(__VLS_ctx.isCreate ? '保存并发布' : '更新并发布');
var __VLS_61;
const __VLS_66 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
    ...{ 'onClick': {} },
}));
const __VLS_68 = __VLS_67({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
let __VLS_70;
let __VLS_71;
let __VLS_72;
const __VLS_73 = {
    onClick: (__VLS_ctx.resetForm)
};
__VLS_69.slots.default;
var __VLS_69;
var __VLS_49;
var __VLS_45;
var __VLS_19;
/** @type {__VLS_StyleScopedClasses['admin-page']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-form']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-actions']} */ ;
// @ts-ignore
var __VLS_21 = __VLS_20;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            formRef: formRef,
            submitting: submitting,
            isCreate: isCreate,
            form: form,
            rules: rules,
            pageTitle: pageTitle,
            resetForm: resetForm,
            goBack: goBack,
            handleSubmit: handleSubmit,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
