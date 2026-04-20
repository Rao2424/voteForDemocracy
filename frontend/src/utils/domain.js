const POLL_TYPE_LABELS = {
    1: '单选',
    2: '多选',
    3: '评分',
};
const POLL_STATUS_LABELS = {
    0: '草稿',
    1: '待开始',
    2: '进行中',
    3: '已结束',
};
const ANNOUNCEMENT_STATUS_LABELS = {
    0: '草稿',
    1: '已发布',
    2: '已归档',
};
const SWITCH_STATUS_LABELS = {
    0: '停用',
    1: '启用',
};
export function getPollTypeLabel(value) {
    return value != null && value in POLL_TYPE_LABELS ? POLL_TYPE_LABELS[value] : '未知';
}
export function getPollStatusLabel(value) {
    return value != null && value in POLL_STATUS_LABELS ? POLL_STATUS_LABELS[value] : '未知';
}
export function getAnnouncementStatusLabel(value) {
    return value != null && value in ANNOUNCEMENT_STATUS_LABELS
        ? ANNOUNCEMENT_STATUS_LABELS[value]
        : '未知';
}
export function getSwitchStatusLabel(value) {
    return value != null && value in SWITCH_STATUS_LABELS ? SWITCH_STATUS_LABELS[value] : '未知';
}
export function isActivePoll(value) {
    return value === 2;
}
export function isEndedPoll(value) {
    return value === 3;
}
