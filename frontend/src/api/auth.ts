import type { CurrentUser, LoginRequest, LoginResponse, RegisterRequest } from '@contracts';
import { API_ENDPOINTS } from '@/api/endpoints';
import { request } from '@/api/request';

export function login(payload: LoginRequest): Promise<LoginResponse> {
  return request<LoginResponse>({
    path: API_ENDPOINTS.auth.login.path,
    method: API_ENDPOINTS.auth.login.method,
    data: payload,
  });
}

export function register(payload: RegisterRequest): Promise<LoginResponse> {
  return request<LoginResponse>({
    path: API_ENDPOINTS.auth.register.path,
    method: API_ENDPOINTS.auth.register.method,
    data: payload,
  });
}

export function fetchCurrentUser(): Promise<CurrentUser> {
  return request<CurrentUser>({
    path: API_ENDPOINTS.auth.me.path,
    method: API_ENDPOINTS.auth.me.method,
  });
}
