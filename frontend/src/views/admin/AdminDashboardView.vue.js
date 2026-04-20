import { computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import ChartWrapper from '@/components/chart/ChartWrapper.vue';
import { fetchAdminDashboardOverview } from '@/api/admin';
import { useAuthStore } from '@/store/auth';
import { formatNumber } from '@/utils/format';
import { getPollStatusLabel } from '@/utils/poll';
const auth = useAuthStore();
const router = useRouter();
const overview = ref(null);
const trendDays = ref(7);
const topN = ref(5);
const trendOptions = [
    { label: '近 7 天', value: 7 },
    { label: '近 14 天', value: 14 },
    { label: '近 30 天', value: 30 },
];
const topOptions = [
    { label: 'Top 5', value: 5 },
    { label: 'Top 10', value: 10 },
    { label: 'Top 20', value: 20 },
];
async function loadOverview() {
    overview.value = await fetchAdminDashboardOverview(trendDays.value, topN.value);
}
watch([trendDays, topN], loadOverview, { immediate: true });
const metricCards = computed(() => {
    const data = overview.value;
    return [
        { label: '用户总数', value: formatNumber(data?.totalUsers), hint: '当前系统累计用户' },
        { label: '测评总数', value: formatNumber(data?.totalPolls), hint: '所有测评与问卷' },
        { label: '投票总数', value: formatNumber(data?.totalVotes), hint: '系统累计投票记录' },
        { label: '进行中', value: formatNumber(data?.activePolls), hint: '可参与的测评数量' },
    ];
});
const topPolls = computed(() => overview.value?.topPolls ?? []);
const canManagePolls = computed(() => auth.permissions.includes('poll:manage'));
const canExportResults = computed(() => auth.permissions.includes('result:export'));
const trendChartOption = computed(() => {
    const trend = overview.value?.voteTrend ?? [];
    if (!trend.length) {
        return null;
    }
    return {
        grid: { left: 16, right: 20, top: 28, bottom: 18, containLabel: true },
        tooltip: { trigger: 'axis' },
        xAxis: {
            type: 'category',
            data: trend.map((item) => item.day),
            axisLabel: { color: '#64748b' },
        },
        yAxis: {
            type: 'value',
            axisLabel: { color: '#64748b' },
            splitLine: { lineStyle: { color: 'rgba(15, 23, 42, 0.08)' } },
        },
        series: [
            {
                type: 'line',
                data: trend.map((item) => item.voteCount),
                smooth: true,
                symbolSize: 10,
                lineStyle: { width: 3, color: '#2563eb' },
                areaStyle: { color: 'rgba(37, 99, 235, 0.18)' },
                itemStyle: { color: '#2563eb' },
            },
        ],
    };
});
const statusChartOption = computed(() => {
    const stats = overview.value?.pollStatusStats ?? [];
    if (!stats.length) {
        return null;
    }
    return {
        tooltip: { trigger: 'item' },
        legend: { bottom: 0 },
        series: [
            {
                type: 'pie',
                radius: ['38%', '68%'],
                center: ['50%', '46%'],
                data: stats.map((item) => ({
                    name: getPollStatusLabel(item.code),
                    value: item.count,
                })),
                label: {
                    formatter: '{b}\n{c}',
                },
            },
        ],
    };
});
function goList() {
    router.push('/admin/evaluation/list');
}
function goProfile() {
    router.push('/admin/profile');
}
function goCreate() {
    router.push('/admin/evaluation/create');
}
function goExport() {
    router.push('/admin/export');
}
function goDetail(id) {
    router.push(`/admin/evaluation/detail/${id}`);
}
function goResult(id) {
    router.push(`/admin/evaluation/result/${id}`);
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['admin-page']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-page']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-metric-card']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-metric-card']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-panel']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-panel']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-panel']} */ ;
/** @type {__VLS_StyleScopedClasses['el-table']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-metrics']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-charts']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-metrics']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-charts']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-page" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-metrics" },
});
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.metricCards))) {
    const __VLS_0 = {}.ElCard;
    /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        key: (item.label),
        shadow: "never",
        ...{ class: "card-surface admin-metric-card" },
    }));
    const __VLS_2 = __VLS_1({
        key: (item.label),
        shadow: "never",
        ...{ class: "card-surface admin-metric-card" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_3.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "admin-metric__label" },
    });
    (item.label);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "admin-metric__value" },
    });
    (item.value);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "admin-metric__hint" },
    });
    (item.hint);
    var __VLS_3;
}
const __VLS_4 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
    shadow: "never",
    ...{ class: "card-surface admin-panel" },
}));
const __VLS_6 = __VLS_5({
    shadow: "never",
    ...{ class: "card-surface admin-panel" },
}, ...__VLS_functionalComponentArgsRest(__VLS_5));
__VLS_7.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-section-head" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
const __VLS_8 = {}.ElSpace;
/** @type {[typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, ]} */ ;
// @ts-ignore
const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
    wrap: true,
}));
const __VLS_10 = __VLS_9({
    wrap: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_9));
