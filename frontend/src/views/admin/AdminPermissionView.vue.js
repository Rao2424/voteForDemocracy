import { computed, onMounted, reactive, ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { createAdminPermission, deleteAdminPermission, fetchAdminPermissionTree, updateAdminPermission, } from '@/api/admin';
const httpMethods = ['GET', 'POST', 'PUT', 'DELETE'];
const resourceTypeOptions = [
    { label: '菜单', value: 1 },
    { label: '操作', value: 2 },
    { label: '数据', value: 3 },
];
const loading = ref(false);
const saving = ref(false);
const tree = ref([]);
const dialogVisible = ref(false);
const editingId = ref(null);
const permFormRef = ref();
const query = reactive({
    keyword: '',
    status: undefined,
});
const permForm = reactive({
    permissionCode: '',
    permissionName: '',
    resourceType: 2,
    requestMethod: null,
    requestPath: null,
    parentId: null,
    sortOrder: null,
    status: 1,
});
const permRules = {
    permissionCode: [{ required: true, message: '请输入权限码', trigger: 'blur' }],
    permissionName: [{ required: true, message: '请输入权限名称', trigger: 'blur' }],
    resourceType: [{ required: true, message: '请选择资源类型', trigger: 'change' }],
};
const dialogTitle = computed(() => (editingId.value == null ? '新增权限' : '编辑权限'));
function flattenTree(nodes, keyword, status) {
    if (!keyword && status == null) {
        return nodes;
    }
    return nodes
        .map((node) => {
        const children = flattenTree(node.children ?? [], keyword, status);
        const matchesSelf = (!keyword || node.permissionCode.includes(keyword) || node.permissionName.includes(keyword)) &&
            (status == null || node.status === status);
        if (matchesSelf || children.length > 0) {
            return { ...node, children };
        }
        return null;
    })
        .filter(Boolean);
}
const filteredTree = computed(() => flattenTree(tree.value, query.keyword.trim(), query.status));
function resetQuery() {
    query.keyword = '';
    query.status = undefined;
}
function resetPermForm() {
    editingId.value = null;
    permForm.permissionCode = '';
    permForm.permissionName = '';
    permForm.resourceType = 2;
    permForm.requestMethod = null;
    permForm.requestPath = null;
    permForm.parentId = null;
    permForm.sortOrder = null;
    permForm.status = 1;
    permFormRef.value?.clearValidate();
}
function openCreate(parentId) {
    resetPermForm();
    permForm.parentId = parentId;
    dialogVisible.value = true;
}
function openEdit(row) {
    resetPermForm();
    editingId.value = row.id;
    permForm.permissionCode = row.permissionCode;
    permForm.permissionName = row.permissionName;
    permForm.resourceType = row.resourceType;
    permForm.requestMethod = row.requestMethod;
    permForm.requestPath = row.requestPath;
    permForm.parentId = row.parentId;
    permForm.sortOrder = row.sortOrder;
    permForm.status = row.status;
    dialogVisible.value = true;
}
async function loadTree() {
    loading.value = true;
    try {
        tree.value = await fetchAdminPermissionTree();
    }
    finally {
        loading.value = false;
    }
}
function buildPayload() {
    return {
        permissionCode: permForm.permissionCode.trim(),
        permissionName: permForm.permissionName.trim(),
        resourceType: permForm.resourceType,
        requestMethod: permForm.requestMethod || null,
        requestPath: permForm.requestPath?.trim() || null,
        parentId: permForm.parentId,
        sortOrder: permForm.sortOrder,
        status: permForm.status,
    };
}
async function handleSave() {
    const valid = await permFormRef.value?.validate().catch(() => false);
    if (!valid) {
        return;
    }
    saving.value = true;
    try {
        if (editingId.value == null) {
            await createAdminPermission(buildPayload());
            ElMessage.success('权限已创建');
        }
        else {
            await updateAdminPermission(editingId.value, buildPayload());
            ElMessage.success('权限已更新');
        }
        dialogVisible.value = false;
        await loadTree();
    }
    finally {
        saving.value = false;
    }
}
async function confirmRemove(row) {
    await ElMessageBox.confirm(`确认删除权限"${row.permissionName}"吗？子权限不会被自动删除。`, '删除权限', {
        confirmButtonText: '删除',
        cancelButtonText: '取消',
        type: 'warning',
    });
    await deleteAdminPermission(row.id);
    ElMessage.success('权限已删除');
    await loadTree();
}
onMounted(() => {
    void loadTree();
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['perm-form-grid']} */ ;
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
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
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
    onClick: (__VLS_ctx.loadTree)
};
__VLS_11.slots.default;
var __VLS_11;
const __VLS_16 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_18 = __VLS_17({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_17));
let __VLS_20;
let __VLS_21;
let __VLS_22;
const __VLS_23 = {
    onClick: (...[$event]) => {
        __VLS_ctx.openCreate(null);
    }
};
__VLS_19.slots.default;
var __VLS_19;
var __VLS_7;
const __VLS_24 = {}.ElForm;
/** @type {[typeof __VLS_components.ElForm, typeof __VLS_components.elForm, typeof __VLS_components.ElForm, typeof __VLS_components.elForm, ]} */ ;
// @ts-ignore
const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
    ...{ 'onSubmit': {} },
    inline: (true),
    model: (__VLS_ctx.query),
    ...{ class: "admin-filter" },
}));
const __VLS_26 = __VLS_25({
    ...{ 'onSubmit': {} },
    inline: (true),
    model: (__VLS_ctx.query),
    ...{ class: "admin-filter" },
}, ...__VLS_functionalComponentArgsRest(__VLS_25));
let __VLS_28;
let __VLS_29;
let __VLS_30;
const __VLS_31 = {
    onSubmit: (__VLS_ctx.loadTree)
};
__VLS_27.slots.default;
const __VLS_32 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
    label: "关键词",
}));
const __VLS_34 = __VLS_33({
    label: "关键词",
}, ...__VLS_functionalComponentArgsRest(__VLS_33));
__VLS_35.slots.default;
const __VLS_36 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
    modelValue: (__VLS_ctx.query.keyword),
    placeholder: "权限码或名称",
    clearable: true,
    ...{ style: {} },
}));
const __VLS_38 = __VLS_37({
    modelValue: (__VLS_ctx.query.keyword),
    placeholder: "权限码或名称",
    clearable: true,
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_37));
var __VLS_35;
const __VLS_40 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
    label: "状态",
}));
const __VLS_42 = __VLS_41({
    label: "状态",
}, ...__VLS_functionalComponentArgsRest(__VLS_41));
__VLS_43.slots.default;
const __VLS_44 = {}.ElSelect;
/** @type {[typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, ]} */ ;
// @ts-ignore
const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
    modelValue: (__VLS_ctx.query.status),
    placeholder: "全部",
    clearable: true,
    ...{ style: {} },
}));
const __VLS_46 = __VLS_45({
    modelValue: (__VLS_ctx.query.status),
    placeholder: "全部",
    clearable: true,
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_45));
__VLS_47.slots.default;
const __VLS_48 = {}.ElOption;
/** @type {[typeof __VLS_components.ElOption, typeof __VLS_components.elOption, ]} */ ;
// @ts-ignore
const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
    label: "启用",
    value: (1),
}));
const __VLS_50 = __VLS_49({
    label: "启用",
    value: (1),
}, ...__VLS_functionalComponentArgsRest(__VLS_49));
const __VLS_52 = {}.ElOption;
/** @type {[typeof __VLS_components.ElOption, typeof __VLS_components.elOption, ]} */ ;
// @ts-ignore
const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
    label: "停用",
    value: (0),
}));
const __VLS_54 = __VLS_53({
    label: "停用",
    value: (0),
}, ...__VLS_functionalComponentArgsRest(__VLS_53));
var __VLS_47;
var __VLS_43;
const __VLS_56 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({}));
const __VLS_58 = __VLS_57({}, ...__VLS_functionalComponentArgsRest(__VLS_57));
__VLS_59.slots.default;
const __VLS_60 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_62 = __VLS_61({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_61));
let __VLS_64;
let __VLS_65;
let __VLS_66;
const __VLS_67 = {
    onClick: (__VLS_ctx.loadTree)
};
__VLS_63.slots.default;
var __VLS_63;
var __VLS_59;
const __VLS_68 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_69 = __VLS_asFunctionalComponent(__VLS_68, new __VLS_68({}));
const __VLS_70 = __VLS_69({}, ...__VLS_functionalComponentArgsRest(__VLS_69));
__VLS_71.slots.default;
const __VLS_72 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
    ...{ 'onClick': {} },
}));
const __VLS_74 = __VLS_73({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_73));
let __VLS_76;
let __VLS_77;
let __VLS_78;
const __VLS_79 = {
    onClick: (__VLS_ctx.resetQuery)
};
__VLS_75.slots.default;
var __VLS_75;
var __VLS_71;
var __VLS_27;
var __VLS_3;
const __VLS_80 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_81 = __VLS_asFunctionalComponent(__VLS_80, new __VLS_80({
    shadow: "never",
    ...{ class: "card-surface" },
}));
const __VLS_82 = __VLS_81({
    shadow: "never",
    ...{ class: "card-surface" },
}, ...__VLS_functionalComponentArgsRest(__VLS_81));
__VLS_83.slots.default;
const __VLS_84 = {}.ElTable;
/** @type {[typeof __VLS_components.ElTable, typeof __VLS_components.elTable, typeof __VLS_components.ElTable, typeof __VLS_components.elTable, ]} */ ;
// @ts-ignore
const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
    data: (__VLS_ctx.filteredTree),
    rowKey: "id",
    treeProps: ({ children: 'children', hasChildren: 'hasChildren' }),
    defaultExpandAll: true,
    stripe: true,
    ...{ class: "admin-table" },
}));
const __VLS_86 = __VLS_85({
    data: (__VLS_ctx.filteredTree),
    rowKey: "id",
    treeProps: ({ children: 'children', hasChildren: 'hasChildren' }),
    defaultExpandAll: true,
    stripe: true,
    ...{ class: "admin-table" },
}, ...__VLS_functionalComponentArgsRest(__VLS_85));
__VLS_asFunctionalDirective(__VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
__VLS_87.slots.default;
const __VLS_88 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_89 = __VLS_asFunctionalComponent(__VLS_88, new __VLS_88({
    prop: "permissionCode",
    label: "权限码",
    minWidth: "220",
}));
const __VLS_90 = __VLS_89({
    prop: "permissionCode",
    label: "权限码",
    minWidth: "220",
}, ...__VLS_functionalComponentArgsRest(__VLS_89));
const __VLS_92 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_93 = __VLS_asFunctionalComponent(__VLS_92, new __VLS_92({
    prop: "permissionName",
    label: "名称",
    minWidth: "160",
}));
const __VLS_94 = __VLS_93({
    prop: "permissionName",
    label: "名称",
    minWidth: "160",
}, ...__VLS_functionalComponentArgsRest(__VLS_93));
const __VLS_96 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
    prop: "resourceTypeLabel",
    label: "资源类型",
    width: "120",
}));
const __VLS_98 = __VLS_97({
    prop: "resourceTypeLabel",
    label: "资源类型",
    width: "120",
}, ...__VLS_functionalComponentArgsRest(__VLS_97));
const __VLS_100 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_101 = __VLS_asFunctionalComponent(__VLS_100, new __VLS_100({
    prop: "requestMethod",
    label: "方法",
    width: "100",
}));
const __VLS_102 = __VLS_101({
    prop: "requestMethod",
    label: "方法",
    width: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_101));
