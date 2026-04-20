import type { PollOptionRequest, PollTypeCode, SwitchStatusCode } from '@contracts';

const POLL_TYPE_LABELS: Record<PollTypeCode, string> = {
  1: '单选',
  2: '多选',
  3: '评分',
};

const POLL_STATUS_LABELS: Record<number, string> = {
  0: '草稿',
  1: '待发布',
  2: '进行中',
  3: '已结束',
};

const SWITCH_STATUS_LABELS: Record<SwitchStatusCode, string> = {
  0: '禁用',
  1: '启用',
};

export function getPollTypeLabel(value?: number | null): string {
  if (value === null || value === undefined) {
    return '-';
  }

  return POLL_TYPE_LABELS[value as PollTypeCode] ?? `类型 ${value}`;
}

export function getPollStatusLabel(value?: number | null): string {
  if (value === null || value === undefined) {
    return '-';
  }

  return POLL_STATUS_LABELS[value] ?? `状态 ${value}`;
}

export function getSwitchStatusLabel(value?: number | null): string {
  if (value === null || value === undefined) {
    return '-';
  }

  return SWITCH_STATUS_LABELS[value as SwitchStatusCode] ?? `状态 ${value}`;
}

export function createPollOption(order = 1): PollOptionRequest {
  return {
    optionName: '',
    optionDesc: '',
    sortOrder: order,
    status: 1,
  };
}

