import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
import { fetchAnnouncementDetail, fetchAnnouncements } from '@/api/user';
import { formatDateTime } from '@/utils/format';
import { getAnnouncementStatusLabel } from '@/utils/domain';
const router = useRouter();
const loading = ref(true);
const records = ref([]);
const total = ref(0);
const pageNo = ref(1);
const pageSize = ref(10);
const keyword = ref('');
const drawerVisible = ref(false);
const detail = ref(null);
async function loadPage() {
    loading.value = true;
    try {
        const page = await fetchAnnouncements({
            pageNo: pageNo.value,
            pageSize: pageSize.value,
            keyword: keyword.value.trim() || undefined,
        });
        records.value = page.records;
        total.value = page.total;
    }
    finally {
        loading.value = false;
    }
}
function search() {
    pageNo.value = 1;
    void loadPage();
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
async function openDetail(id) {
    detail.value = await fetchAnnouncementDetail(id);
    drawerVisible.value = true;
}
onMounted(() => {
    void loadPage();
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['user-notice__item']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__hero-top']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__drawer-head']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "page-shell user-notice" },
});
const __VLS_0 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    shadow: "never",
    ...{ class: "card-surface user-notice__hero" },
}));
const __VLS_2 = __VLS_1({
    shadow: "never",
    ...{ class: "card-surface user-notice__hero" },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-notice__hero-top" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "page-shell__eyebrow" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({
    ...{ class: "page-title" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-notice__hero-actions" },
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
        __VLS_ctx.router.push('/user/profile');
    }
};
__VLS_15.slots.default;
var __VLS_15;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-notice__toolbar" },
});
const __VLS_20 = {}.ElInput;
/** @type {[typeof __VLS_components.ElInput, typeof __VLS_components.elInput, typeof __VLS_components.ElInput, typeof __VLS_components.elInput, ]} */ ;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.keyword),
    clearable: true,
    placeholder: "搜索公告标题",
    ...{ class: "user-notice__search" },
}));
const __VLS_22 = __VLS_21({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.keyword),
    clearable: true,
    placeholder: "搜索公告标题",
    ...{ class: "user-notice__search" },
}, ...__VLS_functionalComponentArgsRest(__VLS_21));
let __VLS_24;
let __VLS_25;
let __VLS_26;
const __VLS_27 = {
    onKeyup: (__VLS_ctx.search)
};
__VLS_23.slots.default;
{
    const { append: __VLS_thisSlot } = __VLS_23.slots;
    const __VLS_28 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
        ...{ 'onClick': {} },
    }));
    const __VLS_30 = __VLS_29({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    let __VLS_32;
    let __VLS_33;
    let __VLS_34;
    const __VLS_35 = {
        onClick: (__VLS_ctx.search)
    };
    __VLS_31.slots.default;
    var __VLS_31;
}
var __VLS_23;
const __VLS_36 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
    ...{ 'onClick': {} },
    loading: (__VLS_ctx.loading),
}));
const __VLS_38 = __VLS_37({
    ...{ 'onClick': {} },
    loading: (__VLS_ctx.loading),
}, ...__VLS_functionalComponentArgsRest(__VLS_37));
let __VLS_40;
let __VLS_41;
let __VLS_42;
const __VLS_43 = {
    onClick: (__VLS_ctx.loadPage)
};
__VLS_39.slots.default;
var __VLS_39;
var __VLS_3;
if (__VLS_ctx.loading) {
    const __VLS_44 = {}.ElCard;
    /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
    // @ts-ignore
    const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
        shadow: "never",
        ...{ class: "card-surface" },
    }));
    const __VLS_46 = __VLS_45({
        shadow: "never",
        ...{ class: "card-surface" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_45));
    __VLS_47.slots.default;
    const __VLS_48 = {}.ElSkeleton;
    /** @type {[typeof __VLS_components.ElSkeleton, typeof __VLS_components.elSkeleton, ]} */ ;
    // @ts-ignore
    const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
        animated: true,
        rows: (6),
    }));
    const __VLS_50 = __VLS_49({
        animated: true,
        rows: (6),
    }, ...__VLS_functionalComponentArgsRest(__VLS_49));
    var __VLS_47;
}
else {
    if (__VLS_ctx.records.length) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "user-notice__list" },
        });
        for (const [item] of __VLS_getVForSourceType((__VLS_ctx.records))) {
            const __VLS_52 = {}.ElCard;
            /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
            // @ts-ignore
            const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
                ...{ 'onClick': {} },
                key: (item.id),
                shadow: "never",
                ...{ class: "card-surface user-notice__item" },
            }));
            const __VLS_54 = __VLS_53({
                ...{ 'onClick': {} },
                key: (item.id),
                shadow: "never",
                ...{ class: "card-surface user-notice__item" },
            }, ...__VLS_functionalComponentArgsRest(__VLS_53));
            let __VLS_56;
            let __VLS_57;
            let __VLS_58;
            const __VLS_59 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.records.length))
                        return;
                    __VLS_ctx.openDetail(item.id);
                }
            };
            __VLS_55.slots.default;
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-notice__item-top" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
                ...{ class: "user-notice__item-title" },
            });
            (item.title);
            __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
                ...{ class: "user-notice__item-desc" },
            });
            (item.contentPreview);
            const __VLS_60 = {}.ElTag;
            /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
            // @ts-ignore
            const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
                effect: "plain",
                type: (item.status === 1 ? 'success' : item.status === 0 ? 'warning' : 'info'),
            }));
            const __VLS_62 = __VLS_61({
                effect: "plain",
                type: (item.status === 1 ? 'success' : item.status === 0 ? 'warning' : 'info'),
            }, ...__VLS_functionalComponentArgsRest(__VLS_61));
            __VLS_63.slots.default;
            (item.statusLabel || __VLS_ctx.getAnnouncementStatusLabel(item.status));
            var __VLS_63;
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-notice__item-meta" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
            (__VLS_ctx.formatDateTime(item.publishTime));
            __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
            (__VLS_ctx.formatDateTime(item.createdAt));
            var __VLS_55;
        }
    }
    else {
        /** @type {[typeof AppEmptyState, ]} */ ;
        // @ts-ignore
        const __VLS_64 = __VLS_asFunctionalComponent(AppEmptyState, new AppEmptyState({
            description: "暂无公告",
        }));
        const __VLS_65 = __VLS_64({
            description: "暂无公告",
        }, ...__VLS_functionalComponentArgsRest(__VLS_64));
    }
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-notice__footer" },
});
const __VLS_67 = {}.ElPagination;
/** @type {[typeof __VLS_components.ElPagination, typeof __VLS_components.elPagination, ]} */ ;
// @ts-ignore
const __VLS_68 = __VLS_asFunctionalComponent(__VLS_67, new __VLS_67({
    ...{ 'onCurrentChange': {} },
    ...{ 'onSizeChange': {} },
    background: true,
    layout: "total, prev, pager, next, sizes",
    total: (__VLS_ctx.total),
    currentPage: (__VLS_ctx.pageNo),
    pageSize: (__VLS_ctx.pageSize),
    pageSizes: ([5, 10, 20]),
}));
const __VLS_69 = __VLS_68({
    ...{ 'onCurrentChange': {} },
    ...{ 'onSizeChange': {} },
    background: true,
    layout: "total, prev, pager, next, sizes",
    total: (__VLS_ctx.total),
    currentPage: (__VLS_ctx.pageNo),
    pageSize: (__VLS_ctx.pageSize),
    pageSizes: ([5, 10, 20]),
}, ...__VLS_functionalComponentArgsRest(__VLS_68));
let __VLS_71;
let __VLS_72;
let __VLS_73;
const __VLS_74 = {
    onCurrentChange: (__VLS_ctx.changePage)
};
const __VLS_75 = {
    onSizeChange: (__VLS_ctx.changePageSize)
};
var __VLS_70;
const __VLS_76 = {}.ElDrawer;
/** @type {[typeof __VLS_components.ElDrawer, typeof __VLS_components.elDrawer, typeof __VLS_components.ElDrawer, typeof __VLS_components.elDrawer, ]} */ ;
// @ts-ignore
const __VLS_77 = __VLS_asFunctionalComponent(__VLS_76, new __VLS_76({
    modelValue: (__VLS_ctx.drawerVisible),
    size: "48%",
    withHeader: (false),
}));
const __VLS_78 = __VLS_77({
    modelValue: (__VLS_ctx.drawerVisible),
    size: "48%",
    withHeader: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_77));
