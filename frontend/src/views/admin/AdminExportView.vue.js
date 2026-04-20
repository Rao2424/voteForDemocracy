import { onMounted, reactive, ref } from 'vue';
import { computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { exportAdminPollResult, fetchAdminPollDetail, fetchAdminPollPage } from '@/api/admin';
import { downloadBlob } from '@/utils/download';
import { formatDateTime, formatNumber } from '@/utils/format';
const route = useRoute();
const router = useRouter();
const records = ref([]);
const total = ref(0);
const exportingId = ref(null);
const selectedPoll = ref(null);
const selectedExporting = ref(false);
const topN = ref(10);
const query = reactive({
    keyword: '',
    pageNo: 1,
    pageSize: 10,
});
const selectedPollId = computed(() => {
    const value = route.query.pollId;
    const raw = Array.isArray(value) ? value[0] : value;
    const id = Number(raw);
    return Number.isFinite(id) ? id : null;
});
function statusTagType(status) {
    switch (status) {
        case 0:
            return 'info';
        case 1:
            return 'warning';
        case 2:
            return 'success';
        case 3:
            return 'danger';
        default:
            return 'info';
    }
}
async function loadPage() {
    const page = await fetchAdminPollPage({
        keyword: query.keyword?.trim() || undefined,
        pageNo: query.pageNo,
        pageSize: query.pageSize,
    });
    records.value = page.records;
    total.value = page.total;
}
async function loadSelectedPoll() {
    if (!selectedPollId.value) {
        selectedPoll.value = null;
        return;
    }
    selectedPoll.value = await fetchAdminPollDetail(selectedPollId.value);
}
function handlePageChange(pageNo) {
    query.pageNo = pageNo;
    void loadPage();
}
function handleSizeChange(pageSize) {
    query.pageSize = pageSize;
    query.pageNo = 1;
    void loadPage();
}
function goBack() {
    router.push('/admin/evaluation/list');
}
async function downloadSelected() {
    if (!selectedPoll.value) {
        return;
    }
    selectedExporting.value = true;
    try {
        const blob = await exportAdminPollResult(selectedPoll.value.id, topN.value);
        downloadBlob(blob, `${selectedPoll.value.title}-结果导出.xlsx`);
        ElMessage.success('导出已开始下载');
    }
    finally {
        selectedExporting.value = false;
    }
}
async function download(id, title) {
    exportingId.value = id;
    try {
        const blob = await exportAdminPollResult(id, topN.value);
        downloadBlob(blob, `${title}-结果导出.xlsx`);
        ElMessage.success('导出已开始下载');
    }
    finally {
        exportingId.value = null;
    }
}
watch(selectedPollId, loadSelectedPoll, { immediate: true });
onMounted(() => {
    void loadPage();
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-pagination']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-page" },
});
if (__VLS_ctx.selectedPoll) {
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
    (__VLS_ctx.selectedPoll.title);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
    (__VLS_ctx.selectedPoll.description || '该测评暂无描述');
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
    const __VLS_8 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        effect: "plain",
        type: (__VLS_ctx.statusTagType(__VLS_ctx.selectedPoll.status)),
    }));
    const __VLS_10 = __VLS_9({
        effect: "plain",
        type: (__VLS_ctx.statusTagType(__VLS_ctx.selectedPoll.status)),
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_11.slots.default;
    (__VLS_ctx.selectedPoll.statusLabel);
    var __VLS_11;
    const __VLS_12 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
        effect: "plain",
    }));
    const __VLS_14 = __VLS_13({
        effect: "plain",
    }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    __VLS_15.slots.default;
    (__VLS_ctx.selectedPoll.pollTypeLabel);
    var __VLS_15;
    const __VLS_16 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        ...{ 'onClick': {} },
        type: "primary",
        loading: (__VLS_ctx.selectedExporting),
    }));
    const __VLS_18 = __VLS_17({
        ...{ 'onClick': {} },
        type: "primary",
        loading: (__VLS_ctx.selectedExporting),
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    let __VLS_20;
    let __VLS_21;
    let __VLS_22;
    const __VLS_23 = {
        onClick: (__VLS_ctx.downloadSelected)
    };
    __VLS_19.slots.default;
    var __VLS_19;
    var __VLS_7;
    var __VLS_3;
}
const __VLS_24 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
    shadow: "never",
    ...{ class: "card-surface" },
}));
const __VLS_26 = __VLS_25({
    shadow: "never",
    ...{ class: "card-surface" },
}, ...__VLS_functionalComponentArgsRest(__VLS_25));
__VLS_27.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-section-head" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "admin-section-head__eyebrow" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({});
const __VLS_28 = {}.ElSpace;
/** @type {[typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, ]} */ ;
// @ts-ignore
const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
    wrap: true,
}));
const __VLS_30 = __VLS_29({
    wrap: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_29));