__VLS_103.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_103.slots;
    const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
    (row.requestMethod || '-');
}
var __VLS_103;
const __VLS_104 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_105 = __VLS_asFunctionalComponent(__VLS_104, new __VLS_104({
    prop: "requestPath",
    label: "路径",
    minWidth: "220",
    showOverflowTooltip: true,
}));
const __VLS_106 = __VLS_105({
    prop: "requestPath",
    label: "路径",
    minWidth: "220",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_105));
__VLS_107.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_107.slots;
    const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
    (row.requestPath || '-');
}
var __VLS_107;
const __VLS_108 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_109 = __VLS_asFunctionalComponent(__VLS_108, new __VLS_108({
    prop: "sortOrder",
    label: "排序",
    width: "90",
    align: "right",
}));
const __VLS_110 = __VLS_109({
    prop: "sortOrder",
    label: "排序",
    width: "90",
    align: "right",
}, ...__VLS_functionalComponentArgsRest(__VLS_109));
__VLS_111.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_111.slots;
    const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
    (row.sortOrder ?? '-');
}
var __VLS_111;
const __VLS_112 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_113 = __VLS_asFunctionalComponent(__VLS_112, new __VLS_112({
    label: "状态",
    width: "100",
}));
const __VLS_114 = __VLS_113({
    label: "状态",
    width: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_113));
