import { computed, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { createAdminUser, fetchAdminUserDetail, updateAdminUser } from '@/api/admin';
const roleOptions = [
    { id: 1, label: '管理员' },
    { id: 2, label: '普通用户' },
];
const route = useRoute();
const router = useRouter();
const formRef = ref();
const submitting = ref(false);
const loadedUser = ref(null);
const isCreate = computed(() => route.path.includes('/create'));
const form = reactive(createEmptyForm());
const rules = {
    username: [
        {
            validator: (_rule, value, callback) => {
                if (!isCreate.value) {
                    callback();
                    return;
                }
                if (!value.trim()) {
                    callback(new Error('请输入用户名'));
                    return;
                }
                callback();
            },
            trigger: 'blur',
        },
    ],
    password: [
        {
            validator: (_rule, value, callback) => {
                const trimmed = value.trim();
                if (isCreate.value && !trimmed) {
                    callback(new Error('请输入初始密码'));
                    return;
                }
                if (trimmed && (trimmed.length < 6 || trimmed.length > 64)) {
                    callback(new Error('密码长度需为 6-64 位'));
                    return;
                }
                callback();
            },
            trigger: 'blur',
        },
    ],
    email: [{ type: 'email', message: '请输入正确的邮箱格式', trigger: ['blur', 'change'] }],
};
const pageTitle = computed(() => (isCreate.value ? '新建后台用户' : '编辑后台用户'));
function createEmptyForm() {
    return {
        username: '',
        password: '',
        realName: '',
        phone: '',
        email: '',
        avatarUrl: '',
        status: 1,
        roleIds: [2],
    };
}
function applyDetail(detail) {
    loadedUser.value = detail;
    form.username = detail.username;
    form.password = '';
    form.realName = detail.realName ?? '';
    form.phone = detail.phone ?? '';
    form.email = detail.email ?? '';
    form.avatarUrl = detail.avatarUrl ?? '';
    form.status = (detail.status ?? 1);
    form.roleIds = [...detail.roleIds];
}
function resetForm() {
    if (isCreate.value || !loadedUser.value) {
        Object.assign(form, createEmptyForm());
        return;
    }
    applyDetail(loadedUser.value);
}
function goBack() {
    router.push('/admin/user/list');
}
function buildCreatePayload() {
    return {
        username: form.username.trim(),
        password: form.password.trim(),
        realName: form.realName.trim() || null,
        phone: form.phone.trim() || null,
        email: form.email.trim() || null,
        avatarUrl: form.avatarUrl.trim() || null,
        status: form.status,
        roleIds: [...form.roleIds],
    };
}
function buildUpdatePayload() {
    return {
        realName: form.realName.trim() || null,
        phone: form.phone.trim() || null,
        email: form.email.trim() || null,
        avatarUrl: form.avatarUrl.trim() || null,
        status: form.status,
        password: form.password.trim() || null,
        roleIds: [...form.roleIds],
    };
}
async function handleSubmit() {
    const valid = await formRef.value?.validate().catch(() => false);
    if (!valid) {
        return;
    }
    submitting.value = true;
    try {
        if (isCreate.value) {
            await createAdminUser(buildCreatePayload());
            ElMessage.success('用户已创建');
        }
        else {
            const id = Number(route.params.id);
            await updateAdminUser(id, buildUpdatePayload());
            ElMessage.success('用户已更新');
        }
        await router.push('/admin/user/list');
    }
    finally {
        submitting.value = false;
    }
}
async function loadDetail() {
    if (isCreate.value) {
        loadedUser.value = null;
        Object.assign(form, createEmptyForm());
        return;
    }
    const id = Number(route.params.id);
    if (!Number.isFinite(id)) {
        return;
    }
    const detail = await fetchAdminUserDetail(id);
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
/** @type {__VLS_StyleScopedClasses['admin-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-form__grid']} */ ;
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
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-form__grid" },
});
if (__VLS_ctx.isCreate) {
    const __VLS_26 = {}.ElFormItem;
    /** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    const __VLS_27 = __VLS_asFunctionalComponent(__VLS_26, new __VLS_26({
        label: "用户名",
        prop: "username",
    }));
    const __VLS_28 = __VLS_27({
        label: "用户名",
        prop: "username",
    }, ...__VLS_functionalComponentArgsRest(__VLS_27));
    __VLS_29.slots.default;
    const __VLS_30 = {}.ElInput;
    /** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
    // @ts-ignore
    const __VLS_31 = __VLS_asFunctionalComponent(__VLS_30, new __VLS_30({
        modelValue: (__VLS_ctx.form.username),
        placeholder: "请输入登录用户名",
        maxlength: "64",
    }));
    const __VLS_32 = __VLS_31({
        modelValue: (__VLS_ctx.form.username),
        placeholder: "请输入登录用户名",
        maxlength: "64",
    }, ...__VLS_functionalComponentArgsRest(__VLS_31));
    var __VLS_29;
}
const __VLS_34 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    label: (__VLS_ctx.isCreate ? '初始密码' : '重置密码'),
    prop: "password",
}));
const __VLS_36 = __VLS_35({
    label: (__VLS_ctx.isCreate ? '初始密码' : '重置密码'),
    prop: "password",
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
__VLS_37.slots.default;
const __VLS_38 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_39 = __VLS_asFunctionalComponent(__VLS_38, new __VLS_38({
    modelValue: (__VLS_ctx.form.password),
    type: "password",
    showPassword: true,
    placeholder: (__VLS_ctx.isCreate ? '请输入 6-64 位密码' : '留空则不修改密码'),
    maxlength: "64",
}));
const __VLS_40 = __VLS_39({
    modelValue: (__VLS_ctx.form.password),
    type: "password",
    showPassword: true,
    placeholder: (__VLS_ctx.isCreate ? '请输入 6-64 位密码' : '留空则不修改密码'),
    maxlength: "64",
}, ...__VLS_functionalComponentArgsRest(__VLS_39));
var __VLS_37;
const __VLS_42 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_43 = __VLS_asFunctionalComponent(__VLS_42, new __VLS_42({
    label: "真实姓名",
    prop: "realName",
}));
const __VLS_44 = __VLS_43({
    label: "真实姓名",
    prop: "realName",
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
__VLS_45.slots.default;
const __VLS_46 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_47 = __VLS_asFunctionalComponent(__VLS_46, new __VLS_46({
    modelValue: (__VLS_ctx.form.realName),
    placeholder: "请输入真实姓名",
    maxlength: "64",
}));
const __VLS_48 = __VLS_47({
    modelValue: (__VLS_ctx.form.realName),
    placeholder: "请输入真实姓名",
    maxlength: "64",
}, ...__VLS_functionalComponentArgsRest(__VLS_47));
var __VLS_45;
const __VLS_50 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_51 = __VLS_asFunctionalComponent(__VLS_50, new __VLS_50({
    label: "手机号",
    prop: "phone",
}));
const __VLS_52 = __VLS_51({
    label: "手机号",
    prop: "phone",
}, ...__VLS_functionalComponentArgsRest(__VLS_51));
__VLS_53.slots.default;
const __VLS_54 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_55 = __VLS_asFunctionalComponent(__VLS_54, new __VLS_54({
    modelValue: (__VLS_ctx.form.phone),
    placeholder: "请输入手机号",
    maxlength: "20",
}));
const __VLS_56 = __VLS_55({
    modelValue: (__VLS_ctx.form.phone),
    placeholder: "请输入手机号",
    maxlength: "20",
}, ...__VLS_functionalComponentArgsRest(__VLS_55));
var __VLS_53;
const __VLS_58 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_59 = __VLS_asFunctionalComponent(__VLS_58, new __VLS_58({
    label: "邮箱",
    prop: "email",
}));
const __VLS_60 = __VLS_59({
    label: "邮箱",
    prop: "email",
}, ...__VLS_functionalComponentArgsRest(__VLS_59));
__VLS_61.slots.default;
const __VLS_62 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_63 = __VLS_asFunctionalComponent(__VLS_62, new __VLS_62({
    modelValue: (__VLS_ctx.form.email),
    placeholder: "请输入邮箱",
    maxlength: "128",
}));
const __VLS_64 = __VLS_63({
    modelValue: (__VLS_ctx.form.email),
    placeholder: "请输入邮箱",
    maxlength: "128",
}, ...__VLS_functionalComponentArgsRest(__VLS_63));
var __VLS_61;
const __VLS_66 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
    label: "头像地址",
    prop: "avatarUrl",
}));
const __VLS_68 = __VLS_67({
    label: "头像地址",
    prop: "avatarUrl",
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
__VLS_69.slots.default;
const __VLS_70 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_71 = __VLS_asFunctionalComponent(__VLS_70, new __VLS_70({
    modelValue: (__VLS_ctx.form.avatarUrl),
    placeholder: "请输入头像 URL",
    maxlength: "255",
}));
const __VLS_72 = __VLS_71({
    modelValue: (__VLS_ctx.form.avatarUrl),
    placeholder: "请输入头像 URL",
    maxlength: "255",
}, ...__VLS_functionalComponentArgsRest(__VLS_71));
var __VLS_69;
const __VLS_74 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_75 = __VLS_asFunctionalComponent(__VLS_74, new __VLS_74({
    label: "账号状态",
    prop: "status",
}));
const __VLS_76 = __VLS_75({
    label: "账号状态",
    prop: "status",
}, ...__VLS_functionalComponentArgsRest(__VLS_75));
__VLS_77.slots.default;
const __VLS_78 = {}.ElRadioGroup;
/** @type {[typeof __VLS_components.ElRadioGroup, typeof __VLS_components.elRadioGroup, typeof __VLS_components.ElRadioGroup, typeof __VLS_components.elRadioGroup, ]} */ ;
// @ts-ignore
const __VLS_79 = __VLS_asFunctionalComponent(__VLS_78, new __VLS_78({
    modelValue: (__VLS_ctx.form.status),
}));
const __VLS_80 = __VLS_79({
    modelValue: (__VLS_ctx.form.status),
}, ...__VLS_functionalComponentArgsRest(__VLS_79));
__VLS_81.slots.default;
const __VLS_82 = {}.ElRadioButton;
/** @type {[typeof __VLS_components.ElRadioButton, typeof __VLS_components.elRadioButton, typeof __VLS_components.ElRadioButton, typeof __VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
const __VLS_83 = __VLS_asFunctionalComponent(__VLS_82, new __VLS_82({
    value: (1),
}));
const __VLS_84 = __VLS_83({
    value: (1),
}, ...__VLS_functionalComponentArgsRest(__VLS_83));
__VLS_85.slots.default;
var __VLS_85;
const __VLS_86 = {}.ElRadioButton;
/** @type {[typeof __VLS_components.ElRadioButton, typeof __VLS_components.elRadioButton, typeof __VLS_components.ElRadioButton, typeof __VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
const __VLS_87 = __VLS_asFunctionalComponent(__VLS_86, new __VLS_86({
    value: (0),
}));
const __VLS_88 = __VLS_87({
    value: (0),
}, ...__VLS_functionalComponentArgsRest(__VLS_87));
__VLS_89.slots.default;
var __VLS_89;
var __VLS_81;
var __VLS_77;
const __VLS_90 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_91 = __VLS_asFunctionalComponent(__VLS_90, new __VLS_90({
    label: "角色分配",
    prop: "roleIds",
}));
const __VLS_92 = __VLS_91({
    label: "角色分配",
    prop: "roleIds",
}, ...__VLS_functionalComponentArgsRest(__VLS_91));
__VLS_93.slots.default;
const __VLS_94 = {}.ElCheckboxGroup;
/** @type {[typeof __VLS_components.ElCheckboxGroup, typeof __VLS_components.elCheckboxGroup, typeof __VLS_components.ElCheckboxGroup, typeof __VLS_components.elCheckboxGroup, ]} */ ;
// @ts-ignore
const __VLS_95 = __VLS_asFunctionalComponent(__VLS_94, new __VLS_94({
    modelValue: (__VLS_ctx.form.roleIds),
}));
const __VLS_96 = __VLS_95({
    modelValue: (__VLS_ctx.form.roleIds),
}, ...__VLS_functionalComponentArgsRest(__VLS_95));
__VLS_97.slots.default;
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.roleOptions))) {
    const __VLS_98 = {}.ElCheckbox;
    /** @type {[typeof __VLS_components.ElCheckbox, typeof __VLS_components.elCheckbox, typeof __VLS_components.ElCheckbox, typeof __VLS_components.elCheckbox, ]} */ ;
    // @ts-ignore
    const __VLS_99 = __VLS_asFunctionalComponent(__VLS_98, new __VLS_98({
        key: (item.id),
        value: (item.id),
    }));
    const __VLS_100 = __VLS_99({
        key: (item.id),
        value: (item.id),
    }, ...__VLS_functionalComponentArgsRest(__VLS_99));
    __VLS_101.slots.default;
    (item.label);
    var __VLS_101;
}
var __VLS_97;
var __VLS_93;
var __VLS_25;
const __VLS_102 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_103 = __VLS_asFunctionalComponent(__VLS_102, new __VLS_102({
    shadow: "never",
    ...{ class: "card-surface" },
}));
const __VLS_104 = __VLS_103({
    shadow: "never",
    ...{ class: "card-surface" },
}, ...__VLS_functionalComponentArgsRest(__VLS_103));
__VLS_105.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-actions" },
});
const __VLS_106 = {}.ElSpace;
/** @type {[typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, ]} */ ;
// @ts-ignore
const __VLS_107 = __VLS_asFunctionalComponent(__VLS_106, new __VLS_106({
    wrap: true,
}));
const __VLS_108 = __VLS_107({
    wrap: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_107));
