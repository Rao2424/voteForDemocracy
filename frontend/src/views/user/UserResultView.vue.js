import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import ChartWrapper from '@/components/chart/ChartWrapper.vue';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
import { fetchPollResult } from '@/api/user';
import { formatNumber, formatPercent } from '@/utils/format';
const route = useRoute();
const router = useRouter();
const loading = ref(true);
const topN = ref(10);
const result = ref(null);
const pollId = computed(() => {
    const raw = route.params.id;
    const value = Array.isArray(raw) ? raw[0] : raw;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
});
const chartOption = computed(() => {
    if (!result.value?.chartPoints?.length) {
        return null;
    }
    const names = result.value.chartPoints.map((item) => item.name);
    const values = result.value.chartPoints.map((item) => item.value ?? 0);
    return {
        tooltip: { trigger: 'axis' },
        grid: { left: 24, right: 24, top: 36, bottom: 32, containLabel: true },
        xAxis: {
            type: 'category',
            data: names,
            axisLabel: { color: '#475569' },
        },
        yAxis: {
            type: 'value',
            axisLabel: { color: '#475569' },
            splitLine: { lineStyle: { color: 'rgba(15, 23, 42, 0.08)' } },
        },
        series: [
            {
                type: 'bar',
                data: values,
                barMaxWidth: 42,
                itemStyle: { color: '#2563eb', borderRadius: [10, 10, 0, 0] },
            },
        ],
    };
});
async function loadResult() {
    if (pollId.value == null) {
        return;
    }
    loading.value = true;
    try {
        result.value = await fetchPollResult(pollId.value, topN.value);
    }
    finally {
        loading.value = false;
    }
}
watch([pollId, topN], () => {
    void loadResult();
}, { immediate: true });
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['user-result__hero-top']} */ ;
/** @type {__VLS_StyleScopedClasses['user-result__toolbar']} */ ;
/** @type {__VLS_StyleScopedClasses['user-result__table-head']} */ ;
/** @type {__VLS_StyleScopedClasses['user-result__hero-actions']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "page-shell user-result" },
});
const __VLS_0 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    shadow: "never",
    ...{ class: "card-surface user-result__hero" },
}));
const __VLS_2 = __VLS_1({
    shadow: "never",
    ...{ class: "card-surface user-result__hero" },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-result__hero-top" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "page-shell__eyebrow" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({
    ...{ class: "page-title" },
});
(__VLS_ctx.result?.title || '评测结果');
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-result__hero-actions" },
});
const __VLS_4 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
    ...{ 'onClick': {} },
}));
const __VLS_6 = __VLS_5({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_5));
let __VLS_8;
let __VLS_9;
let __VLS_10;
const __VLS_11 = {
    onClick: (...[$event]) => {
        __VLS_ctx.router.back();
    }
};
__VLS_7.slots.default;
var __VLS_7;
if (__VLS_ctx.pollId) {
    const __VLS_12 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_14 = __VLS_13({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    let __VLS_16;
    let __VLS_17;
    let __VLS_18;
    const __VLS_19 = {
        onClick: (...[$event]) => {
            if (!(__VLS_ctx.pollId))
                return;
            __VLS_ctx.router.push(`/user/evaluation/${__VLS_ctx.pollId}`);
        }
    };
    __VLS_15.slots.default;
    var __VLS_15;
}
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
    onClick: (...[$event]) => {
        __VLS_ctx.router.push('/user/home');
    }
};
__VLS_23.slots.default;
var __VLS_23;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-result__meta" },
});
const __VLS_28 = {}.ElTag;
/** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
// @ts-ignore
const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
    effect: "plain",
}));
const __VLS_30 = __VLS_29({
    effect: "plain",
}, ...__VLS_functionalComponentArgsRest(__VLS_29));
__VLS_31.slots.default;
(__VLS_ctx.result?.pollTypeLabel || '未知类型');
var __VLS_31;
const __VLS_32 = {}.ElTag;
/** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
// @ts-ignore
const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
    effect: "plain",
    type: (__VLS_ctx.result?.status === 2 ? 'success' : __VLS_ctx.result?.status === 1 ? 'warning' : 'info'),
}));
const __VLS_34 = __VLS_33({
    effect: "plain",
    type: (__VLS_ctx.result?.status === 2 ? 'success' : __VLS_ctx.result?.status === 1 ? 'warning' : 'info'),
}, ...__VLS_functionalComponentArgsRest(__VLS_33));
__VLS_35.slots.default;
(__VLS_ctx.result?.statusLabel || '未知状态');
var __VLS_35;
if (__VLS_ctx.result?.anonymous) {
    const __VLS_36 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
        effect: "plain",
        type: "warning",
    }));
    const __VLS_38 = __VLS_37({
        effect: "plain",
        type: "warning",
    }, ...__VLS_functionalComponentArgsRest(__VLS_37));
    __VLS_39.slots.default;
    var __VLS_39;
}
const __VLS_40 = {}.ElTag;
/** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
// @ts-ignore
const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
    effect: "plain",
    type: "info",
}));
const __VLS_42 = __VLS_41({
    effect: "plain",
    type: "info",
}, ...__VLS_functionalComponentArgsRest(__VLS_41));
__VLS_43.slots.default;
(__VLS_ctx.result?.totalVotes ?? 0);
var __VLS_43;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-result__toolbar" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-result__toolbar-item" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
const __VLS_44 = {}.ElInputNumber;
/** @type {[typeof __VLS_components.ElInputNumber, typeof __VLS_components.elInputNumber, ]} */ ;
// @ts-ignore
const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
    modelValue: (__VLS_ctx.topN),
    min: (1),
    max: (100),
    controlsPosition: "right",
}));
const __VLS_46 = __VLS_45({
    modelValue: (__VLS_ctx.topN),
    min: (1),
    max: (100),
    controlsPosition: "right",
}, ...__VLS_functionalComponentArgsRest(__VLS_45));
const __VLS_48 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
    ...{ 'onClick': {} },
    loading: (__VLS_ctx.loading),
    type: "primary",
}));
const __VLS_50 = __VLS_49({
    ...{ 'onClick': {} },
    loading: (__VLS_ctx.loading),
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_49));
let __VLS_52;
let __VLS_53;
let __VLS_54;
const __VLS_55 = {
    onClick: (__VLS_ctx.loadResult)
};
__VLS_51.slots.default;
var __VLS_51;
var __VLS_3;
if (__VLS_ctx.loading) {
    const __VLS_56 = {}.ElCard;
    /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
    // @ts-ignore
    const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({
        shadow: "never",
        ...{ class: "card-surface" },
    }));
    const __VLS_58 = __VLS_57({
        shadow: "never",
        ...{ class: "card-surface" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_57));
    __VLS_59.slots.default;
    const __VLS_60 = {}.ElSkeleton;
    /** @type {[typeof __VLS_components.ElSkeleton, typeof __VLS_components.elSkeleton, ]} */ ;
    // @ts-ignore
    const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
        animated: true,
        rows: (8),
    }));
    const __VLS_62 = __VLS_61({
        animated: true,
        rows: (8),
    }, ...__VLS_functionalComponentArgsRest(__VLS_61));
    var __VLS_59;
}
else if (__VLS_ctx.result) {
    /** @type {[typeof ChartWrapper, ]} */ ;
    // @ts-ignore
    const __VLS_64 = __VLS_asFunctionalComponent(ChartWrapper, new ChartWrapper({
        option: (__VLS_ctx.chartOption),
        height: "360px",
        emptyText: "暂无图表数据",
    }));
    const __VLS_65 = __VLS_64({
        option: (__VLS_ctx.chartOption),
        height: "360px",
        emptyText: "暂无图表数据",
    }, ...__VLS_functionalComponentArgsRest(__VLS_64));
    const __VLS_67 = {}.ElCard;
    /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
    // @ts-ignore
    const __VLS_68 = __VLS_asFunctionalComponent(__VLS_67, new __VLS_67({
        shadow: "never",
        ...{ class: "card-surface" },
    }));
    const __VLS_69 = __VLS_68({
        shadow: "never",
        ...{ class: "card-surface" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_68));
    __VLS_70.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-result__table-head" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "page-shell__eyebrow" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
        ...{ class: "user-result__section-title" },
    });
    const __VLS_71 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_72 = __VLS_asFunctionalComponent(__VLS_71, new __VLS_71({
        effect: "plain",
        type: "info",
    }));
    const __VLS_73 = __VLS_72({
        effect: "plain",
        type: "info",
    }, ...__VLS_functionalComponentArgsRest(__VLS_72));
    __VLS_74.slots.default;
    (__VLS_ctx.topN);
    var __VLS_74;
    const __VLS_75 = {}.ElTable;
    /** @type {[typeof __VLS_components.ElTable, typeof __VLS_components.elTable, typeof __VLS_components.ElTable, typeof __VLS_components.elTable, ]} */ ;
    // @ts-ignore
    const __VLS_76 = __VLS_asFunctionalComponent(__VLS_75, new __VLS_75({
        data: (__VLS_ctx.result.rankings),
        stripe: true,
        ...{ class: "user-result__table" },
    }));
    const __VLS_77 = __VLS_76({
        data: (__VLS_ctx.result.rankings),
        stripe: true,
        ...{ class: "user-result__table" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_76));
    __VLS_78.slots.default;
    const __VLS_79 = {}.ElTableColumn;
    /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    const __VLS_80 = __VLS_asFunctionalComponent(__VLS_79, new __VLS_79({
        label: "#",
        width: "70",
    }));
    const __VLS_81 = __VLS_80({
        label: "#",
        width: "70",
    }, ...__VLS_functionalComponentArgsRest(__VLS_80));
    __VLS_82.slots.default;
    {
        const { default: __VLS_thisSlot } = __VLS_82.slots;
        const [{ $index }] = __VLS_getSlotParams(__VLS_thisSlot);
        ($index + 1);
    }
    var __VLS_82;
    const __VLS_83 = {}.ElTableColumn;
    /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    const __VLS_84 = __VLS_asFunctionalComponent(__VLS_83, new __VLS_83({
        prop: "optionName",
        label: "选项",
        minWidth: "220",
    }));
    const __VLS_85 = __VLS_84({
        prop: "optionName",
        label: "选项",
        minWidth: "220",
    }, ...__VLS_functionalComponentArgsRest(__VLS_84));
    const __VLS_87 = {}.ElTableColumn;
    /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    const __VLS_88 = __VLS_asFunctionalComponent(__VLS_87, new __VLS_87({
        prop: "selectionCount",
        label: "得票数",
        width: "120",
    }));
    const __VLS_89 = __VLS_88({
        prop: "selectionCount",
        label: "得票数",
        width: "120",
    }, ...__VLS_functionalComponentArgsRest(__VLS_88));
    __VLS_90.slots.default;
    {
        const { default: __VLS_thisSlot } = __VLS_90.slots;
        const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
        (__VLS_ctx.formatNumber(row.selectionCount));
    }
    var __VLS_90;
    const __VLS_91 = {}.ElTableColumn;
    /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    const __VLS_92 = __VLS_asFunctionalComponent(__VLS_91, new __VLS_91({
        prop: "scoreCount",
        label: "评分数",
        width: "120",
    }));
    const __VLS_93 = __VLS_92({
        prop: "scoreCount",
        label: "评分数",
        width: "120",
    }, ...__VLS_functionalComponentArgsRest(__VLS_92));
    __VLS_94.slots.default;
    {
        const { default: __VLS_thisSlot } = __VLS_94.slots;
        const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
        (__VLS_ctx.formatNumber(row.scoreCount));
    }
    var __VLS_94;
    const __VLS_95 = {}.ElTableColumn;
    /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    const __VLS_96 = __VLS_asFunctionalComponent(__VLS_95, new __VLS_95({
        prop: "averageScore",
        label: "平均分",
        width: "120",
    }));
    const __VLS_97 = __VLS_96({
        prop: "averageScore",
        label: "平均分",
        width: "120",
    }, ...__VLS_functionalComponentArgsRest(__VLS_96));
    __VLS_98.slots.default;
    {
        const { default: __VLS_thisSlot } = __VLS_98.slots;
        const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
        (row.averageScore?.toFixed?.(2) ?? '-');
    }
    var __VLS_98;
    const __VLS_99 = {}.ElTableColumn;
    /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    const __VLS_100 = __VLS_asFunctionalComponent(__VLS_99, new __VLS_99({
        prop: "selectionRate",
        label: "占比",
        width: "120",
    }));
    const __VLS_101 = __VLS_100({
        prop: "selectionRate",
        label: "占比",
        width: "120",
    }, ...__VLS_functionalComponentArgsRest(__VLS_100));
    __VLS_102.slots.default;
    {
        const { default: __VLS_thisSlot } = __VLS_102.slots;
        const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
        (__VLS_ctx.formatPercent(row.selectionRate));
    }
    var __VLS_102;
    var __VLS_78;
    var __VLS_70;
}
else {
    /** @type {[typeof AppEmptyState, ]} */ ;
    // @ts-ignore
    const __VLS_103 = __VLS_asFunctionalComponent(AppEmptyState, new AppEmptyState({
        description: "暂无结果数据",
    }));
    const __VLS_104 = __VLS_103({
        description: "暂无结果数据",
    }, ...__VLS_functionalComponentArgsRest(__VLS_103));
}
/** @type {__VLS_StyleScopedClasses['page-shell']} */ ;
/** @type {__VLS_StyleScopedClasses['user-result']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['user-result__hero']} */ ;
/** @type {__VLS_StyleScopedClasses['user-result__hero-top']} */ ;
/** @type {__VLS_StyleScopedClasses['page-shell__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['page-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-result__hero-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['user-result__meta']} */ ;
/** @type {__VLS_StyleScopedClasses['user-result__toolbar']} */ ;
/** @type {__VLS_StyleScopedClasses['user-result__toolbar-item']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['user-result__table-head']} */ ;
/** @type {__VLS_StyleScopedClasses['page-shell__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['user-result__section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-result__table']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ChartWrapper: ChartWrapper,
            AppEmptyState: AppEmptyState,
            formatNumber: formatNumber,
            formatPercent: formatPercent,
            router: router,
            loading: loading,
            topN: topN,
            result: result,
            pollId: pollId,
            chartOption: chartOption,
            loadResult: loadResult,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