__VLS_11.slots.default;
const __VLS_12 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    ...{ 'onClick': {} },
    type: "success",
}));
const __VLS_14 = __VLS_13({
    ...{ 'onClick': {} },
    type: "success",
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
let __VLS_16;
let __VLS_17;
let __VLS_18;
const __VLS_19 = {
    onClick: (__VLS_ctx.goProfile)
};
__VLS_15.slots.default;
var __VLS_15;
if (__VLS_ctx.canManagePolls) {
    const __VLS_20 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
        ...{ 'onClick': {} },
    }));
    const __VLS_22 = __VLS_21({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    let __VLS_24;
    let __VLS_25;
    let __VLS_26;
    const __VLS_27 = {
        onClick: (__VLS_ctx.goList)
    };
    __VLS_23.slots.default;
    var __VLS_23;
}
if (__VLS_ctx.canManagePolls) {
    const __VLS_28 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_30 = __VLS_29({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    let __VLS_32;
    let __VLS_33;
    let __VLS_34;
    const __VLS_35 = {
        onClick: (__VLS_ctx.goCreate)
    };
    __VLS_31.slots.default;
    var __VLS_31;
}
if (__VLS_ctx.canExportResults) {
    const __VLS_36 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
        ...{ 'onClick': {} },
        plain: true,
    }));
    const __VLS_38 = __VLS_37({
        ...{ 'onClick': {} },
        plain: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_37));
    let __VLS_40;
    let __VLS_41;
    let __VLS_42;
    const __VLS_43 = {
        onClick: (__VLS_ctx.goExport)
    };
    __VLS_39.slots.default;
    var __VLS_39;
}
const __VLS_44 = {}.ElSelect;
/** @type {[typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, ]} */ ;
// @ts-ignore
const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
    modelValue: (__VLS_ctx.trendDays),
    ...{ style: {} },
}));
const __VLS_46 = __VLS_45({
    modelValue: (__VLS_ctx.trendDays),
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_45));
__VLS_47.slots.default;
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.trendOptions))) {
    const __VLS_48 = {}.ElOption;
    /** @type {[typeof __VLS_components.ElOption, typeof __VLS_components.elOption, ]} */ ;
    // @ts-ignore
    const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
        key: (item.value),
        label: (item.label),
        value: (item.value),
    }));
    const __VLS_50 = __VLS_49({
        key: (item.value),
        label: (item.label),
        value: (item.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_49));
}
var __VLS_47;
const __VLS_52 = {}.ElSelect;
/** @type {[typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, typeof __VLS_components.ElSelect, typeof __VLS_components.elSelect, ]} */ ;
// @ts-ignore
const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
    modelValue: (__VLS_ctx.topN),
    ...{ style: {} },
}));
const __VLS_54 = __VLS_53({
    modelValue: (__VLS_ctx.topN),
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_53));
__VLS_55.slots.default;
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.topOptions))) {
    const __VLS_56 = {}.ElOption;
    /** @type {[typeof __VLS_components.ElOption, typeof __VLS_components.elOption, ]} */ ;
    // @ts-ignore
    const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({
        key: (item.value),
        label: (item.label),
        value: (item.value),
    }));
    const __VLS_58 = __VLS_57({
        key: (item.value),
        label: (item.label),
        value: (item.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_57));
}
var __VLS_55;
var __VLS_11;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-charts" },
});
/** @type {[typeof ChartWrapper, ]} */ ;
// @ts-ignore
const __VLS_60 = __VLS_asFunctionalComponent(ChartWrapper, new ChartWrapper({
    option: (__VLS_ctx.trendChartOption),
    height: "340px",
    emptyText: "暂无投票趋势数据",
}));
const __VLS_61 = __VLS_60({
    option: (__VLS_ctx.trendChartOption),
    height: "340px",
    emptyText: "暂无投票趋势数据",
}, ...__VLS_functionalComponentArgsRest(__VLS_60));
/** @type {[typeof ChartWrapper, ]} */ ;
// @ts-ignore
const __VLS_63 = __VLS_asFunctionalComponent(ChartWrapper, new ChartWrapper({
    option: (__VLS_ctx.statusChartOption),
    height: "340px",
    emptyText: "暂无状态统计数据",
}));
const __VLS_64 = __VLS_63({
    option: (__VLS_ctx.statusChartOption),
    height: "340px",
    emptyText: "暂无状态统计数据",
}, ...__VLS_functionalComponentArgsRest(__VLS_63));
var __VLS_7;
const __VLS_66 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
    shadow: "never",
    ...{ class: "card-surface admin-panel" },
}));
const __VLS_68 = __VLS_67({
    shadow: "never",
    ...{ class: "card-surface admin-panel" },
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
__VLS_69.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "admin-section-head" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
if (__VLS_ctx.canManagePolls) {
    const __VLS_70 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_71 = __VLS_asFunctionalComponent(__VLS_70, new __VLS_70({
        ...{ 'onClick': {} },
        plain: true,
    }));
    const __VLS_72 = __VLS_71({
        ...{ 'onClick': {} },
        plain: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_71));
    let __VLS_74;
    let __VLS_75;
    let __VLS_76;
    const __VLS_77 = {
        onClick: (__VLS_ctx.goList)
    };
    __VLS_73.slots.default;
    var __VLS_73;
}
const __VLS_78 = {}.ElTable;
/** @type {[typeof __VLS_components.ElTable, typeof __VLS_components.elTable, typeof __VLS_components.ElTable, typeof __VLS_components.elTable, ]} */ ;
// @ts-ignore
const __VLS_79 = __VLS_asFunctionalComponent(__VLS_78, new __VLS_78({
    data: (__VLS_ctx.topPolls),
    stripe: true,
    ...{ class: "admin-table" },
}));
const __VLS_80 = __VLS_79({
    data: (__VLS_ctx.topPolls),
    stripe: true,
    ...{ class: "admin-table" },
}, ...__VLS_functionalComponentArgsRest(__VLS_79));
__VLS_81.slots.default;
const __VLS_82 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_83 = __VLS_asFunctionalComponent(__VLS_82, new __VLS_82({
    prop: "title",
    label: "标题",
    minWidth: "220",
}));
const __VLS_84 = __VLS_83({
    prop: "title",
    label: "标题",
    minWidth: "220",
}, ...__VLS_functionalComponentArgsRest(__VLS_83));
const __VLS_86 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_87 = __VLS_asFunctionalComponent(__VLS_86, new __VLS_86({
    prop: "pollTypeLabel",
    label: "类型",
    width: "110",
}));
const __VLS_88 = __VLS_87({
    prop: "pollTypeLabel",
    label: "类型",
    width: "110",
}, ...__VLS_functionalComponentArgsRest(__VLS_87));
const __VLS_90 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_91 = __VLS_asFunctionalComponent(__VLS_90, new __VLS_90({
    prop: "statusLabel",
    label: "状态",
    width: "110",
}));
const __VLS_92 = __VLS_91({
    prop: "statusLabel",
    label: "状态",
    width: "110",
}, ...__VLS_functionalComponentArgsRest(__VLS_91));
const __VLS_94 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_95 = __VLS_asFunctionalComponent(__VLS_94, new __VLS_94({
    label: "匿名",
    width: "90",
}));
const __VLS_96 = __VLS_95({
    label: "匿名",
    width: "90",
}, ...__VLS_functionalComponentArgsRest(__VLS_95));
__VLS_97.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_97.slots;
    const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
    const __VLS_98 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_99 = __VLS_asFunctionalComponent(__VLS_98, new __VLS_98({
        effect: "plain",
        type: (row.anonymous ? 'success' : 'info'),
    }));
    const __VLS_100 = __VLS_99({
        effect: "plain",
        type: (row.anonymous ? 'success' : 'info'),
    }, ...__VLS_functionalComponentArgsRest(__VLS_99));
    __VLS_101.slots.default;
    (row.anonymous ? '是' : '否');
    var __VLS_101;
}
var __VLS_97;
const __VLS_102 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_103 = __VLS_asFunctionalComponent(__VLS_102, new __VLS_102({
    label: "投票数",
    width: "120",
    align: "right",
}));
const __VLS_104 = __VLS_103({
    label: "投票数",
    width: "120",
    align: "right",
}, ...__VLS_functionalComponentArgsRest(__VLS_103));
__VLS_105.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_105.slots;
    const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
    (__VLS_ctx.formatNumber(row.voteCount));
}
var __VLS_105;
const __VLS_106 = {}.ElTableColumn;
/** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
const __VLS_107 = __VLS_asFunctionalComponent(__VLS_106, new __VLS_106({
    label: "操作",
    width: "220",
    fixed: "right",
}));
const __VLS_108 = __VLS_107({
    label: "操作",
    width: "220",
    fixed: "right",
}, ...__VLS_functionalComponentArgsRest(__VLS_107));
__VLS_109.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_109.slots;
    const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
    const __VLS_110 = {}.ElSpace;
    /** @type {[typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, ]} */ ;
    // @ts-ignore
    const __VLS_111 = __VLS_asFunctionalComponent(__VLS_110, new __VLS_110({
        wrap: true,
    }));
    const __VLS_112 = __VLS_111({
        wrap: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_111));
    __VLS_113.slots.default;
    const __VLS_114 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_115 = __VLS_asFunctionalComponent(__VLS_114, new __VLS_114({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }));
    const __VLS_116 = __VLS_115({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_115));
    let __VLS_118;
    let __VLS_119;
    let __VLS_120;
    const __VLS_121 = {
        onClick: (...[$event]) => {
            __VLS_ctx.goDetail(row.pollId);
        }
    };
    __VLS_117.slots.default;
    var __VLS_117;
    const __VLS_122 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_123 = __VLS_asFunctionalComponent(__VLS_122, new __VLS_122({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }));
    const __VLS_124 = __VLS_123({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_123));
    let __VLS_126;
    let __VLS_127;
    let __VLS_128;
    const __VLS_129 = {
        onClick: (...[$event]) => {
            __VLS_ctx.goResult(row.pollId);
        }
    };
    __VLS_125.slots.default;
    var __VLS_125;
    var __VLS_113;
}
var __VLS_109;
var __VLS_81;
var __VLS_69;
/** @type {__VLS_StyleScopedClasses['admin-page']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-metrics']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-metric-card']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-metric__label']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-metric__value']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-metric__hint']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-panel']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-charts']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-panel']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['admin-table']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ChartWrapper: ChartWrapper,
            formatNumber: formatNumber,
            trendDays: trendDays,
            topN: topN,
            trendOptions: trendOptions,
            topOptions: topOptions,
            metricCards: metricCards,
            topPolls: topPolls,
            canManagePolls: canManagePolls,
            canExportResults: canExportResults,
            trendChartOption: trendChartOption,
            statusChartOption: statusChartOption,
            goList: goList,
            goProfile: goProfile,
            goCreate: goCreate,
            goExport: goExport,
            goDetail: goDetail,
            goResult: goResult,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
