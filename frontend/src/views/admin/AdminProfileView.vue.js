import { computed, onMounted, reactive, ref } from 'vue';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';
import { changePassword, fetchUserProfile, updateUserProfile } from '@/api/user';
import { useAuthStore } from '@/store/auth';
import { formatDateTime } from '@/utils/format';
import { getSwitchStatusLabel } from '@/utils/domain';
const router = useRouter();
const auth = useAuthStore();
const loading = ref(true);
const savingProfile = ref(false);
const savingPassword = ref(false);
const profile = ref(null);
const profileFormRef = ref();
const passwordFormRef = ref();
const profileForm = reactive({
    realName: '',
    phone: '',
    email: '',
    avatarUrl: '',
});
const passwordForm = reactive({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
});
const avatarText = computed(() => {
    const name = profile.value?.realName || profile.value?.username || '';
    return name.slice(0, 1) || 'A';
});
const profileRules = {
    email: [
        {
            type: 'email',
            message: '请输入正确的邮箱格式',
            trigger: ['blur', 'change'],
        },
    ],
};
function validateConfirmPassword(_, value, callback) {
    if (!value) {
        callback(new Error('请再次输入新密码'));
        return;
    }
    if (value !== passwordForm.newPassword) {
        callback(new Error('两次输入的新密码不一致'));
        return;
    }
    callback();
}
const passwordRules = {
    oldPassword: [{ required: true, message: '请输入当前密码', trigger: 'blur' }],
    newPassword: [{ required: true, message: '请输入新密码', trigger: 'blur' }],
    confirmPassword: [{ required: true, validator: validateConfirmPassword, trigger: ['blur', 'change'] }],
};
function syncProfileForm(data) {
    profileForm.realName = data.realName ?? '';
    profileForm.phone = data.phone ?? '';
    profileForm.email = data.email ?? '';
    profileForm.avatarUrl = data.avatarUrl ?? '';
}
async function loadProfile() {
    loading.value = true;
    try {
        profile.value = await fetchUserProfile();
        syncProfileForm(profile.value);
    }
    finally {
        loading.value = false;
    }
}
function resetProfile() {
    if (profile.value) {
        syncProfileForm(profile.value);
    }
}
function resetPassword() {
    passwordForm.oldPassword = '';
    passwordForm.newPassword = '';
    passwordForm.confirmPassword = '';
    passwordFormRef.value?.clearValidate();
}
function getStatusText(status) {
    return getSwitchStatusLabel(status);
}
function goDashboard() {
    router.push('/admin/dashboard');
}
function goPollList() {
    router.push('/admin/evaluation/list');
}
async function saveProfile() {
    const valid = await profileFormRef.value?.validate().catch(() => false);
    if (!valid) {
        return;
    }
    savingProfile.value = true;
    try {
        const updated = await updateUserProfile({
            realName: profileForm.realName.trim() || null,
            phone: profileForm.phone.trim() || null,
            email: profileForm.email.trim() || null,
            avatarUrl: profileForm.avatarUrl.trim() || null,
        });
        profile.value = updated;
        syncProfileForm(updated);
        if (auth.session) {
            auth.setSession({ ...auth.session, user: updated }, true);
        }
        ElMessage.success('管理员资料已更新');
    }
    finally {
        savingProfile.value = false;
    }
}
async function savePassword() {
    const valid = await passwordFormRef.value?.validate().catch(() => false);
    if (!valid) {
        return;
    }
    savingPassword.value = true;
    try {
        await changePassword({
            oldPassword: passwordForm.oldPassword,
            newPassword: passwordForm.newPassword,
            confirmPassword: passwordForm.confirmPassword,
        });
        ElMessage.success('密码修改成功');
        resetPassword();
    }
    finally {
        savingPassword.value = false;
    }
}
onMounted(() => {
    void loadProfile();
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__summary-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__summary-title']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__summary']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__forms']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__hero-top']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__summary-head']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-profile" },
});
const __VLS_0 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    shadow: "never",
    ...{ class: "card-surface admin-profile__hero" },
}));
const __VLS_2 = __VLS_1({
    shadow: "never",
    ...{ class: "card-surface admin-profile__hero" },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-profile__hero-top" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-profile__hero-actions" },
});
const __VLS_4 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
    ...{ 'onClick': {} },
    type: "primary",
    size: "large",
}));
const __VLS_6 = __VLS_5({
    ...{ 'onClick': {} },
    type: "primary",
    size: "large",
}, ...__VLS_functionalComponentArgsRest(__VLS_5));
let __VLS_8;
let __VLS_9;
let __VLS_10;
const __VLS_11 = {
    onClick: (__VLS_ctx.goDashboard)
};
__VLS_7.slots.default;
var __VLS_7;
const __VLS_12 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    ...{ 'onClick': {} },
    size: "large",
}));
const __VLS_14 = __VLS_13({
    ...{ 'onClick': {} },
    size: "large",
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
let __VLS_16;
let __VLS_17;
let __VLS_18;
const __VLS_19 = {
    onClick: (__VLS_ctx.goPollList)
};
__VLS_15.slots.default;
var __VLS_15;
var __VLS_3;
if (__VLS_ctx.loading) {
    const __VLS_20 = {}.ElCard;
    /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
        shadow: "never",
        ...{ class: "card-surface admin-profile__panel" },
    }));
    const __VLS_22 = __VLS_21({
        shadow: "never",
        ...{ class: "card-surface admin-profile__panel" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    __VLS_23.slots.default;
    const __VLS_24 = {}.ElSkeleton;
    /** @type {[typeof __VLS_components.ElSkeleton, typeof __VLS_components.elSkeleton, ]} */ ;
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
        animated: true,
        rows: (8),
    }));
    const __VLS_26 = __VLS_25({
        animated: true,
        rows: (8),
    }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    var __VLS_23;
}
else if (__VLS_ctx.profile) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "admin-profile__summary" },
    });
    const __VLS_28 = {}.ElCard;
    /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
        shadow: "never",
        ...{ class: "card-surface admin-profile__panel" },
    }));
    const __VLS_30 = __VLS_29({
        shadow: "never",
        ...{ class: "card-surface admin-profile__panel" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    __VLS_31.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "admin-profile__summary-head" },
    });
    const __VLS_32 = {}.ElAvatar;
    /** @type {[typeof __VLS_components.ElAvatar, typeof __VLS_components.elAvatar, typeof __VLS_components.ElAvatar, typeof __VLS_components.elAvatar, ]} */ ;
    // @ts-ignore
    const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
        size: (68),
        src: (__VLS_ctx.profile.avatarUrl || undefined),
    }));
    const __VLS_34 = __VLS_33({
        size: (68),
        src: (__VLS_ctx.profile.avatarUrl || undefined),
    }, ...__VLS_functionalComponentArgsRest(__VLS_33));
    __VLS_35.slots.default;
    (__VLS_ctx.avatarText);
    var __VLS_35;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "admin-profile__eyebrow" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
        ...{ class: "admin-profile__summary-title" },
    });
    (__VLS_ctx.profile.realName || __VLS_ctx.profile.username);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "admin-profile__summary-desc" },
    });
    (__VLS_ctx.profile.username);
    const __VLS_36 = {}.ElDescriptions;
    /** @type {[typeof __VLS_components.ElDescriptions, typeof __VLS_components.elDescriptions, typeof __VLS_components.ElDescriptions, typeof __VLS_components.elDescriptions, ]} */ ;
    // @ts-ignore
    const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
        column: (1),
        border: true,
        size: "small",
    }));
    const __VLS_38 = __VLS_37({
        column: (1),
        border: true,
        size: "small",
    }, ...__VLS_functionalComponentArgsRest(__VLS_37));
    __VLS_39.slots.default;
    const __VLS_40 = {}.ElDescriptionsItem;
    /** @type {[typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, ]} */ ;
    // @ts-ignore
    const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
        label: "状态",
    }));
    const __VLS_42 = __VLS_41({
        label: "状态",
    }, ...__VLS_functionalComponentArgsRest(__VLS_41));
    __VLS_43.slots.default;
    (__VLS_ctx.getStatusText(__VLS_ctx.profile.status));
    var __VLS_43;
    const __VLS_44 = {}.ElDescriptionsItem;
    /** @type {[typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, ]} */ ;
    // @ts-ignore
    const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
        label: "角色",
    }));
    const __VLS_46 = __VLS_45({
        label: "角色",
    }, ...__VLS_functionalComponentArgsRest(__VLS_45));
    __VLS_47.slots.default;
    (__VLS_ctx.profile.roles.join(', ') || '-');
    var __VLS_47;
    const __VLS_48 = {}.ElDescriptionsItem;
    /** @type {[typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, ]} */ ;
    // @ts-ignore
    const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
        label: "权限数",
    }));
    const __VLS_50 = __VLS_49({
        label: "权限数",
    }, ...__VLS_functionalComponentArgsRest(__VLS_49));
    __VLS_51.slots.default;
    (__VLS_ctx.profile.permissions.length || 0);
    var __VLS_51;
    const __VLS_52 = {}.ElDescriptionsItem;
    /** @type {[typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, ]} */ ;
    // @ts-ignore
    const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
        label: "最后登录",
    }));
    const __VLS_54 = __VLS_53({
        label: "最后登录",
    }, ...__VLS_functionalComponentArgsRest(__VLS_53));
    __VLS_55.slots.default;
    (__VLS_ctx.formatDateTime(__VLS_ctx.profile.lastLoginAt));
    var __VLS_55;
    var __VLS_39;
    var __VLS_31;
    const __VLS_56 = {}.ElCard;
    /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
    // @ts-ignore
    const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({
        shadow: "never",
        ...{ class: "card-surface admin-profile__panel" },
    }));
    const __VLS_58 = __VLS_57({
        shadow: "never",
        ...{ class: "card-surface admin-profile__panel" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_57));
    __VLS_59.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "admin-profile__summary-head admin-profile__summary-head--stack" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "admin-profile__eyebrow" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
        ...{ class: "admin-profile__summary-title" },
    });
    const __VLS_60 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
        effect: "plain",
        type: "info",
    }));
    const __VLS_62 = __VLS_61({
        effect: "plain",
        type: "info",
    }, ...__VLS_functionalComponentArgsRest(__VLS_61));
    __VLS_63.slots.default;
    var __VLS_63;
    const __VLS_64 = {}.ElDescriptions;
    /** @type {[typeof __VLS_components.ElDescriptions, typeof __VLS_components.elDescriptions, typeof __VLS_components.ElDescriptions, typeof __VLS_components.elDescriptions, ]} */ ;
    // @ts-ignore
    const __VLS_65 = __VLS_asFunctionalComponent(__VLS_64, new __VLS_64({
        column: (1),
        border: true,
        size: "small",
    }));
    const __VLS_66 = __VLS_65({
        column: (1),
        border: true,
        size: "small",
    }, ...__VLS_functionalComponentArgsRest(__VLS_65));
    __VLS_67.slots.default;
    const __VLS_68 = {}.ElDescriptionsItem;
    /** @type {[typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, ]} */ ;
    // @ts-ignore
    const __VLS_69 = __VLS_asFunctionalComponent(__VLS_68, new __VLS_68({
        label: "创建时间",
    }));
    const __VLS_70 = __VLS_69({
        label: "创建时间",
    }, ...__VLS_functionalComponentArgsRest(__VLS_69));
    __VLS_71.slots.default;
    (__VLS_ctx.formatDateTime(__VLS_ctx.profile.createdAt));
    var __VLS_71;
    const __VLS_72 = {}.ElDescriptionsItem;
    /** @type {[typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, ]} */ ;
    // @ts-ignore
    const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
        label: "更新时间",
    }));
    const __VLS_74 = __VLS_73({
        label: "更新时间",
    }, ...__VLS_functionalComponentArgsRest(__VLS_73));
    __VLS_75.slots.default;
    (__VLS_ctx.formatDateTime(__VLS_ctx.profile.updatedAt));
    var __VLS_75;
    const __VLS_76 = {}.ElDescriptionsItem;
    /** @type {[typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, ]} */ ;
    // @ts-ignore
    const __VLS_77 = __VLS_asFunctionalComponent(__VLS_76, new __VLS_76({
        label: "手机号",
    }));
    const __VLS_78 = __VLS_77({
        label: "手机号",
    }, ...__VLS_functionalComponentArgsRest(__VLS_77));
    __VLS_79.slots.default;
    (__VLS_ctx.profile.phone || '-');
    var __VLS_79;
    const __VLS_80 = {}.ElDescriptionsItem;
    /** @type {[typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, typeof __VLS_components.ElDescriptionsItem, typeof __VLS_components.elDescriptionsItem, ]} */ ;
    // @ts-ignore
    const __VLS_81 = __VLS_asFunctionalComponent(__VLS_80, new __VLS_80({
        label: "邮箱",
    }));
    const __VLS_82 = __VLS_81({
        label: "邮箱",
    }, ...__VLS_functionalComponentArgsRest(__VLS_81));
    __VLS_83.slots.default;
    (__VLS_ctx.profile.email || '-');
    var __VLS_83;
    var __VLS_67;
    var __VLS_59;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "admin-profile__forms" },
    });
    const __VLS_84 = {}.ElCard;
    /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
    // @ts-ignore
    const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
        shadow: "never",
        ...{ class: "card-surface admin-profile__panel" },
    }));
    const __VLS_86 = __VLS_85({
        shadow: "never",
        ...{ class: "card-surface admin-profile__panel" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_85));
    __VLS_87.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "admin-profile__section-head" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "admin-profile__eyebrow" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
        ...{ class: "admin-profile__section-title" },
    });
    const __VLS_88 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_89 = __VLS_asFunctionalComponent(__VLS_88, new __VLS_88({
        effect: "plain",
        type: "success",
    }));
    const __VLS_90 = __VLS_89({
        effect: "plain",
        type: "success",
    }, ...__VLS_functionalComponentArgsRest(__VLS_89));
    __VLS_91.slots.default;
    var __VLS_91;
    const __VLS_92 = {}.ElForm;
    /** @type {[typeof __VLS_components.ElForm, typeof __VLS_components.elForm, typeof __VLS_components.ElForm, typeof __VLS_components.elForm, ]} */ ;
    // @ts-ignore
    const __VLS_93 = __VLS_asFunctionalComponent(__VLS_92, new __VLS_92({
        ref: "profileFormRef",
        model: (__VLS_ctx.profileForm),
        rules: (__VLS_ctx.profileRules),
        labelPosition: "top",
    }));
    const __VLS_94 = __VLS_93({
        ref: "profileFormRef",
        model: (__VLS_ctx.profileForm),
        rules: (__VLS_ctx.profileRules),
        labelPosition: "top",
    }, ...__VLS_functionalComponentArgsRest(__VLS_93));
    /** @type {typeof __VLS_ctx.profileFormRef} */ ;
    var __VLS_96 = {};
    __VLS_95.slots.default;
    const __VLS_98 = {}.ElFormItem;
    /** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    const __VLS_99 = __VLS_asFunctionalComponent(__VLS_98, new __VLS_98({
        label: "真实姓名",
        prop: "realName",
    }));
    const __VLS_100 = __VLS_99({
        label: "真实姓名",
        prop: "realName",
    }, ...__VLS_functionalComponentArgsRest(__VLS_99));
    __VLS_101.slots.default;
    const __VLS_102 = {}.ElInput;
    /** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
    // @ts-ignore
    const __VLS_103 = __VLS_asFunctionalComponent(__VLS_102, new __VLS_102({
        modelValue: (__VLS_ctx.profileForm.realName),
        placeholder: "请输入真实姓名",
    }));
    const __VLS_104 = __VLS_103({
        modelValue: (__VLS_ctx.profileForm.realName),
        placeholder: "请输入真实姓名",
    }, ...__VLS_functionalComponentArgsRest(__VLS_103));
    var __VLS_101;
    const __VLS_106 = {}.ElFormItem;
    /** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    const __VLS_107 = __VLS_asFunctionalComponent(__VLS_106, new __VLS_106({
        label: "手机号",
        prop: "phone",
    }));
    const __VLS_108 = __VLS_107({
        label: "手机号",
        prop: "phone",
    }, ...__VLS_functionalComponentArgsRest(__VLS_107));
    __VLS_109.slots.default;
    const __VLS_110 = {}.ElInput;
    /** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
    // @ts-ignore
    const __VLS_111 = __VLS_asFunctionalComponent(__VLS_110, new __VLS_110({
        modelValue: (__VLS_ctx.profileForm.phone),
        placeholder: "请输入手机号",
    }));
    const __VLS_112 = __VLS_111({
        modelValue: (__VLS_ctx.profileForm.phone),
        placeholder: "请输入手机号",
    }, ...__VLS_functionalComponentArgsRest(__VLS_111));
    var __VLS_109;
    const __VLS_114 = {}.ElFormItem;
    /** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    const __VLS_115 = __VLS_asFunctionalComponent(__VLS_114, new __VLS_114({
        label: "邮箱",
        prop: "email",
    }));
    const __VLS_116 = __VLS_115({
        label: "邮箱",
        prop: "email",
    }, ...__VLS_functionalComponentArgsRest(__VLS_115));
    __VLS_117.slots.default;
    const __VLS_118 = {}.ElInput;
    /** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
    // @ts-ignore
    const __VLS_119 = __VLS_asFunctionalComponent(__VLS_118, new __VLS_118({
        modelValue: (__VLS_ctx.profileForm.email),
        placeholder: "请输入邮箱",
    }));
    const __VLS_120 = __VLS_119({
        modelValue: (__VLS_ctx.profileForm.email),
        placeholder: "请输入邮箱",
    }, ...__VLS_functionalComponentArgsRest(__VLS_119));
    var __VLS_117;
    const __VLS_122 = {}.ElFormItem;
    /** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    const __VLS_123 = __VLS_asFunctionalComponent(__VLS_122, new __VLS_122({
        label: "头像地址",
        prop: "avatarUrl",
    }));
    const __VLS_124 = __VLS_123({
        label: "头像地址",
        prop: "avatarUrl",
    }, ...__VLS_functionalComponentArgsRest(__VLS_123));
    __VLS_125.slots.default;
    const __VLS_126 = {}.ElInput;
    /** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
    // @ts-ignore
    const __VLS_127 = __VLS_asFunctionalComponent(__VLS_126, new __VLS_126({
        modelValue: (__VLS_ctx.profileForm.avatarUrl),
        placeholder: "请输入头像 URL",
    }));
    const __VLS_128 = __VLS_127({
        modelValue: (__VLS_ctx.profileForm.avatarUrl),
        placeholder: "请输入头像 URL",
    }, ...__VLS_functionalComponentArgsRest(__VLS_127));
    var __VLS_125;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "admin-profile__form-actions" },
    });
    const __VLS_130 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_131 = __VLS_asFunctionalComponent(__VLS_130, new __VLS_130({
        ...{ 'onClick': {} },
        type: "primary",
        loading: (__VLS_ctx.savingProfile),
    }));
    const __VLS_132 = __VLS_131({
        ...{ 'onClick': {} },
        type: "primary",
        loading: (__VLS_ctx.savingProfile),
    }, ...__VLS_functionalComponentArgsRest(__VLS_131));
    let __VLS_134;
    let __VLS_135;
    let __VLS_136;
    const __VLS_137 = {
        onClick: (__VLS_ctx.saveProfile)
    };
    __VLS_133.slots.default;
    var __VLS_133;
    const __VLS_138 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_139 = __VLS_asFunctionalComponent(__VLS_138, new __VLS_138({
        ...{ 'onClick': {} },
    }));
    const __VLS_140 = __VLS_139({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_139));
    let __VLS_142;
    let __VLS_143;
    let __VLS_144;
    const __VLS_145 = {
        onClick: (__VLS_ctx.resetProfile)
    };
    __VLS_141.slots.default;
    var __VLS_141;
    const __VLS_146 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_147 = __VLS_asFunctionalComponent(__VLS_146, new __VLS_146({
        ...{ 'onClick': {} },
        plain: true,
    }));
    const __VLS_148 = __VLS_147({
        ...{ 'onClick': {} },
        plain: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_147));
    let __VLS_150;
    let __VLS_151;
    let __VLS_152;
    const __VLS_153 = {
        onClick: (__VLS_ctx.goDashboard)
    };
    __VLS_149.slots.default;
    var __VLS_149;
    var __VLS_95;
    var __VLS_87;
    const __VLS_154 = {}.ElCard;
    /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
    // @ts-ignore
    const __VLS_155 = __VLS_asFunctionalComponent(__VLS_154, new __VLS_154({
        shadow: "never",
        ...{ class: "card-surface admin-profile__panel" },
    }));
    const __VLS_156 = __VLS_155({
        shadow: "never",
        ...{ class: "card-surface admin-profile__panel" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_155));
    __VLS_157.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "admin-profile__section-head" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "admin-profile__eyebrow" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
        ...{ class: "admin-profile__section-title" },
    });
    const __VLS_158 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_159 = __VLS_asFunctionalComponent(__VLS_158, new __VLS_158({
        effect: "plain",
        type: "warning",
    }));
    const __VLS_160 = __VLS_159({
        effect: "plain",
        type: "warning",
    }, ...__VLS_functionalComponentArgsRest(__VLS_159));
    __VLS_161.slots.default;
    var __VLS_161;
    const __VLS_162 = {}.ElForm;
    /** @type {[typeof __VLS_components.ElForm, typeof __VLS_components.elForm, typeof __VLS_components.ElForm, typeof __VLS_components.elForm, ]} */ ;
    // @ts-ignore
    const __VLS_163 = __VLS_asFunctionalComponent(__VLS_162, new __VLS_162({
        ref: "passwordFormRef",
        model: (__VLS_ctx.passwordForm),
        rules: (__VLS_ctx.passwordRules),
        labelPosition: "top",
    }));
    const __VLS_164 = __VLS_163({
        ref: "passwordFormRef",
        model: (__VLS_ctx.passwordForm),
        rules: (__VLS_ctx.passwordRules),
        labelPosition: "top",
    }, ...__VLS_functionalComponentArgsRest(__VLS_163));
    /** @type {typeof __VLS_ctx.passwordFormRef} */ ;
    var __VLS_166 = {};
    __VLS_165.slots.default;
    const __VLS_168 = {}.ElFormItem;
    /** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    const __VLS_169 = __VLS_asFunctionalComponent(__VLS_168, new __VLS_168({
        label: "当前密码",
        prop: "oldPassword",
    }));
    const __VLS_170 = __VLS_169({
        label: "当前密码",
        prop: "oldPassword",
    }, ...__VLS_functionalComponentArgsRest(__VLS_169));
    __VLS_171.slots.default;
    const __VLS_172 = {}.ElInput;
    /** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
    // @ts-ignore
    const __VLS_173 = __VLS_asFunctionalComponent(__VLS_172, new __VLS_172({
        modelValue: (__VLS_ctx.passwordForm.oldPassword),
        type: "password",
        showPassword: true,
        placeholder: "请输入当前密码",
    }));
    const __VLS_174 = __VLS_173({
        modelValue: (__VLS_ctx.passwordForm.oldPassword),
        type: "password",
        showPassword: true,
        placeholder: "请输入当前密码",
    }, ...__VLS_functionalComponentArgsRest(__VLS_173));
    var __VLS_171;
    const __VLS_176 = {}.ElFormItem;
    /** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    const __VLS_177 = __VLS_asFunctionalComponent(__VLS_176, new __VLS_176({
        label: "新密码",
        prop: "newPassword",
    }));
    const __VLS_178 = __VLS_177({
        label: "新密码",
        prop: "newPassword",
    }, ...__VLS_functionalComponentArgsRest(__VLS_177));
    __VLS_179.slots.default;
    const __VLS_180 = {}.ElInput;
    /** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
    // @ts-ignore
    const __VLS_181 = __VLS_asFunctionalComponent(__VLS_180, new __VLS_180({
        modelValue: (__VLS_ctx.passwordForm.newPassword),
        type: "password",
        showPassword: true,
        placeholder: "请输入新密码",
    }));
    const __VLS_182 = __VLS_181({
        modelValue: (__VLS_ctx.passwordForm.newPassword),
        type: "password",
        showPassword: true,
        placeholder: "请输入新密码",
    }, ...__VLS_functionalComponentArgsRest(__VLS_181));
    var __VLS_179;
    const __VLS_184 = {}.ElFormItem;
    /** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    const __VLS_185 = __VLS_asFunctionalComponent(__VLS_184, new __VLS_184({
        label: "确认新密码",
        prop: "confirmPassword",
    }));
    const __VLS_186 = __VLS_185({
        label: "确认新密码",
        prop: "confirmPassword",
    }, ...__VLS_functionalComponentArgsRest(__VLS_185));
    __VLS_187.slots.default;
    const __VLS_188 = {}.ElInput;
    /** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
    // @ts-ignore
    const __VLS_189 = __VLS_asFunctionalComponent(__VLS_188, new __VLS_188({
        modelValue: (__VLS_ctx.passwordForm.confirmPassword),
        type: "password",
        showPassword: true,
        placeholder: "请再次输入新密码",
    }));
    const __VLS_190 = __VLS_189({
        modelValue: (__VLS_ctx.passwordForm.confirmPassword),
        type: "password",
        showPassword: true,
        placeholder: "请再次输入新密码",
    }, ...__VLS_functionalComponentArgsRest(__VLS_189));
    var __VLS_187;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "admin-profile__form-actions" },
    });
    const __VLS_192 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_193 = __VLS_asFunctionalComponent(__VLS_192, new __VLS_192({
        ...{ 'onClick': {} },
        type: "primary",
        loading: (__VLS_ctx.savingPassword),
    }));
    const __VLS_194 = __VLS_193({
        ...{ 'onClick': {} },
        type: "primary",
        loading: (__VLS_ctx.savingPassword),
    }, ...__VLS_functionalComponentArgsRest(__VLS_193));
    let __VLS_196;
    let __VLS_197;
    let __VLS_198;
    const __VLS_199 = {
        onClick: (__VLS_ctx.savePassword)
    };
    __VLS_195.slots.default;
    var __VLS_195;
    const __VLS_200 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_201 = __VLS_asFunctionalComponent(__VLS_200, new __VLS_200({
        ...{ 'onClick': {} },
    }));
    const __VLS_202 = __VLS_201({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_201));
    let __VLS_204;
    let __VLS_205;
    let __VLS_206;
    const __VLS_207 = {
        onClick: (__VLS_ctx.resetPassword)
    };
    __VLS_203.slots.default;
    var __VLS_203;
    const __VLS_208 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_209 = __VLS_asFunctionalComponent(__VLS_208, new __VLS_208({
        ...{ 'onClick': {} },
        plain: true,
    }));
    const __VLS_210 = __VLS_209({
        ...{ 'onClick': {} },
        plain: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_209));
    let __VLS_212;
    let __VLS_213;
    let __VLS_214;
    const __VLS_215 = {
        onClick: (__VLS_ctx.goDashboard)
    };
    __VLS_211.slots.default;
    var __VLS_211;
    var __VLS_165;
    var __VLS_157;
}
/** @type {__VLS_StyleScopedClasses['admin-profile']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__hero']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__hero-top']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__hero-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__panel']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__summary']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__panel']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__summary-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__summary-title']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__summary-desc']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__panel']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__summary-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__summary-head--stack']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__summary-title']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__forms']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__panel']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__form-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__panel']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-profile__form-actions']} */ ;
// @ts-ignore
var __VLS_97 = __VLS_96, __VLS_167 = __VLS_166;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            formatDateTime: formatDateTime,
            loading: loading,
            savingProfile: savingProfile,
            savingPassword: savingPassword,
            profile: profile,
            profileFormRef: profileFormRef,
            passwordFormRef: passwordFormRef,
            profileForm: profileForm,
            passwordForm: passwordForm,
            avatarText: avatarText,
            profileRules: profileRules,
            passwordRules: passwordRules,
            resetProfile: resetProfile,
            resetPassword: resetPassword,
            getStatusText: getStatusText,
            goDashboard: goDashboard,
            goPollList: goPollList,
            saveProfile: saveProfile,
            savePassword: savePassword,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
