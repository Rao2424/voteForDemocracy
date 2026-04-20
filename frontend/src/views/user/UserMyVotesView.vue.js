import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
import { fetchMyVotes } from '@/api/user';
import { formatDateTime } from '@/utils/format';
const router = useRouter();
const loading = ref(true);
const records = ref([]);
const total = ref(0);
const pageNo = ref(1);
const pageSize = ref(10);
async function loadPage() {
    loading.value = true;
    try {
        const page = await fetchMyVotes(pageNo.value, pageSize.value);
        records.value = page.records;
        total.value = page.total;
    }
    finally {
        loading.value = false;
    }
}
function changePage(value) {
    pageNo.value = value;
    void loadPage();
}
function changePageSize(value) {
    pageSize.value = value;
    pageNo.value = 1;
    void loadPage();
}
function goResult(pollId) {
    router.push(`/user/result/${pollId}`);
}
onMounted(() => {
    void loadPage();
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['user-list__expand-item']} */ ;
/** @type {__VLS_StyleScopedClasses['user-list__expand-item']} */ ;
/** @type {__VLS_StyleScopedClasses['user-list__hero-top']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "page-shell user-list" },
});
const __VLS_0 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    shadow: "never",
    ...{ class: "card-surface user-list__hero" },
}));
const __VLS_2 = __VLS_1({
    shadow: "never",
    ...{ class: "card-surface user-list__hero" },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-list__hero-top" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "page-shell__eyebrow" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({
    ...{ class: "page-title" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-list__hero-actions" },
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
        __VLS_ctx.router.push('/user/home');
    }
};
__VLS_7.slots.default;
var __VLS_7;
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
        __VLS_ctx.router.push('/user/favorites');
    }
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
        ...{ class: "card-surface" },
    }));
    const __VLS_22 = __VLS_21({
        shadow: "never",
        ...{ class: "card-surface" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    __VLS_23.slots.default;
    const __VLS_24 = {}.ElSkeleton;
    /** @type {[typeof __VLS_components.ElSkeleton, typeof __VLS_components.elSkeleton, ]} */ ;
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
        animated: true,
        rows: (6),
    }));
    const __VLS_26 = __VLS_25({
        animated: true,
        rows: (6),
    }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    var __VLS_23;
}
else {
    const __VLS_28 = {}.ElCard;
    /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
        shadow: "never",
        ...{ class: "card-surface" },
    }));
    const __VLS_30 = __VLS_29({
        shadow: "never",
        ...{ class: "card-surface" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    __VLS_31.slots.default;
    if (__VLS_ctx.records.length) {
        const __VLS_32 = {}.ElTable;
        /** @type {[typeof __VLS_components.ElTable, typeof __VLS_components.elTable, typeof __VLS_components.ElTable, typeof __VLS_components.elTable, ]} */ ;
        // @ts-ignore
        const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
            data: (__VLS_ctx.records),
            stripe: true,
            rowKey: "voteId",
        }));
        const __VLS_34 = __VLS_33({
            data: (__VLS_ctx.records),
            stripe: true,
            rowKey: "voteId",
        }, ...__VLS_functionalComponentArgsRest(__VLS_33));
        __VLS_35.slots.default;
        const __VLS_36 = {}.ElTableColumn;
        /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
        // @ts-ignore
        const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
            type: "expand",
        }));
        const __VLS_38 = __VLS_37({
            type: "expand",
        }, ...__VLS_functionalComponentArgsRest(__VLS_37));
        __VLS_39.slots.default;
        {
            const { default: __VLS_thisSlot } = __VLS_39.slots;
            const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-list__expand" },
            });
            for (const [item] of __VLS_getVForSourceType((row.items))) {
                __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                    key: (item.optionId),
                    ...{ class: "user-list__expand-item" },
                });
                __VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
                (item.optionName);
                __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
                (item.optionDesc || '无说明');
                if (item.scoreValue != null) {
                    const __VLS_40 = {}.ElTag;
                    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
                    // @ts-ignore
                    const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
                        effect: "plain",
                        type: "warning",
                    }));
                    const __VLS_42 = __VLS_41({
                        effect: "plain",
                        type: "warning",
                    }, ...__VLS_functionalComponentArgsRest(__VLS_41));
                    __VLS_43.slots.default;
                    (item.scoreValue);
                    var __VLS_43;
                }
            }
        }
        var __VLS_39;
        const __VLS_44 = {}.ElTableColumn;
        /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
        // @ts-ignore
        const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
            prop: "pollTitle",
            label: "评测名称",
            minWidth: "240",
        }));
        const __VLS_46 = __VLS_45({
            prop: "pollTitle",
            label: "评测名称",
            minWidth: "240",
        }, ...__VLS_functionalComponentArgsRest(__VLS_45));
        const __VLS_48 = {}.ElTableColumn;
        /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
        // @ts-ignore
        const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
            prop: "pollTypeLabel",
            label: "题型",
            width: "120",
        }));
        const __VLS_50 = __VLS_49({
            prop: "pollTypeLabel",
            label: "题型",
            width: "120",
        }, ...__VLS_functionalComponentArgsRest(__VLS_49));
        const __VLS_52 = {}.ElTableColumn;
        /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
        // @ts-ignore
        const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
            prop: "submitTime",
            label: "提交时间",
            width: "180",
        }));
        const __VLS_54 = __VLS_53({
            prop: "submitTime",
            label: "提交时间",
            width: "180",
        }, ...__VLS_functionalComponentArgsRest(__VLS_53));
        __VLS_55.slots.default;
        {
            const { default: __VLS_thisSlot } = __VLS_55.slots;
            const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
            (__VLS_ctx.formatDateTime(row.submitTime));
        }
        var __VLS_55;
        const __VLS_56 = {}.ElTableColumn;
        /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
        // @ts-ignore
        const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({
            label: "操作",
            width: "150",
            fixed: "right",
        }));
        const __VLS_58 = __VLS_57({
            label: "操作",
            width: "150",
            fixed: "right",
        }, ...__VLS_functionalComponentArgsRest(__VLS_57));
        __VLS_59.slots.default;
        {
            const { default: __VLS_thisSlot } = __VLS_59.slots;
            const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
            const __VLS_60 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
                ...{ 'onClick': {} },
                link: true,
                type: "primary",
            }));
            const __VLS_62 = __VLS_61({
                ...{ 'onClick': {} },
                link: true,
                type: "primary",
            }, ...__VLS_functionalComponentArgsRest(__VLS_61));
            let __VLS_64;
            let __VLS_65;
            let __VLS_66;
            const __VLS_67 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.records.length))
                        return;
                    __VLS_ctx.goResult(row.pollId);
                }
            };
            __VLS_63.slots.default;
            var __VLS_63;
        }
        var __VLS_59;
        var __VLS_35;
    }
    else {
        /** @type {[typeof AppEmptyState, ]} */ ;
        // @ts-ignore
        const __VLS_68 = __VLS_asFunctionalComponent(AppEmptyState, new AppEmptyState({
            description: "暂无投票记录",
        }));
        const __VLS_69 = __VLS_68({
            description: "暂无投票记录",
        }, ...__VLS_functionalComponentArgsRest(__VLS_68));
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-list__footer" },
    });
    const __VLS_71 = {}.ElPagination;
    /** @type {[typeof __VLS_components.ElPagination, typeof __VLS_components.elPagination, ]} */ ;
    // @ts-ignore
    const __VLS_72 = __VLS_asFunctionalComponent(__VLS_71, new __VLS_71({
        ...{ 'onCurrentChange': {} },
        ...{ 'onSizeChange': {} },
        background: true,
        layout: "total, prev, pager, next, sizes",
        total: (__VLS_ctx.total),
        currentPage: (__VLS_ctx.pageNo),
        pageSize: (__VLS_ctx.pageSize),
        pageSizes: ([5, 10, 20]),
    }));
    const __VLS_73 = __VLS_72({
        ...{ 'onCurrentChange': {} },
        ...{ 'onSizeChange': {} },
        background: true,
        layout: "total, prev, pager, next, sizes",
        total: (__VLS_ctx.total),
        currentPage: (__VLS_ctx.pageNo),
        pageSize: (__VLS_ctx.pageSize),
        pageSizes: ([5, 10, 20]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_72));
    let __VLS_75;
    let __VLS_76;
    let __VLS_77;
    const __VLS_78 = {
        onCurrentChange: (__VLS_ctx.changePage)
    };
    const __VLS_79 = {
        onSizeChange: (__VLS_ctx.changePageSize)
    };
    var __VLS_74;
    var __VLS_31;
}
/** @type {__VLS_StyleScopedClasses['page-shell']} */ ;
/** @type {__VLS_StyleScopedClasses['user-list']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['user-list__hero']} */ ;
/** @type {__VLS_StyleScopedClasses['user-list__hero-top']} */ ;
/** @type {__VLS_StyleScopedClasses['page-shell__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['page-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-list__hero-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['user-list__expand']} */ ;
/** @type {__VLS_StyleScopedClasses['user-list__expand-item']} */ ;
/** @type {__VLS_StyleScopedClasses['user-list__footer']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            AppEmptyState: AppEmptyState,
            formatDateTime: formatDateTime,
            router: router,
            loading: loading,
            records: records,
            total: total,
            pageNo: pageNo,
            pageSize: pageSize,
            changePage: changePage,
            changePageSize: changePageSize,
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
