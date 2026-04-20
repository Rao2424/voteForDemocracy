import axios from 'axios';
import { beginRequest, endRequest } from '@/utils/request-state';
import { clearAuthSession, readAuthSession } from '@/utils/storage';
export const AUTH_EXPIRED_EVENT = 'democracy:auth-expired';
export class ApiError extends Error {
    code;
    details;
    status;
    constructor(code, message, details, status) {
        super(message);
        this.name = 'ApiError';
        this.code = code;
        this.details = details;
        this.status = status;
    }
}
const httpClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL ?? '',
    timeout: 15_000,
});
function buildPath(path, pathParams) {
    if (!pathParams) {
        return path;
    }
    return path.replace(/\{(\w+)\}/g, (_, key) => {
        const value = pathParams[key];
        return value === undefined || value === null ? `{${key}}` : encodeURIComponent(String(value));
    });
}
function buildHeaders(config) {
    const headers = {};
    const session = readAuthSession();
    if (session?.token) {
        headers.Authorization = `${session.tokenType || 'Bearer'} ${session.token}`;
    }
    const sourceHeaders = config.headers;
    if (sourceHeaders && typeof sourceHeaders === 'object') {
        Object.assign(headers, sourceHeaders);
    }
    return headers;
}
function isApiResponse(value) {
    return Boolean(value &&
        typeof value === 'object' &&
        'code' in value &&
        'message' in value &&
        'timestamp' in value);
}
function triggerAuthExpired() {
    clearAuthSession();
    window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
}
function toApiError(error) {
    if (error instanceof ApiError) {
        throw error;
    }
    if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const responseData = error.response?.data;
        if (isApiResponse(responseData)) {
            if (responseData.code === 401) {
                triggerAuthExpired();
            }
            throw new ApiError(responseData.code, responseData.message || '请求失败', responseData.data, status);
        }
        if (status === 401) {
            triggerAuthExpired();
            throw new ApiError(401, '登录已过期，请重新登录。', responseData, status);
        }
        if (status === 403) {
            throw new ApiError(403, '无权访问。', responseData, status);
        }
        if (status === 404) {
            throw new ApiError(404, '资源不存在。', responseData, status);
        }
        throw new ApiError(status ?? 500, error.message || '网络请求失败。', responseData, status);
    }
    if (error instanceof Error) {
        throw new ApiError(500, error.message, error);
    }
    throw new ApiError(500, '请求失败。', error);
}
export async function request(config) {
    beginRequest();
    try {
        const response = await httpClient.request({
            ...config,
            url: buildPath(config.path, config.pathParams),
            method: config.method ?? 'GET',
            headers: buildHeaders(config),
        });
        if (config.responseType === 'blob' || config.responseType === 'arraybuffer') {
            return response.data;
        }
        const payload = response.data;
        if (isApiResponse(payload)) {
            if (payload.code === 200) {
                return payload.data;
            }
            if (payload.code === 401) {
                triggerAuthExpired();
            }
            throw new ApiError(payload.code, payload.message || '请求失败', payload.data);
        }
        return payload;
    }
    catch (error) {
        return toApiError(error);
    }
    finally {
        endRequest();
    }
}
