import { computed, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import AppEmptyState from '@/components/common/AppEmptyState.vue';
import { addFavorite, fetchMyVote, fetchPollDetail, submitVote as submitVoteApi } from '@/api/user';
import { ApiError } from '@/api/request';
import { formatDateTime } from '@/utils/format';
import { getPollStatusLabel, getPollTypeLabel, isActivePoll } from '@/utils/domain';
const route = useRoute();
const router = useRouter();
const loading = ref(true);
const submitting = ref(false);
const poll = ref(null);
const myVote = ref(null);
const singleChoice = ref(null);
const multiChoices = ref([]);
const scoreValues = reactive({});
const pollId = computed(() => {
    const raw = route.params.id;
    const value = Array.isArray(raw) ? raw[0] : raw;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
});
const voteOptions = computed(() => {
    return poll.value?.options.filter((option) => option.status == null || option.status === 1) ?? [];
});
const voteOpen = computed(() => Boolean(poll.value && isActivePoll(poll.value.status)));
const alreadyVoted = computed(() => Boolean(myVote.value));
const canSubmit = computed(() => {
    if (!poll.value || !voteOpen.value || alreadyVoted.value) {
        return false;
    }
    if (poll.value.pollType === 1) {
        return singleChoice.value != null;
    }
    if (poll.value.pollType === 2) {
        return multiChoices.value.length > 0;
    }
    return voteOptions.value.length > 0 && voteOptions.value.every((option) => {
        const score = scoreValues[option.id];
        return Number.isInteger(score) && score >= 1 && score <= 5;
    });
});
function resetScoreValues(options) {
    Object.keys(scoreValues).forEach((key) => {
        delete scoreValues[Number(key)];
    });
    options.forEach((option) => {
        scoreValues[option.id] = 3;
    });
}
function fillFormState(detail, vote) {
    const activeOptions = detail.options.filter((option) => option.status == null || option.status === 1);
    singleChoice.value = null;
    multiChoices.value = [];
    resetScoreValues(activeOptions);
    if (!vote) {
        return;
    }
    if (detail.pollType === 1) {
        singleChoice.value = vote.items[0]?.optionId ?? null;
        return;
    }
    if (detail.pollType === 2) {
        multiChoices.value = vote.items.map((item) => item.optionId).filter((optionId) => activeOptions.some((option) => option.id === optionId));
        return;
    }
    vote.items.forEach((item) => {
        if (item.scoreValue != null && item.optionId in scoreValues) {
            scoreValues[item.optionId] = item.scoreValue;
        }
    });
}
async function loadPage() {
    if (pollId.value == null) {
        ElMessage.error('无效的评测编号');
        router.back();
        return;
    }
    loading.value = true;
    try {
        const detail = await fetchPollDetail(pollId.value);
        const vote = await fetchMyVote(pollId.value).catch((error) => {
            if (error instanceof ApiError && error.code === 404) {
                return null;
            }
            throw error;
        });
        poll.value = detail;
        myVote.value = vote;
        fillFormState(detail, vote);
    }
    finally {
        loading.value = false;
    }
}
async function favorite() {
    if (!poll.value) {
        return;
    }
    await addFavorite(poll.value.id);
    ElMessage.success('已加入收藏');
}
async function submitVote() {
    if (!poll.value || pollId.value == null) {
        return;
    }
    const items = poll.value.pollType === 1
        ? singleChoice.value == null
            ? []
            : [{ optionId: singleChoice.value }]
        : poll.value.pollType === 2
            ? multiChoices.value.map((optionId) => ({ optionId }))
            : voteOptions.value.map((option) => ({
                optionId: option.id,
                scoreValue: scoreValues[option.id],
            }));
    if (!items.length) {
        ElMessage.warning('请先完成投票内容');
        return;
    }
    submitting.value = true;
    try {
        const record = await submitVoteApi(pollId.value, { items });
        myVote.value = record;
        ElMessage.success('投票成功');
        await router.replace(`/user/result/${pollId.value}`);
    }
    finally {
        submitting.value = false;
    }
}
watch(pollId, () => {
    void loadPage();
}, { immediate: true });
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['user-evaluation__alert-body']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__choice-copy']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__choice-copy']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__score-row']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__hero-top']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__form-head']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__score-row']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__hero-actions']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "page-shell user-evaluation" },
});
if (__VLS_ctx.loading) {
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
    const __VLS_4 = {}.ElSkeleton;
    /** @type {[typeof __VLS_components.ElSkeleton, typeof __VLS_components.elSkeleton, ]} */ ;
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
        animated: true,
        rows: (8),
    }));
    const __VLS_6 = __VLS_5({
        animated: true,
        rows: (8),
    }, ...__VLS_functionalComponentArgsRest(__VLS_5));
    var __VLS_3;
}
else if (__VLS_ctx.poll) {
    const __VLS_8 = {}.ElCard;
    /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        shadow: "never",
        ...{ class: "card-surface user-evaluation__hero" },
    }));
    const __VLS_10 = __VLS_9({
        shadow: "never",
        ...{ class: "card-surface user-evaluation__hero" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_11.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-evaluation__hero-top" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "page-shell__eyebrow" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({
        ...{ class: "page-title" },
    });
    (__VLS_ctx.poll.title);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "page-description" },
    });
    (__VLS_ctx.poll.description || '暂无描述');
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-evaluation__hero-actions" },
    });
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
            if (!!(__VLS_ctx.loading))
                return;
            if (!(__VLS_ctx.poll))
                return;
            __VLS_ctx.router.back();
        }
    };
    __VLS_15.slots.default;
    var __VLS_15;
    const __VLS_20 = {}.ElButton;
    /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_22 = __VLS_21({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    let __VLS_24;
    let __VLS_25;
    let __VLS_26;
    const __VLS_27 = {
        onClick: (...[$event]) => {
            if (!!(__VLS_ctx.loading))
                return;
            if (!(__VLS_ctx.poll))
                return;
            __VLS_ctx.router.push(`/user/result/${__VLS_ctx.poll.id}`);
        }
    };
    __VLS_23.slots.default;
    var __VLS_23;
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
        onClick: (__VLS_ctx.favorite)
    };
    __VLS_31.slots.default;
    var __VLS_31;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-evaluation__meta" },
    });
    const __VLS_36 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
        effect: "plain",
    }));
    const __VLS_38 = __VLS_37({
        effect: "plain",
    }, ...__VLS_functionalComponentArgsRest(__VLS_37));
    __VLS_39.slots.default;
    (__VLS_ctx.poll.pollTypeLabel || __VLS_ctx.getPollTypeLabel(__VLS_ctx.poll.pollType));
    var __VLS_39;
    const __VLS_40 = {}.ElTag;
    /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
    // @ts-ignore
    const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
        effect: "plain",
        type: (__VLS_ctx.poll.status === 2 ? 'success' : __VLS_ctx.poll.status === 1 ? 'warning' : 'info'),
    }));
    const __VLS_42 = __VLS_41({
        effect: "plain",
        type: (__VLS_ctx.poll.status === 2 ? 'success' : __VLS_ctx.poll.status === 1 ? 'warning' : 'info'),
    }, ...__VLS_functionalComponentArgsRest(__VLS_41));
    __VLS_43.slots.default;
    (__VLS_ctx.poll.statusLabel || __VLS_ctx.getPollStatusLabel(__VLS_ctx.poll.status));
    var __VLS_43;
    if (__VLS_ctx.poll.anonymous) {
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
    (__VLS_ctx.poll.creatorId);
    var __VLS_51;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-evaluation__timeline" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    (__VLS_ctx.formatDateTime(__VLS_ctx.poll.startTime));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    (__VLS_ctx.formatDateTime(__VLS_ctx.poll.endTime));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    (__VLS_ctx.formatDateTime(__VLS_ctx.poll.publishedAt));
    var __VLS_11;
    if (__VLS_ctx.alreadyVoted) {
        const __VLS_52 = {}.ElAlert;
        /** @type {[typeof __VLS_components.ElAlert, typeof __VLS_components.elAlert, typeof __VLS_components.ElAlert, typeof __VLS_components.elAlert, ]} */ ;
        // @ts-ignore
        const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
            title: "你已经提交过投票",
            type: "success",
            closable: (false),
            showIcon: true,
        }));
        const __VLS_54 = __VLS_53({
            title: "你已经提交过投票",
            type: "success",
            closable: (false),
            showIcon: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_53));
        __VLS_55.slots.default;
        {
            const { default: __VLS_thisSlot } = __VLS_55.slots;
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-evaluation__alert-body" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-evaluation__alert-actions" },
            });
            const __VLS_56 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({
                ...{ 'onClick': {} },
                type: "primary",
                size: "small",
            }));
            const __VLS_58 = __VLS_57({
                ...{ 'onClick': {} },
                type: "primary",
                size: "small",
            }, ...__VLS_functionalComponentArgsRest(__VLS_57));
            let __VLS_60;
            let __VLS_61;
            let __VLS_62;
            const __VLS_63 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.poll))
                        return;
                    if (!(__VLS_ctx.alreadyVoted))
                        return;
                    __VLS_ctx.router.push(`/user/result/${__VLS_ctx.poll.id}`);
                }
            };
            __VLS_59.slots.default;
            var __VLS_59;
            const __VLS_64 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_65 = __VLS_asFunctionalComponent(__VLS_64, new __VLS_64({
                ...{ 'onClick': {} },
                size: "small",
            }));
            const __VLS_66 = __VLS_65({
                ...{ 'onClick': {} },
                size: "small",
            }, ...__VLS_functionalComponentArgsRest(__VLS_65));
            let __VLS_68;
            let __VLS_69;
            let __VLS_70;
            const __VLS_71 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.poll))
                        return;
                    if (!(__VLS_ctx.alreadyVoted))
                        return;
                    __VLS_ctx.router.push('/user/my-votes');
                }
            };
            __VLS_67.slots.default;
            var __VLS_67;
        }
        var __VLS_55;
    }
    else if (!__VLS_ctx.voteOpen) {
        const __VLS_72 = {}.ElAlert;
        /** @type {[typeof __VLS_components.ElAlert, typeof __VLS_components.elAlert, typeof __VLS_components.ElAlert, typeof __VLS_components.elAlert, ]} */ ;
        // @ts-ignore
        const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
            title: "当前评测未开放投票",
            type: "warning",
            closable: (false),
            showIcon: true,
        }));
        const __VLS_74 = __VLS_73({
            title: "当前评测未开放投票",
            type: "warning",
            closable: (false),
            showIcon: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_73));
        __VLS_75.slots.default;
        {
            const { default: __VLS_thisSlot } = __VLS_75.slots;
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-evaluation__alert-body" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-evaluation__alert-actions" },
            });
            const __VLS_76 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_77 = __VLS_asFunctionalComponent(__VLS_76, new __VLS_76({
                ...{ 'onClick': {} },
                type: "primary",
                size: "small",
            }));
            const __VLS_78 = __VLS_77({
                ...{ 'onClick': {} },
                type: "primary",
                size: "small",
            }, ...__VLS_functionalComponentArgsRest(__VLS_77));
            let __VLS_80;
            let __VLS_81;
            let __VLS_82;
            const __VLS_83 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.poll))
                        return;
                    if (!!(__VLS_ctx.alreadyVoted))
                        return;
                    if (!(!__VLS_ctx.voteOpen))
                        return;
                    __VLS_ctx.router.push(`/user/result/${__VLS_ctx.poll.id}`);
                }
            };
            __VLS_79.slots.default;
            var __VLS_79;
        }
        var __VLS_75;
    }
    if (__VLS_ctx.voteOptions.length) {
        const __VLS_84 = {}.ElCard;
        /** @type {[typeof __VLS_components.ElCard, typeof __VLS_components.elCard, typeof __VLS_components.ElCard, typeof __VLS_components.elCard, ]} */ ;
        // @ts-ignore
        const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
            shadow: "never",
            ...{ class: "card-surface user-evaluation__form-card" },
        }));
        const __VLS_86 = __VLS_85({
            shadow: "never",
            ...{ class: "card-surface user-evaluation__form-card" },
        }, ...__VLS_functionalComponentArgsRest(__VLS_85));
        __VLS_87.slots.default;
        if (!__VLS_ctx.alreadyVoted) {
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-evaluation__form-head" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
                ...{ class: "page-shell__eyebrow" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
                ...{ class: "user-evaluation__section-title" },
            });
            (__VLS_ctx.poll.pollType === 1 ? '单选题' : __VLS_ctx.poll.pollType === 2 ? '多选题' : '评分题');
            const __VLS_88 = {}.ElTag;
            /** @type {[typeof __VLS_components.ElTag, typeof __VLS_components.elTag, typeof __VLS_components.ElTag, typeof __VLS_components.elTag, ]} */ ;
            // @ts-ignore
            const __VLS_89 = __VLS_asFunctionalComponent(__VLS_88, new __VLS_88({
                effect: "plain",
                type: "info",
            }));
            const __VLS_90 = __VLS_89({
                effect: "plain",
                type: "info",
            }, ...__VLS_functionalComponentArgsRest(__VLS_89));
            __VLS_91.slots.default;
            (__VLS_ctx.voteOptions.length);
            var __VLS_91;
            if (__VLS_ctx.poll.pollType === 1) {
                __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                    ...{ class: "user-evaluation__choice-list" },
                });
                const __VLS_92 = {}.ElRadioGroup;
                /** @type {[typeof __VLS_components.ElRadioGroup, typeof __VLS_components.elRadioGroup, typeof __VLS_components.ElRadioGroup, typeof __VLS_components.elRadioGroup, ]} */ ;
                // @ts-ignore
                const __VLS_93 = __VLS_asFunctionalComponent(__VLS_92, new __VLS_92({
                    modelValue: (__VLS_ctx.singleChoice),
                    ...{ class: "user-evaluation__radio-group" },
                }));
                const __VLS_94 = __VLS_93({
                    modelValue: (__VLS_ctx.singleChoice),
                    ...{ class: "user-evaluation__radio-group" },
                }, ...__VLS_functionalComponentArgsRest(__VLS_93));
                __VLS_95.slots.default;
                for (const [option] of __VLS_getVForSourceType((__VLS_ctx.voteOptions))) {
                    const __VLS_96 = {}.ElRadio;
                    /** @type {[typeof __VLS_components.ElRadio, typeof __VLS_components.elRadio, typeof __VLS_components.ElRadio, typeof __VLS_components.elRadio, ]} */ ;
                    // @ts-ignore
                    const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
                        key: (option.id),
                        label: (option.id),
                        ...{ class: "user-evaluation__choice-card" },
                    }));
                    const __VLS_98 = __VLS_97({
                        key: (option.id),
                        label: (option.id),
                        ...{ class: "user-evaluation__choice-card" },
                    }, ...__VLS_functionalComponentArgsRest(__VLS_97));
                    __VLS_99.slots.default;
                    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                        ...{ class: "user-evaluation__choice-copy" },
                    });
                    __VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
                    (option.optionName);
                    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
                    (option.optionDesc || '无说明');
                    var __VLS_99;
                }
                var __VLS_95;
            }
            else if (__VLS_ctx.poll.pollType === 2) {
                __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                    ...{ class: "user-evaluation__choice-list" },
                });
                const __VLS_100 = {}.ElCheckboxGroup;
                /** @type {[typeof __VLS_components.ElCheckboxGroup, typeof __VLS_components.elCheckboxGroup, typeof __VLS_components.ElCheckboxGroup, typeof __VLS_components.elCheckboxGroup, ]} */ ;
                // @ts-ignore
                const __VLS_101 = __VLS_asFunctionalComponent(__VLS_100, new __VLS_100({
                    modelValue: (__VLS_ctx.multiChoices),
                    ...{ class: "user-evaluation__checkbox-group" },
                }));
                const __VLS_102 = __VLS_101({
                    modelValue: (__VLS_ctx.multiChoices),
                    ...{ class: "user-evaluation__checkbox-group" },
                }, ...__VLS_functionalComponentArgsRest(__VLS_101));
                __VLS_103.slots.default;
                for (const [option] of __VLS_getVForSourceType((__VLS_ctx.voteOptions))) {
                    const __VLS_104 = {}.ElCheckbox;
                    /** @type {[typeof __VLS_components.ElCheckbox, typeof __VLS_components.elCheckbox, typeof __VLS_components.ElCheckbox, typeof __VLS_components.elCheckbox, ]} */ ;
                    // @ts-ignore
                    const __VLS_105 = __VLS_asFunctionalComponent(__VLS_104, new __VLS_104({
                        key: (option.id),
                        label: (option.id),
                        ...{ class: "user-evaluation__choice-card" },
                    }));
                    const __VLS_106 = __VLS_105({
                        key: (option.id),
                        label: (option.id),
                        ...{ class: "user-evaluation__choice-card" },
                    }, ...__VLS_functionalComponentArgsRest(__VLS_105));
                    __VLS_107.slots.default;
                    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                        ...{ class: "user-evaluation__choice-copy" },
                    });
                    __VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
                    (option.optionName);
                    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
                    (option.optionDesc || '无说明');
                    var __VLS_107;
                }
                var __VLS_103;
            }
            else {
                __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                    ...{ class: "user-evaluation__score-list" },
                });
                for (const [option] of __VLS_getVForSourceType((__VLS_ctx.voteOptions))) {
                    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                        key: (option.id),
                        ...{ class: "user-evaluation__score-row" },
                    });
                    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
                    __VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
                    (option.optionName);
                    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
                    (option.optionDesc || '无说明');
                    const __VLS_108 = {}.ElInputNumber;
                    /** @type {[typeof __VLS_components.ElInputNumber, typeof __VLS_components.elInputNumber, ]} */ ;
                    // @ts-ignore
                    const __VLS_109 = __VLS_asFunctionalComponent(__VLS_108, new __VLS_108({
                        modelValue: (__VLS_ctx.scoreValues[option.id]),
                        min: (1),
                        max: (5),
                        step: (1),
                        controlsPosition: "right",
                    }));
                    const __VLS_110 = __VLS_109({
                        modelValue: (__VLS_ctx.scoreValues[option.id]),
                        min: (1),
                        max: (5),
                        step: (1),
                        controlsPosition: "right",
                    }, ...__VLS_functionalComponentArgsRest(__VLS_109));
                }
            }
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "user-evaluation__submit" },
            });
            const __VLS_112 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_113 = __VLS_asFunctionalComponent(__VLS_112, new __VLS_112({
                ...{ 'onClick': {} },
                type: "primary",
                loading: (__VLS_ctx.submitting),
                disabled: (!__VLS_ctx.canSubmit),
            }));
            const __VLS_114 = __VLS_113({
                ...{ 'onClick': {} },
                type: "primary",
                loading: (__VLS_ctx.submitting),
                disabled: (!__VLS_ctx.canSubmit),
            }, ...__VLS_functionalComponentArgsRest(__VLS_113));
            let __VLS_116;
            let __VLS_117;
            let __VLS_118;
            const __VLS_119 = {
                onClick: (__VLS_ctx.submitVote)
            };
            __VLS_115.slots.default;
            var __VLS_115;
            const __VLS_120 = {}.ElButton;
            /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
            // @ts-ignore
            const __VLS_121 = __VLS_asFunctionalComponent(__VLS_120, new __VLS_120({
                ...{ 'onClick': {} },
            }));
            const __VLS_122 = __VLS_121({
                ...{ 'onClick': {} },
            }, ...__VLS_functionalComponentArgsRest(__VLS_121));
            let __VLS_124;
            let __VLS_125;
            let __VLS_126;
            const __VLS_127 = {
                onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    if (!(__VLS_ctx.poll))
                        return;
                    if (!(__VLS_ctx.voteOptions.length))
                        return;
                    if (!(!__VLS_ctx.alreadyVoted))
                        return;
                    __VLS_ctx.router.push('/user/my-votes');
                }
            };
            __VLS_123.slots.default;
            var __VLS_123;
        }
        else {
            /** @type {[typeof AppEmptyState, typeof AppEmptyState, ]} */ ;
            // @ts-ignore
            const __VLS_128 = __VLS_asFunctionalComponent(AppEmptyState, new AppEmptyState({
                description: "当前投票已完成，可以前往结果页继续查看统计。",
            }));
            const __VLS_129 = __VLS_128({
                description: "当前投票已完成，可以前往结果页继续查看统计。",
            }, ...__VLS_functionalComponentArgsRest(__VLS_128));
            __VLS_130.slots.default;
            {
                const { extra: __VLS_thisSlot } = __VLS_130.slots;
                const __VLS_131 = {}.ElSpace;
                /** @type {[typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, typeof __VLS_components.ElSpace, typeof __VLS_components.elSpace, ]} */ ;
                // @ts-ignore
                const __VLS_132 = __VLS_asFunctionalComponent(__VLS_131, new __VLS_131({}));
                const __VLS_133 = __VLS_132({}, ...__VLS_functionalComponentArgsRest(__VLS_132));
                __VLS_134.slots.default;
                const __VLS_135 = {}.ElButton;
                /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
                // @ts-ignore
                const __VLS_136 = __VLS_asFunctionalComponent(__VLS_135, new __VLS_135({
                    ...{ 'onClick': {} },
                    type: "primary",
                }));
                const __VLS_137 = __VLS_136({
                    ...{ 'onClick': {} },
                    type: "primary",
                }, ...__VLS_functionalComponentArgsRest(__VLS_136));
                let __VLS_139;
                let __VLS_140;
                let __VLS_141;
                const __VLS_142 = {
                    onClick: (...[$event]) => {
                        if (!!(__VLS_ctx.loading))
                            return;
                        if (!(__VLS_ctx.poll))
                            return;
                        if (!(__VLS_ctx.voteOptions.length))
                            return;
                        if (!!(!__VLS_ctx.alreadyVoted))
                            return;
                        __VLS_ctx.router.push(`/user/result/${__VLS_ctx.poll.id}`);
                    }
                };
                __VLS_138.slots.default;
                var __VLS_138;
                const __VLS_143 = {}.ElButton;
                /** @type {[typeof __VLS_components.ElButton, typeof __VLS_components.elButton, typeof __VLS_components.ElButton, typeof __VLS_components.elButton, ]} */ ;
                // @ts-ignore
                const __VLS_144 = __VLS_asFunctionalComponent(__VLS_143, new __VLS_143({
                    ...{ 'onClick': {} },
                }));
                const __VLS_145 = __VLS_144({
                    ...{ 'onClick': {} },
                }, ...__VLS_functionalComponentArgsRest(__VLS_144));
                let __VLS_147;
                let __VLS_148;
                let __VLS_149;
                const __VLS_150 = {
                    onClick: (...[$event]) => {
                        if (!!(__VLS_ctx.loading))
                            return;
                        if (!(__VLS_ctx.poll))
                            return;
                        if (!(__VLS_ctx.voteOptions.length))
                            return;
                        if (!!(!__VLS_ctx.alreadyVoted))
                            return;
                        __VLS_ctx.router.push('/user/favorites');
                    }
                };
                __VLS_146.slots.default;
                var __VLS_146;
                var __VLS_134;
            }
            var __VLS_130;
        }
        var __VLS_87;
    }
    else {
        /** @type {[typeof AppEmptyState, ]} */ ;
        // @ts-ignore
        const __VLS_151 = __VLS_asFunctionalComponent(AppEmptyState, new AppEmptyState({
            description: "当前评测没有可参与的有效选项。",
        }));
        const __VLS_152 = __VLS_151({
            description: "当前评测没有可参与的有效选项。",
        }, ...__VLS_functionalComponentArgsRest(__VLS_151));
    }
}
/** @type {__VLS_StyleScopedClasses['page-shell']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__hero']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__hero-top']} */ ;
/** @type {__VLS_StyleScopedClasses['page-shell__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['page-title']} */ ;
/** @type {__VLS_StyleScopedClasses['page-description']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__hero-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__meta']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__timeline']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__alert-body']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__alert-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__alert-body']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__alert-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['card-surface']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__form-card']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__form-head']} */ ;
/** @type {__VLS_StyleScopedClasses['page-shell__eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__choice-list']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__radio-group']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__choice-card']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__choice-copy']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__choice-list']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__checkbox-group']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__choice-card']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__choice-copy']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__score-list']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__score-row']} */ ;
/** @type {__VLS_StyleScopedClasses['user-evaluation__submit']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            AppEmptyState: AppEmptyState,
            formatDateTime: formatDateTime,
            getPollStatusLabel: getPollStatusLabel,
            getPollTypeLabel: getPollTypeLabel,
            router: router,
            loading: loading,
            submitting: submitting,
            poll: poll,
            singleChoice: singleChoice,
            multiChoices: multiChoices,
            scoreValues: scoreValues,
            voteOptions: voteOptions,
            voteOpen: voteOpen,
            alreadyVoted: alreadyVoted,
            canSubmit: canSubmit,
            favorite: favorite,
            submitVote: submitVote,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