__VLS_115.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_115.slots;
    const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
    const __VLS_116 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_117 = __VLS_asFunctionalComponent(__VLS_116, new __VLS_116({
        effect: "plain",
        type: (row.status === 1 ? 'success' : 'danger'),
    }));
    const __VLS_118 = __VLS_117({
        effect: "plain",
        type: (row.status === 1 ? 'success' : 'danger'),
    }, ...__VLS_functionalComponentArgsRest(__VLS_117));
    __VLS_119.slots.default;
    (row.statusLabel);
    var __VLS_119;
}
var __VLS_115;
const __VLS_120 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_121 = __VLS_asFunctionalComponent(__VLS_120, new __VLS_120({
    label: "操作",
    width: "200",
    fixed: "right",
}));
const __VLS_122 = __VLS_121({
    label: "操作",
    width: "200",
    fixed: "right",
}, ...__VLS_functionalComponentArgsRest(__VLS_121));
__VLS_123.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_123.slots;
    const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
    const __VLS_124 = {}.ElSpace;
    /** @type {[typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, ]} */ ;
    // @ts-ignore
    const __VLS_125 = __VLS_asFunctionalComponent(__VLS_124, new __VLS_124({
        wrap: true,
    }));
    const __VLS_126 = __VLS_125({
        wrap: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_125));
    __VLS_127.slots.default;
    const __VLS_128 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_129 = __VLS_asFunctionalComponent(__VLS_128, new __VLS_128({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }));
    const __VLS_130 = __VLS_129({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_129));
    let __VLS_132;
    let __VLS_133;
    let __VLS_134;
    const __VLS_135 = {
        onClick: (...[$event]) => {
            __VLS_ctx.openCreate(row.id);
        }
    };
    __VLS_131.slots.default;
    var __VLS_131;
    const __VLS_136 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_137 = __VLS_asFunctionalComponent(__VLS_136, new __VLS_136({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }));
    const __VLS_138 = __VLS_137({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_137));
    let __VLS_140;
    let __VLS_141;
    let __VLS_142;
    const __VLS_143 = {
        onClick: (...[$event]) => {
            __VLS_ctx.openEdit(row);
        }
    };
    __VLS_139.slots.default;
    var __VLS_139;
    const __VLS_144 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_145 = __VLS_asFunctionalComponent(__VLS_144, new __VLS_144({
        ...{ 'onClick': {} },
        text: true,
        type: "danger",
    }));
    const __VLS_146 = __VLS_145({
        ...{ 'onClick': {} },
        text: true,
        type: "danger",
    }, ...__VLS_functionalComponentArgsRest(__VLS_145));
    let __VLS_148;
    let __VLS_149;
    let __VLS_150;
    const __VLS_151 = {
        onClick: (...[$event]) => {
            __VLS_ctx.confirmRemove(row);
        }
    };
    __VLS_147.slots.default;
    var __VLS_147;
    var __VLS_127;
}
var __VLS_123;
var __VLS_87;
var __VLS_83;
const __VLS_152 = {}.ElDialog;
/** @type {[typeof __VLS_components.ElDialog, typeof __VLS_components.elDialog, typeof __VLS_components.ElDialog, typeof __VLS_components.elDialog, ]} */ ;
// @ts-ignore
const __VLS_153 = __VLS_asFunctionalComponent(__VLS_152, new __VLS_152({
    ...{ 'onClosed': {} },
    modelValue: (__VLS_ctx.dialogVisible),
    title: (__VLS_ctx.dialogTitle),
    width: "600px",
}));
const __VLS_154 = __VLS_153({
    ...{ 'onClosed': {} },
    modelValue: (__VLS_ctx.dialogVisible),
    title: (__VLS_ctx.dialogTitle),
    width: "600px",
}, ...__VLS_functionalComponentArgsRest(__VLS_153));
let __VLS_156;
let __VLS_157;
let __VLS_158;
const __VLS_159 = {
    onClosed: (__VLS_ctx.resetPermForm)
};
__VLS_155.slots.default;
const __VLS_160 = {}.ElForm;
/** @type {[typeof __VLS_components.ElForm, typeof __VLS_components.elForm, typeof __VLS_components.ElForm, typeof __VLS_components.elForm, ]} */ ;
// @ts-ignore
const __VLS_161 = __VLS_asFunctionalComponent(__VLS_160, new __VLS_160({
    ref: "permFormRef",
    model: (__VLS_ctx.permForm),
    rules: (__VLS_ctx.permRules),
    labelPosition: "top",
}));
const __VLS_162 = __VLS_161({
    ref: "permFormRef",
    model: (__VLS_ctx.permForm),
    rules: (__VLS_ctx.permRules),
    labelPosition: "top",
}, ...__VLS_functionalComponentArgsRest(__VLS_161));
/** @type {typeof __VLS_ctx.permFormRef} */ ;
var __VLS_164 = {};
__VLS_163.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "perm-form-grid" },
});
const __VLS_166 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_167 = __VLS_asFunctionalComponent(__VLS_166, new __VLS_166({
    label: "权限码",
    prop: "permissionCode",
}));
const __VLS_168 = __VLS_167({
    label: "权限码",
    prop: "permissionCode",
}, ...__VLS_functionalComponentArgsRest(__VLS_167));
__VLS_169.slots.default;
const __VLS_170 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_171 = __VLS_asFunctionalComponent(__VLS_170, new __VLS_170({
    modelValue: (__VLS_ctx.permForm.permissionCode),
    placeholder: "例：poll:manage",
    maxlength: "100",
}));
const __VLS_172 = __VLS_171({
    modelValue: (__VLS_ctx.permForm.permissionCode),
    placeholder: "例：poll:manage",
    maxlength: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_171));
