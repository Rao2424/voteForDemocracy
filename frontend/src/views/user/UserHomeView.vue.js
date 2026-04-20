import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
import { addFavorite, fetchUserHome } from '@/api/user';
import { formatDateTime } from '@/utils/format';
import { isActivePoll } from '@/utils/domain';
const router = useRouter();
const home = ref(null);
const loading = ref(true);
const metrics = computed(() => [
    { label: '总评测', value: home.value?.totalPolls ?? 0 },
    { label: '进行中', value: home.value?.activePolls ?? 0 },
    { label: '已结束', value: home.value?.endedPolls ?? 0 },
    { label: '总投票', value: home.value?.totalVotes ?? 0 },
]);
const primaryPoll = computed(() => {
    const candidates = [
        ...(home.value?.latestPolls ?? []),
        ...(home.value?.hotPolls ?? []),
        ...(home.value?.endingSoonPolls ?? []),
    ];
    return candidates.find((poll) => isActivePoll(poll.status)) ?? candidates[0] ?? null;
});
async function loadHome() {
    loading.value = true;
    try {
        home.value = await fetchUserHome();
    }
    finally {
        loading.value = false;
    }
}
function goEvaluation(pollId) {
    if (!pollId) {
        return;
    }
    router.push(`/user/evaluation/${pollId}`);
}
function goResult(pollId) {
    router.push(`/user/result/${pollId}`);
}
async function favorite(pollId) {
    await addFavorite(pollId);
    ElMessage.success('已加入收藏');
}
onMounted(() => {
    void loadHome();
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['user-home__hero']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__hero']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__hero']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__hero']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__stat']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__stat']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__grid']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__hero']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__grid']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "page-shell user-home" },
});
const __VLS_0 = {}.ElCard;
/** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    shadow: "never",
    ...{ class: "user-home__hero card-surface" },
}));
const __VLS_2 = __VLS_1({
    shadow: "never",
    ...{ class: "user-home__hero card-surface" },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-home__hero-copy" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "page-shell__eyebrow" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({
    ...{ class: "page-title" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-home__actions" },
});
const __VLS_4 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
    ...{ 'onClick': {} },
    type: "primary",
    disabled: (!__VLS_ctx.primaryPoll),
}));
const __VLS_6 = __VLS_5({
    ...{ 'onClick': {} },
    type: "primary",
    disabled: (!__VLS_ctx.primaryPoll),
}, ...__VLS_functionalComponentArgsRest(__VLS_5));
let __VLS_8;
let __VLS_9;
let __VLS_10;
const __VLS_11 = {
    onClick: (...[$event]) => {
        __VLS_ctx.goEvaluation(__VLS_ctx.primaryPoll?.id);
    }
};
__VLS_7.slots.default;
var __VLS_7;
const __VLS_12 = {}.ElButton;
/** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    ...{ 'onClick': {} },
}));
const __VLS_14 = __VLS_13({
    ...{ 'onClick': {} },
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
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "user-home__stats" },
});
for (const [metric] of __VLS_getVForSourceType((__VLS_ctx.metrics))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        key: (metric.label),
        ...{ class: "user-home__stat" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    (metric.label);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
    (metric.value);
}
var __VLS_3;
if (__VLS_ctx.loading) {
    const __VLS_20 = {}.ElSkeleton;
    /** @type {[typeof __VLS_components.ElSkeleton, typeof __VLS_components.elSkeleton, ]} */ ;
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
        animated: true,
        rows: (8),
    }));
    const __VLS_22 = __VLS_21({
        animated: true,
        rows: (8),
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
        ...{ class: "user-home__section" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-home__section-head" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "page-shell__eyebrow" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
        ...{ class: "user-home__section-title" },
    });
    const __VLS_24 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }));
    const __VLS_26 = __VLS_25({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    let __VLS_28;
    let __VLS_29;
    let __VLS_30;
    const __VLS_31 = {
        onClick: (...[$event]) => {
            if (!!(__VLS_ctx.loading))
                return;
            __VLS_ctx.router.push('/user/home');
        }
    };
    __VLS_27.slots.default;
    var __VLS_27;
    if (__VLS_ctx.home?.latestPolls?.length) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "user-home__grid" },
        });
        for (const [poll] of __VLS_getVForSourceType((__VLS_ctx.home.latestPolls))) {
            const __VLS_32 = {}.ElCard;
            /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
            // @ts-ignore
            const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
                key: (poll.id),
                shadow: "never",
                ...{ class: "user-home__poll card-surface" },
            }));
            const __VLS_34 = __VLS_33({
                key: (poll.id),
                shadow: "never",
                ...{ class: "user-home__poll card-surface" },
            }, ...__VLS_functionalComponentArgsRest(__VLS_33));
            __VLS_35.slots.default;
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-home__poll-top" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
                ...{ class: "user-home__poll-title" },
            });
            (poll.title);
            __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
                ...{ class: "user-home__poll-desc" },
            });
            (poll.description || '暂无描述');
            const __VLS_36 = {}.ElTag;
            /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
            // @ts-ignore
            const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
                effect: "plain",
                type: (poll.status === 2 ? 'success' : poll.status === 1 ? 'warning' : 'info'),
            }));
            const __VLS_38 = __VLS_37({
                effect: "plain",
                type: (poll.status === 2 ? 'success' : poll.status === 1 ? 'warning' : 'info'),
            }, ...__VLS_functionalComponentArgsRest(__VLS_37));
            __VLS_39.slots.default;
            (poll.statusLabel);
            var __VLS_39;
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-home__poll-tags" },
            });
            const __VLS_40 = {}.ElTag;
            /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
            // @ts-ignore
            const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
                effect: "plain",
            }));
            const __VLS_42 = __VLS_41({
                effect: "plain",
            }, ...__VLS_functionalComponentArgsRest(__VLS_41));
            __VLS_43.slots.default;
            (poll.pollTypeLabel);
            var __VLS_43;
            if (poll.anonymous) {
                const __VLS_44 = {}.ElTag;
                /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
                // @ts-ignore
                const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
                    effect: "plain",
                    type: "warning",
                }));
                const __VLS_46 = __VLS_45({
                    effect: "plain",
                    type: "warning",
                }, ...__VLS_functionalComponentArgsRest(__VLS_45));
                __VLS_47.slots.default;
                var __VLS_47;
            }
            const __VLS_48 = {}.ElTag;
            /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
            // @ts-ignore
            const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
                effect: "plain",
                type: "info",
            }));
            const __VLS_50 = __VLS_49({
                effect: "plain",
                type: "info",
            }, ...__VLS_functionalComponentArgsRest(__VLS_49));
            __VLS_51.slots.default;
            (poll.voteCount || 0);
            var __VLS_51;
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-home__poll-meta" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
            (__VLS_ctx.formatDateTime(poll.startTime));
            __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
            (__VLS_ctx.formatDateTime(poll.endTime));
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-home__poll-actions" },
            });
            const __VLS_52 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
                ...{ 'onClick': {} },
                type: "primary",
                size: "small",
            }));
            const __VLS_54 = __VLS_53({
                ...{ 'onClick': {} },
                type: "primary",
                size: "small",
            }, ...__VLS_functionalComponentArgsRest(__VLS_53));
            let __VLS_56;
            let __VLS_57;
            let __VLS_58;
            const __VLS_59 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.home?.latestPolls?.length))
                        return;
                    __VLS_ctx.goEvaluation(poll.id);
                }
            };
            __VLS_55.slots.default;
            (poll.status === 2 ? '去投票' : '查看详情');
            var __VLS_55;
            const __VLS_60 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
                ...{ 'onClick': {} },
                size: "small",
            }));
            const __VLS_62 = __VLS_61({
                ...{ 'onClick': {} },
                size: "small",
            }, ...__VLS_functionalComponentArgsRest(__VLS_61));
            let __VLS_64;
            let __VLS_65;
            let __VLS_66;
            const __VLS_67 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.home?.latestPolls?.length))
                        return;
                    __VLS_ctx.goResult(poll.id);
                }
            };
            __VLS_63.slots.default;
            var __VLS_63;
            const __VLS_68 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_69 = __VLS_asFunctionalComponent(__VLS_68, new __VLS_68({
                ...{ 'onClick': {} },
                size: "small",
            }));
            const __VLS_70 = __VLS_69({
                ...{ 'onClick': {} },
                size: "small",
            }, ...__VLS_functionalComponentArgsRest(__VLS_69));
            let __VLS_72;
            let __VLS_73;
            let __VLS_74;
            const __VLS_75 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.home?.latestPolls?.length))
                        return;
                    __VLS_ctx.favorite(poll.id);
                }
            };
            __VLS_71.slots.default;
            var __VLS_71;
            var __VLS_35;
        }
    }
    else {
        /** @type {[typeof AppEmptyState, ]} */ ;
        // @ts-ignore
        const __VLS_76 = __VLS_asFunctionalComponent(AppEmptyState, new AppEmptyState({
            description: "暂无最新评测",
        }));
        const __VLS_77 = __VLS_76({
            description: "暂无最新评测",
        }, ...__VLS_functionalComponentArgsRest(__VLS_76));
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
        ...{ class: "user-home__section" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-home__section-head" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "page-shell__eyebrow" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
        ...{ class: "user-home__section-title" },
    });
    const __VLS_79 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_80 = __VLS_asFunctionalComponent(__VLS_79, new __VLS_79({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }));
    const __VLS_81 = __VLS_80({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_80));
    let __VLS_83;
    let __VLS_84;
    let __VLS_85;
    const __VLS_86 = {
        onClick: (...[$event]) => {
            if (!!(__VLS_ctx.loading))
                return;
            __VLS_ctx.router.push('/user/my-votes');
        }
    };
    __VLS_82.slots.default;
    var __VLS_82;
    if (__VLS_ctx.home?.hotPolls?.length) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "user-home__grid" },
        });
        for (const [poll] of __VLS_getVForSourceType((__VLS_ctx.home.hotPolls))) {
            const __VLS_87 = {}.ElCard;
            /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
            // @ts-ignore
            const __VLS_88 = __VLS_asFunctionalComponent(__VLS_87, new __VLS_87({
                key: (poll.id),
                shadow: "never",
                ...{ class: "user-home__poll card-surface" },
            }));
            const __VLS_89 = __VLS_88({
                key: (poll.id),
                shadow: "never",
                ...{ class: "user-home__poll card-surface" },
            }, ...__VLS_functionalComponentArgsRest(__VLS_88));
            __VLS_90.slots.default;
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-home__poll-top" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
                ...{ class: "user-home__poll-title" },
            });
            (poll.title);
            __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
                ...{ class: "user-home__poll-desc" },
            });
            (poll.description || '暂无描述');
            const __VLS_91 = {}.ElTag;
            /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
            // @ts-ignore
            const __VLS_92 = __VLS_asFunctionalComponent(__VLS_91, new __VLS_91({
                effect: "plain",
                type: "success",
            }));
            const __VLS_93 = __VLS_92({
                effect: "plain",
                type: "success",
            }, ...__VLS_functionalComponentArgsRest(__VLS_92));
            __VLS_94.slots.default;
            (poll.voteCount || 0);
            var __VLS_94;
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-home__poll-tags" },
            });
            const __VLS_95 = {}.ElTag;
            /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
            // @ts-ignore
            const __VLS_96 = __VLS_asFunctionalComponent(__VLS_95, new __VLS_95({
                effect: "plain",
            }));
            const __VLS_97 = __VLS_96({
                effect: "plain",
            }, ...__VLS_functionalComponentArgsRest(__VLS_96));
            __VLS_98.slots.default;
            (poll.pollTypeLabel);
            var __VLS_98;
            if (poll.anonymous) {
                const __VLS_99 = {}.ElTag;
                /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
                // @ts-ignore
                const __VLS_100 = __VLS_asFunctionalComponent(__VLS_99, new __VLS_99({
                    effect: "plain",
                    type: "warning",
                }));
                const __VLS_101 = __VLS_100({
                    effect: "plain",
                    type: "warning",
                }, ...__VLS_functionalComponentArgsRest(__VLS_100));
                __VLS_102.slots.default;
                var __VLS_102;
            }
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-home__poll-actions" },
            });
            const __VLS_103 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_104 = __VLS_asFunctionalComponent(__VLS_103, new __VLS_103({
                ...{ 'onClick': {} },
                type: "primary",
                size: "small",
            }));
            const __VLS_105 = __VLS_104({
                ...{ 'onClick': {} },
                type: "primary",
                size: "small",
            }, ...__VLS_functionalComponentArgsRest(__VLS_104));
            let __VLS_107;
            let __VLS_108;
            let __VLS_109;
            const __VLS_110 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.home?.hotPolls?.length))
                        return;
                    __VLS_ctx.goEvaluation(poll.id);
                }
            };
            __VLS_106.slots.default;
            var __VLS_106;
            const __VLS_111 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_112 = __VLS_asFunctionalComponent(__VLS_111, new __VLS_111({
                ...{ 'onClick': {} },
                size: "small",
            }));
            const __VLS_113 = __VLS_112({
                ...{ 'onClick': {} },
                size: "small",
            }, ...__VLS_functionalComponentArgsRest(__VLS_112));
            let __VLS_115;
            let __VLS_116;
            let __VLS_117;
            const __VLS_118 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.home?.hotPolls?.length))
                        return;
                    __VLS_ctx.goResult(poll.id);
                }
            };
            __VLS_114.slots.default;
            var __VLS_114;
            var __VLS_90;
        }
    }
    else {
        /** @type {[typeof AppEmptyState, ]} */ ;
        // @ts-ignore
        const __VLS_119 = __VLS_asFunctionalComponent(AppEmptyState, new AppEmptyState({
            description: "暂无热门评测",
        }));
        const __VLS_120 = __VLS_119({
            description: "暂无热门评测",
        }, ...__VLS_functionalComponentArgsRest(__VLS_119));
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
        ...{ class: "user-home__section" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-home__section-head" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "page-shell__eyebrow" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
        ...{ class: "user-home__section-title" },
    });
    const __VLS_122 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_123 = __VLS_asFunctionalComponent(__VLS_122, new __VLS_122({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
        disabled: (!__VLS_ctx.primaryPoll),
    }));
    const __VLS_124 = __VLS_123({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
        disabled: (!__VLS_ctx.primaryPoll),
    }, ...__VLS_functionalComponentArgsRest(__VLS_123));
    let __VLS_126;
    let __VLS_127;
    let __VLS_128;
    const __VLS_129 = {
        onClick: (...[$event]) => {
            if (!!(__VLS_ctx.loading))
                return;
            __VLS_ctx.router.push('/user/result/' + (__VLS_ctx.primaryPoll?.id ?? ''));
        }
    };
    __VLS_125.slots.default;
    var __VLS_125;
    if (__VLS_ctx.home?.endingSoonPolls?.length) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "user-home__grid" },
        });
        for (const [poll] of __VLS_getVForSourceType((__VLS_ctx.home.endingSoonPolls))) {
            const __VLS_130 = {}.ElCard;
            /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
            // @ts-ignore
            const __VLS_131 = __VLS_asFunctionalComponent(__VLS_130, new __VLS_130({
                key: (poll.id),
                shadow: "never",
                ...{ class: "user-home__poll card-surface" },
            }));
            const __VLS_132 = __VLS_131({
                key: (poll.id),
                shadow: "never",
                ...{ class: "user-home__poll card-surface" },
            }, ...__VLS_functionalComponentArgsRest(__VLS_131));
            __VLS_133.slots.default;
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-home__poll-top" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
                ...{ class: "user-home__poll-title" },
            });
            (poll.title);
            __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
                ...{ class: "user-home__poll-desc" },
            });
            (poll.description || '暂无描述');
            const __VLS_134 = {}.ElTag;
            /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
            // @ts-ignore
            const __VLS_135 = __VLS_asFunctionalComponent(__VLS_134, new __VLS_134({
                effect: "plain",
                type: "warning",
            }));
            const __VLS_136 = __VLS_135({
                effect: "plain",
                type: "warning",
            }, ...__VLS_functionalComponentArgsRest(__VLS_135));
            __VLS_137.slots.default;
            var __VLS_137;
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-home__poll-meta" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
            (__VLS_ctx.formatDateTime(poll.startTime));
            __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
            (__VLS_ctx.formatDateTime(poll.endTime));
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-home__poll-actions" },
            });
            const __VLS_138 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_139 = __VLS_asFunctionalComponent(__VLS_138, new __VLS_138({
                ...{ 'onClick': {} },
                type: "primary",
                size: "small",
            }));
            const __VLS_140 = __VLS_139({
                ...{ 'onClick': {} },
                type: "primary",
                size: "small",
            }, ...__VLS_functionalComponentArgsRest(__VLS_139));
            let __VLS_142;
            let __VLS_143;
            let __VLS_144;
            const __VLS_145 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.home?.endingSoonPolls?.length))
                        return;
                    __VLS_ctx.goEvaluation(poll.id);
                }
            };
            __VLS_141.slots.default;
            var __VLS_141;
            const __VLS_146 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_147 = __VLS_asFunctionalComponent(__VLS_146, new __VLS_146({
                ...{ 'onClick': {} },
                size: "small",
            }));
            const __VLS_148 = __VLS_147({
                ...{ 'onClick': {} },
                size: "small",
            }, ...__VLS_functionalComponentArgsRest(__VLS_147));
            let __VLS_150;
            let __VLS_151;
            let __VLS_152;
            const __VLS_153 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.home?.endingSoonPolls?.length))
                        return;
                    __VLS_ctx.goResult(poll.id);
                }
            };
            __VLS_149.slots.default;
            var __VLS_149;
            var __VLS_133;
        }
    }
    else {
        /** @type {[typeof AppEmptyState, ]} */ ;
        // @ts-ignore
        const __VLS_154 = __VLS_asFunctionalComponent(AppEmptyState, new AppEmptyState({
            description: "暂无临近结束的评测",
        }));
        const __VLS_155 = __VLS_154({
            description: "暂无临近结束的评测",
        }, ...__VLS_functionalComponentArgsRest(__VLS_154));
    }
}
/** @type {__VLS_StyleScopedClasses['page-shell']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__hero']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__hero-copy']} */ ;
/** @type {__VLS_StyleScopedClasses['page-shell__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['page-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__actions']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__stats']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__stat']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__section']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['page-shell__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__grid']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-top']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-desc']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-tags']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-meta']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__section']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['page-shell__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__grid']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-top']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-desc']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-tags']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__section']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['page-shell__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__grid']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-top']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-desc']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-meta']} */ ;
/** @type {__VLS_StyleScopedClasses['user-home__poll-actions']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            AppEmptyState: AppEmptyState,
            formatDateTime: formatDateTime,
            router: router,
            home: home,
            loading: loading,
            metrics: metrics,
            primaryPoll: primaryPoll,
            goEvaluation: goEvaluation,
            goResult: goResult,
            favorite: favorite,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
