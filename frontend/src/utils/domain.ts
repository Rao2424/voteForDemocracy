import type {
  AnnouncementStatusCode,
  PollLifecycleStatusCode,
  PollTypeCode,
  SwitchStatusCode,
} from '@contracts';

const POLL_TYPE_LABELS: Record<PollTypeCode, string> = {
  1: '单选',
  2: '多选',
  3: '评分',
};

const POLL_STATUS_LABELS: Record<PollLifecycleStatusCode, string> = {
  0: '草稿',
  1: '待开始',
  2: '进行中',
  3: '已结束',
};

const ANNOUNCEMENT_STATUS_LABELS: Record<AnnouncementStatusCode, string> = {
  0: '草稿',
  1: '已发布',
  2: '已归档',
};

const SWITCH_STATUS_LABELS: Record<SwitchStatusCode, string> = {
  0: '停用',
  1: '启用',
};

export function getPollTypeLabel(value?: number | null): string {
  return value != null && value in POLL_TYPE_LABELS ? POLL_TYPE_LABELS[value as PollTypeCode] : '未知';
}

export function getPollStatusLabel(value?: number | null): string {
  return value != null && value in POLL_STATUS_LABELS ? POLL_STATUS_LABELS[value as PollLifecycleStatusCode] : '未知';
}

export function getAnnouncementStatusLabel(value?: number | null): string {
  return value != null && value in ANNOUNCEMENT_STATUS_LABELS
    ? ANNOUNCEMENT_STATUS_LABELS[value as AnnouncementStatusCode]
    : '未知';
}

export function getSwitchStatusLabel(value?: number | null): string {
  return value != null && value in SWITCH_STATUS_LABELS ? SWITCH_STATUS_LABELS[value as SwitchStatusCode] : '未知';
}

export function isActivePoll(value?: number | null): boolean {
  return value === 2;
}

export function isEndedPoll(value?: number | null): boolean {
  return value === 3;
}