var __VLS_169;
const __VLS_174 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_175 = __VLS_asFunctionalComponent(__VLS_174, new __VLS_174({
    label: "权限名称",
    prop: "permissionName",
}));
const __VLS_176 = __VLS_175({
    label: "权限名称",
    prop: "permissionName",
}, ...__VLS_functionalComponentArgsRest(__VLS_175));
__VLS_177.slots.default;
const __VLS_178 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_179 = __VLS_asFunctionalComponent(__VLS_178, new __VLS_178({
    modelValue: (__VLS_ctx.permForm.permissionName),
    placeholder: "请输入权限名称",
    maxlength: "100",
}));
const __VLS_180 = __VLS_179({
    modelValue: (__VLS_ctx.permForm.permissionName),
    placeholder: "请输入权限名称",
    maxlength: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_179));
var __VLS_177;
const __VLS_182 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_183 = __VLS_asFunctionalComponent(__VLS_182, new __VLS_182({
    label: "资源类型",
    prop: "resourceType",
}));
const __VLS_184 = __VLS_183({
    label: "资源类型",
    prop: "resourceType",
}, ...__VLS_functionalComponentArgsRest(__VLS_183));
__VLS_185.slots.default;
const __VLS_186 = {}.ElSelect;
/** @type {[typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, ]} */ ;
// @ts-ignore
const __VLS_187 = __VLS_asFunctionalComponent(__VLS_186, new __VLS_186({
    modelValue: (__VLS_ctx.permForm.resourceType),
    ...{ style: {} },
}));
const __VLS_188 = __VLS_187({
    modelValue: (__VLS_ctx.permForm.resourceType),
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_187));
__VLS_189.slots.default;
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.resourceTypeOptions))) {
    const __VLS_190 = {}.ElOption;
    /** @type {[typeof __VLS_components.ElOption, typeof __VLS_components.elOption, ]} */ ;
    // @ts-ignore
    const __VLS_191 = __VLS_asFunctionalComponent(__VLS_190, new __VLS_190({
        key: (item.value),
        label: (item.label),
        value: (item.value),
    }));
    const __VLS_192 = __VLS_191({
        key: (item.value),
        label: (item.label),
        value: (item.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_191));
}
var __VLS_189;
var __VLS_185;
const __VLS_194 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_195 = __VLS_asFunctionalComponent(__VLS_194, new __VLS_194({
    label: "排序权重",
    prop: "sortOrder",
}));
const __VLS_196 = __VLS_195({
    label: "排序权重",
    prop: "sortOrder",
}, ...__VLS_functionalComponentArgsRest(__VLS_195));
__VLS_197.slots.default;
const __VLS_198 = {}.ElInputNumber;
/** @type {[typeof __VLS_components.ElInputNumber, typeof __VLS_components.elInputNumber, ]} */ ;
// @ts-ignore
const __VLS_199 = __VLS_asFunctionalComponent(__VLS_198, new __VLS_198({
    modelValue: (__VLS_ctx.permForm.sortOrder),
    min: (0),
    max: (9999),
    controlsPosition: "right",
    ...{ style: {} },
}));
const __VLS_200 = __VLS_199({
    modelValue: (__VLS_ctx.permForm.sortOrder),
    min: (0),
    max: (9999),
    controlsPosition: "right",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_199));
var __VLS_197;
const __VLS_202 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_203 = __VLS_asFunctionalComponent(__VLS_202, new __VLS_202({
    label: "请求方法",
    prop: "requestMethod",
}));
const __VLS_204 = __VLS_203({
    label: "请求方法",
    prop: "requestMethod",
}, ...__VLS_functionalComponentArgsRest(__VLS_203));
__VLS_205.slots.default;
const __VLS_206 = {}.ElSelect;
/** @type {[typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, ]} */ ;
// @ts-ignore
const __VLS_207 = __VLS_asFunctionalComponent(__VLS_206, new __VLS_206({
    modelValue: (__VLS_ctx.permForm.requestMethod),
    placeholder: "无",
    clearable: true,
    ...{ style: {} },
}));
const __VLS_208 = __VLS_207({
    modelValue: (__VLS_ctx.permForm.requestMethod),
    placeholder: "无",
    clearable: true,
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_207));
__VLS_209.slots.default;
for (const [m] of __VLS_getVForSourceType((__VLS_ctx.httpMethods))) {
    const __VLS_210 = {}.ElOption;
    /** @type {[typeof __VLS_components.ElOption, typeof __VLS_components.elOption, ]} */ ;
    // @ts-ignore
    const __VLS_211 = __VLS_asFunctionalComponent(__VLS_210, new __VLS_210({
        key: (m),
        label: (m),
        value: (m),
    }));
    const __VLS_212 = __VLS_211({
        key: (m),
        label: (m),
        value: (m),
    }, ...__VLS_functionalComponentArgsRest(__VLS_211));
}
var __VLS_209;
var __VLS_205;
const __VLS_214 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_215 = __VLS_asFunctionalComponent(__VLS_214, new __VLS_214({
    label: "状态",
    prop: "status",
}));
const __VLS_216 = __VLS_215({
    label: "状态",
    prop: "status",
}, ...__VLS_functionalComponentArgsRest(__VLS_215));
__VLS_217.slots.default;
const __VLS_218 = {}.ElRadioGroup;
/** @type {[typeof __VLS_components.ElRadioGroup, typeof __VLS_components.elRadioGroup, typeof __VLS_components.ElRadioGroup, typeof __VLS_components.elRadioGroup, ]} */ ;
// @ts-ignore
const __VLS_219 = __VLS_asFunctionalComponent(__VLS_218, new __VLS_218({
    modelValue: (__VLS_ctx.permForm.status),
}));
const __VLS_220 = __VLS_219({
    modelValue: (__VLS_ctx.permForm.status),
}, ...__VLS_functionalComponentArgsRest(__VLS_219));
__VLS_221.slots.default;
const __VLS_222 = {}.ElRadioButton;
/** @type {[typeof __VLS_components.ElRadioButton, typeof __VLS_components.elRadioButton, typeof __VLS_components.ElRadioButton, typeof __VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
const __VLS_223 = __VLS_asFunctionalComponent(__VLS_222, new __VLS_222({
    value: (1),
}));
const __VLS_224 = __VLS_223({
    value: (1),
}, ...__VLS_functionalComponentArgsRest(__VLS_223));
__VLS_225.slots.default;
var __VLS_225;
const __VLS_226 = {}.ElRadioButton;
/** @type {[typeof __VLS_components.ElRadioButton, typeof __VLS_components.elRadioButton, typeof __VLS_components.ElRadioButton, typeof __VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
const __VLS_227 = __VLS_asFunctionalComponent(__VLS_226, new __VLS_226({
    value: (0),
}));
const __VLS_228 = __VLS_227({
    value: (0),
}, ...__VLS_functionalComponentArgsRest(__VLS_227));
__VLS_229.slots.default;
var __VLS_229;
var __VLS_221;
var __VLS_217;
const __VLS_230 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_231 = __VLS_asFunctionalComponent(__VLS_230, new __VLS_230({
    label: "请求路径",
    prop: "requestPath",
}));
const __VLS_232 = __VLS_231({
    label: "请求路径",
    prop: "requestPath",
}, ...__VLS_functionalComponentArgsRest(__VLS_231));
__VLS_233.slots.default;
const __VLS_234 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_235 = __VLS_asFunctionalComponent(__VLS_234, new __VLS_234({
    modelValue: (__VLS_ctx.permForm.requestPath),
    placeholder: "例：/api/admin/polls",
    maxlength: "255",
}));
const __VLS_236 = __VLS_235({
    modelValue: (__VLS_ctx.permForm.requestPath),
    placeholder: "例：/api/admin/polls",
    maxlength: "255",
}, ...__VLS_functionalComponentArgsRest(__VLS_235));
var __VLS_233;
var __VLS_163;
{
    const { footer: __VLS_thisSlot } = __VLS_155.slots;
    const __VLS_238 = {}.ElSpace;
    /** @type {[typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, ]} */ ;
    // @ts-ignore
    const __VLS_239 = __VLS_asFunctionalComponent(__VLS_238, new __VLS_238({}));
    const __VLS_240 = __VLS_239({}, ...__VLS_functionalComponentArgsRest(__VLS_239));
    __VLS_241.slots.default;
    const __VLS_242 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_243 = __VLS_asFunctionalComponent(__VLS_242, new __VLS_242({
        ...{ 'onClick': {} },
    }));
    const __VLS_244 = __VLS_243({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_243));
    let __VLS_246;
    let __VLS_247;
    let __VLS_248;
    const __VLS_249 = {
        onClick: (...[$event]) => {
            __VLS_ctx.dialogVisible = false;
        }
    };
    __VLS_245.slots.default;
    var __VLS_245;
    const __VLS_250 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_251 = __VLS_asFunctionalComponent(__VLS_250, new __VLS_250({
        ...{ 'onClick': {} },
        type: "primary",
        loading: (__VLS_ctx.saving),
    }));
    const __VLS_252 = __VLS_251({
        ...{ 'onClick': {} },
        type: "primary",
        loading: (__VLS_ctx.saving),
    }, ...__VLS_functionalComponentArgsRest(__VLS_251));
    let __VLS_254;
    let __VLS_255;
    let __VLS_256;
    const __VLS_257 = {
        onClick: (__VLS_ctx.handleSave)
    };
    __VLS_253.slots.default;
    var __VLS_253;
    var __VLS_241;
}
var __VLS_155;
/** @type {__VLS_StyleScopedClasses['admin-page']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-filter']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-table']} */ ;
/** @type {__VLS_StyleScopedClasses['perm-form-grid']} */ ;
// @ts-ignore
var __VLS_165 = __VLS_164;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            httpMethods: httpMethods,
            resourceTypeOptions: resourceTypeOptions,
            loading: loading,
            saving: saving,
            dialogVisible: dialogVisible,
            permFormRef: permFormRef,
            query: query,
            permForm: permForm,
            permRules: permRules,
            dialogTitle: dialogTitle,
            filteredTree: filteredTree,
            resetQuery: resetQuery,
            resetPermForm: resetPermForm,
            openCreate: openCreate,
            openEdit: openEdit,
            loadTree: loadTree,
            handleSave: handleSave,
            confirmRemove: confirmRemove,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