__VLS_79.slots.default;
if (__VLS_ctx.detail) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-notice__drawer" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-notice__drawer-head" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "page-shell__eyebrow" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
        ...{ class: "user-notice__drawer-title" },
    });
    (__VLS_ctx.detail.title);
    const __VLS_80 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_81 = __VLS_asFunctionalComponent(__VLS_80, new __VLS_80({
        ...{ 'onClick': {} },
    }));
    const __VLS_82 = __VLS_81({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_81));
    let __VLS_84;
    let __VLS_85;
    let __VLS_86;
    const __VLS_87 = {
        onClick: (...[$event]) => {
            if (!(__VLS_ctx.detail))
                return;
            __VLS_ctx.drawerVisible = false;
        }
    };
    __VLS_83.slots.default;
    var __VLS_83;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-notice__drawer-meta" },
    });
    const __VLS_88 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_89 = __VLS_asFunctionalComponent(__VLS_88, new __VLS_88({
        effect: "plain",
    }));
    const __VLS_90 = __VLS_89({
        effect: "plain",
    }, ...__VLS_functionalComponentArgsRest(__VLS_89));
    __VLS_91.slots.default;
    (__VLS_ctx.detail.statusLabel || __VLS_ctx.getAnnouncementStatusLabel(__VLS_ctx.detail.status));
    var __VLS_91;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    (__VLS_ctx.formatDateTime(__VLS_ctx.detail.publishTime));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-notice__drawer-content" },
    });
    (__VLS_ctx.detail.content);
}
var __VLS_79;
/** @type {__VLS_StyleScopedClasses['page-shell']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__hero']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__hero-top']} */ ;
/** @type {__VLS_StyleScopedClasses['page-shell__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['page-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__hero-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__toolbar']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__search']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__list']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__item']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__item-top']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__item-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__item-desc']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__item-meta']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__footer']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__drawer']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__drawer-head']} */ ;
/** @type {__VLS_StyleScopedClasses['page-shell__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__drawer-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__drawer-meta']} */ ;
/** @type {__VLS_StyleScopedClasses['user-notice__drawer-content']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            AppEmptyState: AppEmptyState,
            formatDateTime: formatDateTime,
            getAnnouncementStatusLabel: getAnnouncementStatusLabel,
            router: router,
            loading: loading,
            records: records,
            total: total,
            pageNo: pageNo,
            pageSize: pageSize,
            keyword: keyword,
            drawerVisible: drawerVisible,
            detail: detail,
            loadPage: loadPage,
            search: search,
            changePage: changePage,
            changePageSize: changePageSize,
            openDetail: openDetail,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