__VLS_31.slots.default;
const __VLS_32 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
    ...{ 'onClick': {} },
}));
const __VLS_34 = __VLS_33({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_33));
let __VLS_36;
let __VLS_37;
let __VLS_38;
const __VLS_39 = {
    onClick: (__VLS_ctx.goBack)
};
__VLS_35.slots.default;
var __VLS_35;
const __VLS_40 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_42 = __VLS_41({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_41));
let __VLS_44;
let __VLS_45;
let __VLS_46;
const __VLS_47 = {
    onClick: (__VLS_ctx.loadPage)
};
__VLS_43.slots.default;
var __VLS_43;
var __VLS_31;
const __VLS_48 = {}.ElForm;
/** @type {[typeof __VLS_components.ElForm, typeof __VLS_components.elForm, typeof __VLS_components.ElForm, typeof __VLS_components.elForm, ]} */ ;
// @ts-ignore
const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
    ...{ 'onSubmit': {} },
    inline: (true),
    model: (__VLS_ctx.query),
    ...{ class: "admin-filter" },
}));
const __VLS_50 = __VLS_49({
    ...{ 'onSubmit': {} },
    inline: (true),
    model: (__VLS_ctx.query),
    ...{ class: "admin-filter" },
}, ...__VLS_functionalComponentArgsRest(__VLS_49));
let __VLS_52;
let __VLS_53;
let __VLS_54;
const __VLS_55 = {
    onSubmit: (__VLS_ctx.loadPage)
};
__VLS_51.slots.default;
const __VLS_56 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({
    label: "关键词",
}));
const __VLS_58 = __VLS_57({
    label: "关键词",
}, ...__VLS_functionalComponentArgsRest(__VLS_57));
__VLS_59.slots.default;
const __VLS_60 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
    modelValue: (__VLS_ctx.query.keyword),
    placeholder: "标题或描述",
    clearable: true,
    ...{ style: {} },
}));
const __VLS_62 = __VLS_61({
    modelValue: (__VLS_ctx.query.keyword),
    placeholder: "标题或描述",
    clearable: true,
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_61));
var __VLS_59;
const __VLS_64 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_65 = __VLS_asFunctionalComponent(__VLS_64, new __VLS_64({
    label: "Top N",
}));
const __VLS_66 = __VLS_65({
    label: "Top N",
}, ...__VLS_functionalComponentArgsRest(__VLS_65));
__VLS_67.slots.default;
const __VLS_68 = {}.ElInputNumber;
/** @type {[typeof __VLS_components.ElInputNumber, typeof __VLS_components.elInputNumber, ]} */ ;
// @ts-ignore
const __VLS_69 = __VLS_asFunctionalComponent(__VLS_68, new __VLS_68({
    modelValue: (__VLS_ctx.topN),
    min: (1),
    max: (100),
    controlsPosition: "right",
}));
const __VLS_70 = __VLS_69({
    modelValue: (__VLS_ctx.topN),
    min: (1),
    max: (100),
    controlsPosition: "right",
}, ...__VLS_functionalComponentArgsRest(__VLS_69));
var __VLS_67;
const __VLS_72 = {}.ElFormItem;
/** @type {[typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, typeof __VLS_components.ElFormItem, typeof __VLS_components.elFormItem, ]} */ ;
// @ts-ignore
const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({}));
const __VLS_74 = __VLS_73({}, ...__VLS_functionalComponentArgsRest(__VLS_73));
__VLS_75.slots.default;
const __VLS_76 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_77 = __VLS_asFunctionalComponent(__VLS_76, new __VLS_76({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_78 = __VLS_77({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_77));
let __VLS_80;
let __VLS_81;
let __VLS_82;
const __VLS_83 = {
    onClick: (__VLS_ctx.loadPage)
};
__VLS_79.slots.default;
var __VLS_79;
var __VLS_75;
var __VLS_51;
var __VLS_27;
const __VLS_84 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
    shadow: "never",
    ...{ class: "card-surface" },
}));
const __VLS_86 = __VLS_85({
    shadow: "never",
    ...{ class: "card-surface" },
}, ...__VLS_functionalComponentArgsRest(__VLS_85));
__VLS_87.slots.default;
const __VLS_88 = {}.ElTable;
/** @type {[typeof __VLS_components.ElTable, typeof __VLS_components.elTable, typeof __VLS_components.ElTable, typeof __VLS_components.elTable, ]} */ ;
// @ts-ignore
const __VLS_89 = __VLS_asFunctionalComponent(__VLS_88, new __VLS_88({
    data: (__VLS_ctx.records),
    stripe: true,
    ...{ class: "admin-table" },
}));
const __VLS_90 = __VLS_89({
    data: (__VLS_ctx.records),
    stripe: true,
    ...{ class: "admin-table" },
}, ...__VLS_functionalComponentArgsRest(__VLS_89));
__VLS_91.slots.default;
const __VLS_92 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_93 = __VLS_asFunctionalComponent(__VLS_92, new __VLS_92({
    prop: "title",
    label: "标题",
    minWidth: "240",
}));
const __VLS_94 = __VLS_93({
    prop: "title",
    label: "标题",
    minWidth: "240",
}, ...__VLS_functionalComponentArgsRest(__VLS_93));
const __VLS_96 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
    label: "状态",
    width: "110",
}));
const __VLS_98 = __VLS_97({
    label: "状态",
    width: "110",
}, ...__VLS_functionalComponentArgsRest(__VLS_97));
__VLS_99.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_99.slots;
    const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
    const __VLS_100 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_101 = __VLS_asFunctionalComponent(__VLS_100, new __VLS_100({
        effect: "plain",
        type: (__VLS_ctx.statusTagType(row.status)),
    }));
    const __VLS_102 = __VLS_101({
        effect: "plain",
        type: (__VLS_ctx.statusTagType(row.status)),
    }, ...__VLS_functionalComponentArgsRest(__VLS_101));
    __VLS_103.slots.default;
    (row.statusLabel);
    var __VLS_103;
}
var __VLS_99;
const __VLS_104 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_105 = __VLS_asFunctionalComponent(__VLS_104, new __VLS_104({
    label: "类型",
    width: "110",
}));
const __VLS_106 = __VLS_105({
    label: "类型",
    width: "110",
}, ...__VLS_functionalComponentArgsRest(__VLS_105));
__VLS_107.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_107.slots;
    const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
    const __VLS_108 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_109 = __VLS_asFunctionalComponent(__VLS_108, new __VLS_108({
        effect: "plain",
    }));
    const __VLS_110 = __VLS_109({
        effect: "plain",
    }, ...__VLS_functionalComponentArgsRest(__VLS_109));
    __VLS_111.slots.default;
    (row.pollTypeLabel);
    var __VLS_111;
}
var __VLS_107;
const __VLS_112 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_113 = __VLS_asFunctionalComponent(__VLS_112, new __VLS_112({
    label: "投票数",
    width: "120",
    align: "right",
}));
const __VLS_114 = __VLS_113({
    label: "投票数",
    width: "120",
    align: "right",
}, ...__VLS_functionalComponentArgsRest(__VLS_113));
__VLS_115.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_115.slots;
    const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
    (__VLS_ctx.formatNumber(row.voteCount));
}
var __VLS_115;
const __VLS_116 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_117 = __VLS_asFunctionalComponent(__VLS_116, new __VLS_116({
    label: "结束时间",
    width: "180",
}));
const __VLS_118 = __VLS_117({
    label: "结束时间",
    width: "180",
}, ...__VLS_functionalComponentArgsRest(__VLS_117));
__VLS_119.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_119.slots;
    const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
    (__VLS_ctx.formatDateTime(row.endTime));
}
var __VLS_119;
const __VLS_120 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_121 = __VLS_asFunctionalComponent(__VLS_120, new __VLS_120({
    label: "导出",
    width: "150",
    fixed: "right",
}));
const __VLS_122 = __VLS_121({
    label: "导出",
    width: "150",
    fixed: "right",
}, ...__VLS_functionalComponentArgsRest(__VLS_121));
__VLS_123.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_123.slots;
    const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
    const __VLS_124 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_125 = __VLS_asFunctionalComponent(__VLS_124, new __VLS_124({
        ...{ 'onClick': {} },
        type: "primary",
        text: true,
        loading: (__VLS_ctx.exportingId === row.id),
    }));
    const __VLS_126 = __VLS_125({
        ...{ 'onClick': {} },
        type: "primary",
        text: true,
        loading: (__VLS_ctx.exportingId === row.id),
    }, ...__VLS_functionalComponentArgsRest(__VLS_125));
    let __VLS_128;
    let __VLS_129;
    let __VLS_130;
    const __VLS_131 = {
        onClick: (...[$event]) => {
            __VLS_ctx.download(row.id, row.title);
        }
    };
    __VLS_127.slots.default;
    var __VLS_127;
}
var __VLS_123;
var __VLS_91;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-pagination" },
});
const __VLS_132 = {}.ElPagination;
/** @type {[typeof __VLS_components.ElPagination, typeof __VLS_components.elPagination, ]} */ ;
// @ts-ignore
const __VLS_133 = __VLS_asFunctionalComponent(__VLS_132, new __VLS_132({
    ...{ 'onCurrentChange': {} },
    ...{ 'onSizeChange': {} },
    background: true,
    layout: "total, sizes, prev, pager, next, jumper",
    total: (__VLS_ctx.total),
    currentPage: (__VLS_ctx.query.pageNo),
    pageSize: (__VLS_ctx.query.pageSize),
    pageSizes: ([10, 20, 50]),
}));
const __VLS_134 = __VLS_133({
    ...{ 'onCurrentChange': {} },
    ...{ 'onSizeChange': {} },
    background: true,
    layout: "total, sizes, prev, pager, next, jumper",
    total: (__VLS_ctx.total),
    currentPage: (__VLS_ctx.query.pageNo),
    pageSize: (__VLS_ctx.query.pageSize),
    pageSizes: ([10, 20, 50]),
}, ...__VLS_functionalComponentArgsRest(__VLS_133));
let __VLS_136;
let __VLS_137;
let __VLS_138;
const __VLS_139 = {
    onCurrentChange: (__VLS_ctx.handlePageChange)
};
const __VLS_140 = {
    onSizeChange: (__VLS_ctx.handleSizeChange)
};
var __VLS_135;
var __VLS_87;
/** @type {__VLS_StyleScopedClasses['admin-page']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-filter']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-table']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-pagination']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            formatDateTime: formatDateTime,
            formatNumber: formatNumber,
            records: records,
            total: total,
            exportingId: exportingId,
            selectedPoll: selectedPoll,
            selectedExporting: selectedExporting,
            topN: topN,
            query: query,
            statusTagType: statusTagType,
            loadPage: loadPage,
            handlePageChange: handlePageChange,
            handleSizeChange: handleSizeChange,
            goBack: goBack,
            downloadSelected: downloadSelected,
            download: download,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
