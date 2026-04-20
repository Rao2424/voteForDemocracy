import { API_ENDPOINTS } from '@/api/endpoints';
import { request } from '@/api/request';
export function login(payload) {
    return request({
        path: API_ENDPOINTS.auth.login.path,
        method: API_ENDPOINTS.auth.login.method,
        data: payload,
    });
}
export function register(payload) {
    return request({
        path: API_ENDPOINTS.auth.register.path,
        method: API_ENDPOINTS.auth.register.method,
        data: payload,
    });
}
export function fetchCurrentUser() {
    return request({
        path: API_ENDPOINTS.auth.me.path,
        method: API_ENDPOINTS.auth.me.method,
    });
}
