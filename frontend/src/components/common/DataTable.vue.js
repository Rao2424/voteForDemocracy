import { useAttrs } from 'vue';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
defineOptions({
    inheritAttrs: false,
});
const props = withDefaults(defineProps(), {
    loading: false,
    stripe: true,
    border: false,
    emptyText: '暂无数据',
    pagination: null,
});
const emit = defineEmits();
const attrs = useAttrs();
const defaultLayout = 'total, sizes, prev, pager, next, jumper';
const defaultPageSizes = [10, 20, 50, 100];
function handleCurrentChange(currentRow, previousRow) {
    emit('current-change', currentRow, previousRow);
}
function handleSelectionChange(selection) {
    emit('selection-change', selection);
}
function handleSortChange(payload) {
    emit('sort-change', payload);
}
function handlePageChange(page) {
    emit('page-change', page);
}
function handlePageSizeChange(pageSize) {
    emit('page-size-change', pageSize);
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    loading: false,
    stripe: true,
    border: false,
    emptyText: '暂无数据',
    pagination: null,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
    ...{ class: "data-table card-surface" },
});
if (__VLS_ctx.title || __VLS_ctx.description || __VLS_ctx.eyebrow || __VLS_ctx.$slots.toolbar) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.header, __VLS_intrinsicElements.header)({
        ...{ class: "data-table__header" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "data-table__titles" },
    });
    if (__VLS_ctx.eyebrow) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
            ...{ class: "data-table__eyebrow" },
        });
        (__VLS_ctx.eyebrow);
    }
    if (__VLS_ctx.title) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
            ...{ class: "data-table__title" },
        });
        (__VLS_ctx.title);
    }
    if (__VLS_ctx.description) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
            ...{ class: "data-table__description" },
        });
        (__VLS_ctx.description);
    }
    if (__VLS_ctx.$slots.toolbar) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "data-table__toolbar" },
        });
        var __VLS_0 = {};
    }
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "data-table__body" },
});
const __VLS_2 = {}.ElTable;
/** @type {[typeof __VLS_components.ElTable, typeof __VLS_components.elTable, typeof __VLS_components.ElTable, typeof __VLS_components.elTable, ]} */ ;
// @ts-ignore
const __VLS_3 = __VLS_asFunctionalComponent(__VLS_2, new __VLS_2({
    ...{ 'onCurrentChange': {} },
    ...{ 'onSelectionChange': {} },
    ...{ 'onSortChange': {} },
    ...(__VLS_ctx.attrs),
    data: (__VLS_ctx.data),
    loading: (__VLS_ctx.loading),
    rowKey: (__VLS_ctx.rowKey),
    stripe: (__VLS_ctx.stripe),
    border: (__VLS_ctx.border),
    height: (__VLS_ctx.height),
    ...{ class: "data-table__table" },
}));
const __VLS_4 = __VLS_3({
    ...{ 'onCurrentChange': {} },
    ...{ 'onSelectionChange': {} },
    ...{ 'onSortChange': {} },
    ...(__VLS_ctx.attrs),
    data: (__VLS_ctx.data),
    loading: (__VLS_ctx.loading),
    rowKey: (__VLS_ctx.rowKey),
    stripe: (__VLS_ctx.stripe),
    border: (__VLS_ctx.border),
    height: (__VLS_ctx.height),
    ...{ class: "data-table__table" },
}, ...__VLS_functionalComponentArgsRest(__VLS_3));
let __VLS_6;
let __VLS_7;
let __VLS_8;
const __VLS_9 = {
    onCurrentChange: (__VLS_ctx.handleCurrentChange)
};
const __VLS_10 = {
    onSelectionChange: (__VLS_ctx.handleSelectionChange)
};
const __VLS_11 = {
    onSortChange: (__VLS_ctx.handleSortChange)
};
__VLS_5.slots.default;
{
    const { empty: __VLS_thisSlot } = __VLS_5.slots;
    var __VLS_12 = {};
    /** @type {[typeof AppEmptyState, ]} */ ;
    // @ts-ignore
    const __VLS_14 = __VLS_asFunctionalComponent(AppEmptyState, new AppEmptyState({
        description: (__VLS_ctx.emptyText),
    }));
    const __VLS_15 = __VLS_14({
        description: (__VLS_ctx.emptyText),
    }, ...__VLS_functionalComponentArgsRest(__VLS_14));
}
var __VLS_17 = {};
var __VLS_5;
if (__VLS_ctx.pagination) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.footer, __VLS_intrinsicElements.footer)({
        ...{ class: "data-table__footer" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "data-table__footer-left" },
    });
    var __VLS_19 = {};
    const __VLS_21 = {}.ElPagination;
    /** @type {[typeof __VLS_components.ElPagination, typeof __VLS_components.elPagination, ]} */ ;
    // @ts-ignore
    const __VLS_22 = __VLS_asFunctionalComponent(__VLS_21, new __VLS_21({
        ...{ 'onCurrentChange': {} },
        ...{ 'onSizeChange': {} },
        currentPage: (__VLS_ctx.pagination.page),
        pageSize: (__VLS_ctx.pagination.pageSize),
        pageSizes: (__VLS_ctx.pagination.pageSizes ?? __VLS_ctx.defaultPageSizes),
        total: (__VLS_ctx.pagination.total),
        layout: (__VLS_ctx.pagination.layout ?? __VLS_ctx.defaultLayout),
        background: (__VLS_ctx.pagination.background ?? true),
        disabled: (__VLS_ctx.pagination.disabled ?? false),
        hideOnSinglePage: (__VLS_ctx.pagination.hideOnSinglePage ?? false),
    }));
    const __VLS_23 = __VLS_22({
        ...{ 'onCurrentChange': {} },
        ...{ 'onSizeChange': {} },
        currentPage: (__VLS_ctx.pagination.page),
        pageSize: (__VLS_ctx.pagination.pageSize),
        pageSizes: (__VLS_ctx.pagination.pageSizes ?? __VLS_ctx.defaultPageSizes),
        total: (__VLS_ctx.pagination.total),
        layout: (__VLS_ctx.pagination.layout ?? __VLS_ctx.defaultLayout),
        background: (__VLS_ctx.pagination.background ?? true),
        disabled: (__VLS_ctx.pagination.disabled ?? false),
        hideOnSinglePage: (__VLS_ctx.pagination.hideOnSinglePage ?? false),
    }, ...__VLS_functionalComponentArgsRest(__VLS_22));
    let __VLS_25;
    let __VLS_26;
    let __VLS_27;
    const __VLS_28 = {
        onCurrentChange: (__VLS_ctx.handlePageChange)
    };
    const __VLS_29 = {
        onSizeChange: (__VLS_ctx.handlePageSizeChange)
    };
    var __VLS_24;
}
/** @type {__VLS_StyleScopedClasses['data-table']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['data-table__header']} */ ;
/** @type {__VLS_StyleScopedClasses['data-table__titles']} */ ;
/** @type {__VLS_StyleScopedClasses['data-table__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['data-table__title']} */ ;
/** @type {__VLS_StyleScopedClasses['data-table__description']} */ ;
/** @type {__VLS_StyleScopedClasses['data-table__toolbar']} */ ;
/** @type {__VLS_StyleScopedClasses['data-table__body']} */ ;
/** @type {__VLS_StyleScopedClasses['data-table__table']} */ ;
/** @type {__VLS_StyleScopedClasses['data-table__footer']} */ ;
/** @type {__VLS_StyleScopedClasses['data-table__footer-left']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0, __VLS_13 = __VLS_12, __VLS_18 = __VLS_17, __VLS_20 = __VLS_19;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            AppEmptyState: AppEmptyState,
            attrs: attrs,
            defaultLayout: defaultLayout,
            defaultPageSizes: defaultPageSizes,
            handleCurrentChange: handleCurrentChange,
            handleSelectionChange: handleSelectionChange,
            handleSortChange: handleSortChange,
            handlePageChange: handlePageChange,
            handlePageSizeChange: handlePageSizeChange,
        };
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