__VLS_109.slots.default;
const __VLS_110 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_111 = __VLS_asFunctionalComponent(__VLS_110, new __VLS_110({
    ...{ 'onClick': {} },
    type: "primary",
    loading: (__VLS_ctx.submitting),
}));
const __VLS_112 = __VLS_111({
    ...{ 'onClick': {} },
    type: "primary",
    loading: (__VLS_ctx.submitting),
}, ...__VLS_functionalComponentArgsRest(__VLS_111));
let __VLS_114;
let __VLS_115;
let __VLS_116;
const __VLS_117 = {
    onClick: (__VLS_ctx.handleSubmit)
};
__VLS_113.slots.default;
(__VLS_ctx.isCreate ? '创建用户' : '保存修改');
var __VLS_113;
const __VLS_118 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_119 = __VLS_asFunctionalComponent(__VLS_118, new __VLS_118({
    ...{ 'onClick': {} },
}));
const __VLS_120 = __VLS_119({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_119));
let __VLS_122;
let __VLS_123;
let __VLS_124;
const __VLS_125 = {
    onClick: (__VLS_ctx.resetForm)
};
__VLS_121.slots.default;
var __VLS_121;
var __VLS_109;
var __VLS_105;
var __VLS_19;
/** @type {__VLS_StyleScopedClasses['admin-page']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-form']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-form__grid']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-actions']} */ ;
// @ts-ignore
var __VLS_21 = __VLS_20;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            roleOptions: roleOptions,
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
