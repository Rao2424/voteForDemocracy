import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
const props = withDefaults(defineProps(), {
    height: '320px',
    emptyText: '暂无图表数据',
});
const chartRef = ref(null);
let chart = null;
let resizeObserver = null;
const hasOption = computed(() => Boolean(props.option));
function renderChart() {
    if (!chartRef.value) {
        return;
    }
    if (!props.option) {
        chart?.clear();
        return;
    }
    chart ??= echarts.init(chartRef.value);
    chart.setOption(props.option, true);
}
function resizeChart() {
    chart?.resize();
}
onMounted(async () => {
    await nextTick();
    renderChart();
    if (typeof ResizeObserver !== 'undefined' && chartRef.value) {
        resizeObserver = new ResizeObserver(() => resizeChart());
        resizeObserver.observe(chartRef.value);
    }
    else {
        window.addEventListener('resize', resizeChart);
    }
});
watch(() => props.option, async () => {
    await nextTick();
    renderChart();
}, { deep: true });
onBeforeUnmount(() => {
    resizeObserver?.disconnect();
    resizeObserver = null;
    window.removeEventListener('resize', resizeChart);
    chart?.dispose();
    chart = null;
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    height: '320px',
    emptyText: '暂无图表数据',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "chart-wrapper card-surface" },
    ...{ style: ({ height: __VLS_ctx.height }) },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div)({
    ref: "chartRef",
    ...{ class: "chart-wrapper__canvas" },
});
/** @type {typeof __VLS_ctx.chartRef} */ ;
if (!__VLS_ctx.hasOption) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "chart-wrapper__empty" },
    });
    /** @type {[typeof AppEmptyState, ]} */ ;
    // @ts-ignore
    const __VLS_0 = __VLS_asFunctionalComponent(AppEmptyState, new AppEmptyState({
        description: (__VLS_ctx.emptyText),
    }));
    const __VLS_1 = __VLS_0({
        description: (__VLS_ctx.emptyText),
    }, ...__VLS_functionalComponentArgsRest(__VLS_0));
}
/** @type {__VLS_StyleScopedClasses['chart-wrapper']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['chart-wrapper__canvas']} */ ;
/** @type {__VLS_StyleScopedClasses['chart-wrapper__empty']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            AppEmptyState: AppEmptyState,
            chartRef: chartRef,
            hasOption: hasOption,
        };
    },
    __typeProps: {},
    props: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
    props: {},
});
; /* PartiallyEnd: #4569/main.vue */
