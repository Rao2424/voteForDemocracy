import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios';
import type { ApiResponse, HttpMethod } from '@contracts';
import { beginRequest, endRequest } from '@/utils/request-state';
import { clearAuthSession, readAuthSession } from '@/utils/storage';

export const AUTH_EXPIRED_EVENT = 'democracy:auth-expired';

export class ApiError extends Error {
  code: number;
  details: unknown;
  status?: number;

  constructor(code: number, message: string, details?: unknown, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.details = details;
    this.status = status;
  }
}

interface DemocracyRequestConfig extends Omit<AxiosRequestConfig, 'url' | 'method'> {
  path: string;
  method?: HttpMethod;
  pathParams?: Record<string, string | number>;
}

const httpClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '',
  timeout: 15_000,
});

function buildPath(path: string, pathParams?: Record<string, string | number>): string {
  if (!pathParams) {
    return path;
  }

  return path.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = pathParams[key];
    return value === undefined || value === null ? `{${key}}` : encodeURIComponent(String(value));
  });
}

function buildHeaders(config: AxiosRequestConfig): Record<string, string> {
  const headers: Record<string, string> = {};
  const session = readAuthSession();

  if (session?.token) {
    headers.Authorization = `${session.tokenType || 'Bearer'} ${session.token}`;
  }

  const sourceHeaders = config.headers;
  if (sourceHeaders && typeof sourceHeaders === 'object') {
    Object.assign(headers, sourceHeaders as Record<string, string>);
  }

  return headers;
}

function isApiResponse(value: unknown): value is ApiResponse<unknown> {
  return Boolean(
    value &&
      typeof value === 'object' &&
      'code' in value &&
      'message' in value &&
      'timestamp' in value,
  );
}

function triggerAuthExpired(): void {
  clearAuthSession();
  window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
}

function toApiError(error: unknown): never {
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

export async function request<T>(config: DemocracyRequestConfig): Promise<T> {
  beginRequest();

  try {
    const response: AxiosResponse<unknown> = await httpClient.request({
      ...config,
      url: buildPath(config.path, config.pathParams),
      method: config.method ?? 'GET',
      headers: buildHeaders(config),
    });

    if (config.responseType === 'blob' || config.responseType === 'arraybuffer') {
      return response.data as T;
    }

    const payload = response.data;
    if (isApiResponse(payload)) {
      if (payload.code === 200) {
        return payload.data as T;
      }

      if (payload.code === 401) {
        triggerAuthExpired();
      }

      throw new ApiError(payload.code, payload.message || '请求失败', payload.data);
    }

    return payload as T;
  } catch (error) {
    return toApiError(error);
  } finally {
    endRequest();
  }
}
