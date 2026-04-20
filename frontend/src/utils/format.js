import dayjs from 'dayjs';
export function formatDateTime(value) {
    if (!value) {
        return '-';
    }
    return dayjs(value).format('YYYY-MM-DD HH:mm:ss');
}
export function formatDate(value) {
    if (!value) {
        return '-';
    }
    return dayjs(value).format('YYYY-MM-DD');
}
export function formatNumber(value) {
    if (value === null || value === undefined || Number.isNaN(value)) {
        return '-';
    }
    return new Intl.NumberFormat('zh-CN').format(value);
}
export function formatPercent(value, fractionDigits = 1) {
    if (value === null || value === undefined || Number.isNaN(value)) {
        return '-';
    }
    return `${value.toFixed(fractionDigits)}%`;
}
