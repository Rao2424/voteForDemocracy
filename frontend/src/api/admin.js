import { API_ENDPOINTS } from '@/api/endpoints';
import { request } from '@/api/request';
export function fetchAdminDashboardOverview(trendDays = 7, topN = 5) {
    return request({
        path: API_ENDPOINTS.dashboard.overview.path,
        method: API_ENDPOINTS.dashboard.overview.method,
        params: { trendDays, topN },
    });
}
export function fetchAdminPollPage(params = {}) {
    return request({
        path: API_ENDPOINTS.pollsAdmin.page.path,
        method: API_ENDPOINTS.pollsAdmin.page.method,
        params,
    });
}
export function fetchAdminPollDetail(id) {
    return request({
        path: API_ENDPOINTS.pollsAdmin.detail.path,
        method: API_ENDPOINTS.pollsAdmin.detail.method,
        pathParams: { id },
    });
}
export function createAdminPoll(payload) {
    return request({
        path: API_ENDPOINTS.pollsAdmin.create.path,
        method: API_ENDPOINTS.pollsAdmin.create.method,
        data: payload,
    });
}
export function updateAdminPoll(id, payload) {
    return request({
        path: API_ENDPOINTS.pollsAdmin.update.path,
        method: API_ENDPOINTS.pollsAdmin.update.method,
        pathParams: { id },
        data: payload,
    });
}
export function publishAdminPoll(id, payload) {
    return request({
        path: API_ENDPOINTS.pollsAdmin.publish.path,
        method: API_ENDPOINTS.pollsAdmin.publish.method,
        pathParams: { id },
        data: payload,
    });
}
export function deleteAdminPoll(id) {
    return request({
        path: API_ENDPOINTS.pollsAdmin.remove.path,
        method: API_ENDPOINTS.pollsAdmin.remove.method,
        pathParams: { id },
    });
}
export function fetchAdminPollResult(id, topN = 10) {
    return request({
        path: API_ENDPOINTS.pollsAdmin.result.path,
        method: API_ENDPOINTS.pollsAdmin.result.method,
        pathParams: { id },
        params: { topN },
    });
}
export function exportAdminPollResult(pollId, topN = 10) {
    return request({
        path: API_ENDPOINTS.export.result.path,
        method: API_ENDPOINTS.export.result.method,
        params: { pollId, topN },
        responseType: 'blob',
    });
}
export function fetchAdminUserPage(params = {}) {
    return request({
        path: API_ENDPOINTS.adminUsers.page.path,
        method: API_ENDPOINTS.adminUsers.page.method,
        params,
    });
}
export function fetchAdminUserDetail(id) {
    return request({
        path: API_ENDPOINTS.adminUsers.detail.path,
        method: API_ENDPOINTS.adminUsers.detail.method,
        pathParams: { id },
    });
}
export function createAdminUser(payload) {
    return request({
        path: API_ENDPOINTS.adminUsers.create.path,
        method: API_ENDPOINTS.adminUsers.create.method,
        data: payload,
    });
}
export function updateAdminUser(id, payload) {
    return request({
        path: API_ENDPOINTS.adminUsers.update.path,
        method: API_ENDPOINTS.adminUsers.update.method,
        pathParams: { id },
        data: payload,
    });
}
export function updateAdminUserStatus(id, payload) {
    return request({
        path: API_ENDPOINTS.adminUsers.status.path,
        method: API_ENDPOINTS.adminUsers.status.method,
        pathParams: { id },
        data: payload,
    });
}
export function deleteAdminUser(id) {
    return request({
        path: API_ENDPOINTS.adminUsers.remove.path,
        method: API_ENDPOINTS.adminUsers.remove.method,
        pathParams: { id },
    });
}
export function fetchAdminAnnouncementPage(params = {}) {
    return request({
        path: API_ENDPOINTS.announcementsAdmin.page.path,
        method: API_ENDPOINTS.announcementsAdmin.page.method,
        params,
    });
}
export function fetchAdminAnnouncementDetail(id) {
    return request({
        path: API_ENDPOINTS.announcementsAdmin.detail.path,
        method: API_ENDPOINTS.announcementsAdmin.detail.method,
        pathParams: { id },
    });
}
export function createAdminAnnouncement(payload) {
    return request({
        path: API_ENDPOINTS.announcementsAdmin.create.path,
        method: API_ENDPOINTS.announcementsAdmin.create.method,
        data: payload,
    });
}
export function updateAdminAnnouncement(id, payload) {
    return request({
        path: API_ENDPOINTS.announcementsAdmin.update.path,
        method: API_ENDPOINTS.announcementsAdmin.update.method,
        pathParams: { id },
        data: payload,
    });
}
export function publishAdminAnnouncement(id) {
    return request({
        path: API_ENDPOINTS.announcementsAdmin.publish.path,
        method: API_ENDPOINTS.announcementsAdmin.publish.method,
        pathParams: { id },
    });
}
export function deleteAdminAnnouncement(id) {
    return request({
        path: API_ENDPOINTS.announcementsAdmin.remove.path,
        method: API_ENDPOINTS.announcementsAdmin.remove.method,
        pathParams: { id },
    });
}
export function fetchAdminPermissionPage(params = {}) {
    return request({
        path: API_ENDPOINTS.adminPermissions.page.path,
        method: API_ENDPOINTS.adminPermissions.page.method,
        params,
    });
}
export function fetchAdminPermissionTree() {
    return request({
        path: API_ENDPOINTS.adminPermissions.tree.path,
        method: API_ENDPOINTS.adminPermissions.tree.method,
    });
}
export function fetchAdminPermissionDetail(id) {
    return request({
        path: API_ENDPOINTS.adminPermissions.detail.path,
        method: API_ENDPOINTS.adminPermissions.detail.method,
        pathParams: { id },
    });
}
export function createAdminPermission(payload) {
    return request({
        path: API_ENDPOINTS.adminPermissions.create.path,
        method: API_ENDPOINTS.adminPermissions.create.method,
        data: payload,
    });
}
export function updateAdminPermission(id, payload) {
    return request({
        path: API_ENDPOINTS.adminPermissions.update.path,
        method: API_ENDPOINTS.adminPermissions.update.method,
        pathParams: { id },
        data: payload,
    });
}
export function deleteAdminPermission(id) {
    return request({
        path: API_ENDPOINTS.adminPermissions.remove.path,
        method: API_ENDPOINTS.adminPermissions.remove.method,
        pathParams: { id },
    });
}
