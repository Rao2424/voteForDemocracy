import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
import { fetchFavorites, removeFavorite as removeFavoriteApi } from '@/api/user';
import { formatDateTime, formatNumber } from '@/utils/format';
const router = useRouter();
const loading = ref(true);
const records = ref([]);
const total = ref(0);
const pageNo = ref(1);
const pageSize = ref(10);
async function loadPage() {
    loading.value = true;
    try {
        const page = await fetchFavorites({ pageNo: pageNo.value, pageSize: pageSize.value });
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
function goEvaluation(pollId) {
    router.push(`/user/evaluation/${pollId}`);
}
function goResult(pollId) {
    router.push(`/user/result/${pollId}`);
}
async function removeFavorite(pollId) {
    const confirmed = await ElMessageBox.confirm('确认取消收藏该评测吗？', '取消收藏', { type: 'warning' }).catch(() => false);
    if (!confirmed) {
        return;
    }
    await removeFavoriteApi(pollId);
    ElMessage.success('已取消收藏');
    await loadPage();
}
onMounted(() => {
    void loadPage();
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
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
        __VLS_ctx.router.push('/user/my-votes');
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
            rowKey: "favoriteId",
        }));
        const __VLS_34 = __VLS_33({
            data: (__VLS_ctx.records),
            stripe: true,
            rowKey: "favoriteId",
        }, ...__VLS_functionalComponentArgsRest(__VLS_33));
        __VLS_35.slots.default;
        const __VLS_36 = {}.ElTableColumn;
        /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
        // @ts-ignore
        const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
            prop: "title",
            label: "评测名称",
            minWidth: "240",
        }));
        const __VLS_38 = __VLS_37({
            prop: "title",
            label: "评测名称",
            minWidth: "240",
        }, ...__VLS_functionalComponentArgsRest(__VLS_37));
        const __VLS_40 = {}.ElTableColumn;
        /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
        // @ts-ignore
        const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
            prop: "pollTypeLabel",
            label: "题型",
            width: "120",
        }));
        const __VLS_42 = __VLS_41({
            prop: "pollTypeLabel",
            label: "题型",
            width: "120",
        }, ...__VLS_functionalComponentArgsRest(__VLS_41));
        const __VLS_44 = {}.ElTableColumn;
        /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
        // @ts-ignore
        const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
            prop: "statusLabel",
            label: "状态",
            width: "120",
        }));
        const __VLS_46 = __VLS_45({
            prop: "statusLabel",
            label: "状态",
            width: "120",
        }, ...__VLS_functionalComponentArgsRest(__VLS_45));
        __VLS_47.slots.default;
        {
            const { default: __VLS_thisSlot } = __VLS_47.slots;
            const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
            const __VLS_48 = {}.ElTag;
            /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
            // @ts-ignore
            const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
                effect: "plain",
                type: (row.status === 2 ? 'success' : row.status === 1 ? 'warning' : 'info'),
            }));
            const __VLS_50 = __VLS_49({
                effect: "plain",
                type: (row.status === 2 ? 'success' : row.status === 1 ? 'warning' : 'info'),
            }, ...__VLS_functionalComponentArgsRest(__VLS_49));
            __VLS_51.slots.default;
            (row.statusLabel);
            var __VLS_51;
        }
        var __VLS_47;
        const __VLS_52 = {}.ElTableColumn;
        /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
        // @ts-ignore
        const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
            prop: "favoriteAt",
            label: "收藏时间",
            width: "180",
        }));
        const __VLS_54 = __VLS_53({
            prop: "favoriteAt",
            label: "收藏时间",
            width: "180",
        }, ...__VLS_functionalComponentArgsRest(__VLS_53));
        __VLS_55.slots.default;
        {
            const { default: __VLS_thisSlot } = __VLS_55.slots;
            const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
            (__VLS_ctx.formatDateTime(row.favoriteAt));
        }
        var __VLS_55;
        const __VLS_56 = {}.ElTableColumn;
        /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
        // @ts-ignore
        const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({
            prop: "voteCount",
            label: "票数",
            width: "100",
        }));
        const __VLS_58 = __VLS_57({
            prop: "voteCount",
            label: "票数",
            width: "100",
        }, ...__VLS_functionalComponentArgsRest(__VLS_57));
        __VLS_59.slots.default;
        {
            const { default: __VLS_thisSlot } = __VLS_59.slots;
            const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
            (__VLS_ctx.formatNumber(row.voteCount));
        }
        var __VLS_59;
        const __VLS_60 = {}.ElTableColumn;
        /** @type {[typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, typeof __VLS_components.ElTableColumn, typeof __VLS_components.elTableColumn, ]} */ ;
        // @ts-ignore
        const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
            label: "操作",
            width: "240",
            fixed: "right",
        }));
        const __VLS_62 = __VLS_61({
            label: "操作",
            width: "240",
            fixed: "right",
        }, ...__VLS_functionalComponentArgsRest(__VLS_61));
        __VLS_63.slots.default;
        {
            const { default: __VLS_thisSlot } = __VLS_63.slots;
            const [{ row }] = __VLS_getSlotParams(__VLS_thisSlot);
            const __VLS_64 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_65 = __VLS_asFunctionalComponent(__VLS_64, new __VLS_64({
                ...{ 'onClick': {} },
                link: true,
                type: "primary",
            }));
            const __VLS_66 = __VLS_65({
                ...{ 'onClick': {} },
                link: true,
                type: "primary",
            }, ...__VLS_functionalComponentArgsRest(__VLS_65));
            let __VLS_68;
            let __VLS_69;
            let __VLS_70;
            const __VLS_71 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.records.length))
                        return;
                    __VLS_ctx.goEvaluation(row.pollId);
                }
            };
            __VLS_67.slots.default;
            var __VLS_67;
            const __VLS_72 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
                ...{ 'onClick': {} },
                link: true,
            }));
            const __VLS_74 = __VLS_73({
                ...{ 'onClick': {} },
                link: true,
            }, ...__VLS_functionalComponentArgsRest(__VLS_73));
            let __VLS_76;
            let __VLS_77;
            let __VLS_78;
            const __VLS_79 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.records.length))
                        return;
                    __VLS_ctx.goResult(row.pollId);
                }
            };
            __VLS_75.slots.default;
            var __VLS_75;
            const __VLS_80 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_81 = __VLS_asFunctionalComponent(__VLS_80, new __VLS_80({
                ...{ 'onClick': {} },
                link: true,
                type: "danger",
            }));
            const __VLS_82 = __VLS_81({
                ...{ 'onClick': {} },
                link: true,
                type: "danger",
            }, ...__VLS_functionalComponentArgsRest(__VLS_81));
            let __VLS_84;
            let __VLS_85;
            let __VLS_86;
            const __VLS_87 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.records.length))
                        return;
                    __VLS_ctx.removeFavorite(row.pollId);
                }
            };
            __VLS_83.slots.default;
            var __VLS_83;
        }
        var __VLS_63;
        var __VLS_35;
    }
    else {
        /** @type {[typeof AppEmptyState, ]} */ ;
        // @ts-ignore
        const __VLS_88 = __VLS_asFunctionalComponent(AppEmptyState, new AppEmptyState({
            description: "暂无收藏内容",
        }));
        const __VLS_89 = __VLS_88({
            description: "暂无收藏内容",
        }, ...__VLS_functionalComponentArgsRest(__VLS_88));
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-list__footer" },
    });
    const __VLS_91 = {}.ElPagination;
    /** @type {[typeof __VLS_components.ElPagination, typeof __VLS_components.elPagination, ]} */ ;
    // @ts-ignore
    const __VLS_92 = __VLS_asFunctionalComponent(__VLS_91, new __VLS_91({
        ...{ 'onCurrentChange': {} },
        ...{ 'onSizeChange': {} },
        background: true,
        layout: "total, prev, pager, next, sizes",
        total: (__VLS_ctx.total),
        currentPage: (__VLS_ctx.pageNo),
        pageSize: (__VLS_ctx.pageSize),
        pageSizes: ([5, 10, 20]),
    }));
    const __VLS_93 = __VLS_92({
        ...{ 'onCurrentChange': {} },
        ...{ 'onSizeChange': {} },
        background: true,
        layout: "total, prev, pager, next, sizes",
        total: (__VLS_ctx.total),
        currentPage: (__VLS_ctx.pageNo),
        pageSize: (__VLS_ctx.pageSize),
        pageSizes: ([5, 10, 20]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_92));
    let __VLS_95;
    let __VLS_96;
    let __VLS_97;
    const __VLS_98 = {
        onCurrentChange: (__VLS_ctx.changePage)
    };
    const __VLS_99 = {
        onSizeChange: (__VLS_ctx.changePageSize)
    };
    var __VLS_94;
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
/** @type {__VLS_StyleScopedClasses['user-list__footer']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            AppEmptyState: AppEmptyState,
            formatDateTime: formatDateTime,
            formatNumber: formatNumber,
            router: router,
            loading: loading,
            records: records,
            total: total,
            pageNo: pageNo,
            pageSize: pageSize,
            changePage: changePage,
            changePageSize: changePageSize,
            goEvaluation: goEvaluation,
            goResult: goResult,
            removeFavorite: removeFavorite,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
