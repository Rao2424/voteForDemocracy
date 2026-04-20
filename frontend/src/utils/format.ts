import dayjs from 'dayjs';

export function formatDateTime(value?: string | null): string {
  if (!value) {
    return '-';
  }

  return dayjs(value).format('YYYY-MM-DD HH:mm:ss');
}

export function formatDate(value?: string | null): string {
  if (!value) {
    return '-';
  }

  return dayjs(value).format('YYYY-MM-DD');
}

export function formatNumber(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '-';
  }

  return new Intl.NumberFormat('zh-CN').format(value);
}

export function formatPercent(value: number | null | undefined, fractionDigits = 1): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '-';
  }

  return `${value.toFixed(fractionDigits)}%`;
}
