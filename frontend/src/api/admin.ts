import type {
  AdminPermission,
  AdminPermissionQueryRequest,
  AdminPermissionSaveRequest,
  AdminUser,
  AdminUserCreateRequest,
  AdminUserQueryRequest,
  AdminUserStatusRequest,
  AdminUserUpdateRequest,
  AnnouncementDetail,
  AnnouncementListItem,
  AnnouncementQueryRequest,
  AnnouncementSaveRequest,
  DashboardOverview,
  PageResponse,
  PollDetail,
  PollListItem,
  PollQueryRequest,
  PollResult,
  PollSaveRequest,
} from '@contracts';
import { API_ENDPOINTS } from '@/api/endpoints';
import { request } from '@/api/request';

export function fetchAdminDashboardOverview(trendDays = 7, topN = 5): Promise<DashboardOverview> {
  return request<DashboardOverview>({
    path: API_ENDPOINTS.dashboard.overview.path,
    method: API_ENDPOINTS.dashboard.overview.method,
    params: { trendDays, topN },
  });
}

export function fetchAdminPollPage(params: PollQueryRequest = {}): Promise<PageResponse<PollListItem>> {
  return request<PageResponse<PollListItem>>({
    path: API_ENDPOINTS.pollsAdmin.page.path,
    method: API_ENDPOINTS.pollsAdmin.page.method,
    params,
  });
}

export function fetchAdminPollDetail(id: number): Promise<PollDetail> {
  return request<PollDetail>({
    path: API_ENDPOINTS.pollsAdmin.detail.path,
    method: API_ENDPOINTS.pollsAdmin.detail.method,
    pathParams: { id },
  });
}

export function createAdminPoll(payload: PollSaveRequest): Promise<PollDetail> {
  return request<PollDetail>({
    path: API_ENDPOINTS.pollsAdmin.create.path,
    method: API_ENDPOINTS.pollsAdmin.create.method,
    data: payload,
  });
}

export function updateAdminPoll(id: number, payload: PollSaveRequest): Promise<PollDetail> {
  return request<PollDetail>({
    path: API_ENDPOINTS.pollsAdmin.update.path,
    method: API_ENDPOINTS.pollsAdmin.update.method,
    pathParams: { id },
    data: payload,
  });
}

export function publishAdminPoll(id: number, payload: PollSaveRequest): Promise<PollDetail> {
  return request<PollDetail>({
    path: API_ENDPOINTS.pollsAdmin.publish.path,
    method: API_ENDPOINTS.pollsAdmin.publish.method,
    pathParams: { id },
    data: payload,
  });
}

export function deleteAdminPoll(id: number): Promise<void> {
  return request<void>({
    path: API_ENDPOINTS.pollsAdmin.remove.path,
    method: API_ENDPOINTS.pollsAdmin.remove.method,
    pathParams: { id },
  });
}

export function fetchAdminPollResult(id: number, topN = 10): Promise<PollResult> {
  return request<PollResult>({
    path: API_ENDPOINTS.pollsAdmin.result.path,
    method: API_ENDPOINTS.pollsAdmin.result.method,
    pathParams: { id },
    params: { topN },
  });
}

export function exportAdminPollResult(pollId: number, topN = 10): Promise<Blob> {
  return request<Blob>({
    path: API_ENDPOINTS.export.result.path,
    method: API_ENDPOINTS.export.result.method,
    params: { pollId, topN },
    responseType: 'blob',
  });
}

export function fetchAdminUserPage(params: AdminUserQueryRequest = {}): Promise<PageResponse<AdminUser>> {
  return request<PageResponse<AdminUser>>({
    path: API_ENDPOINTS.adminUsers.page.path,
    method: API_ENDPOINTS.adminUsers.page.method,
    params,
  });
}

export function fetchAdminUserDetail(id: number): Promise<AdminUser> {
  return request<AdminUser>({
    path: API_ENDPOINTS.adminUsers.detail.path,
    method: API_ENDPOINTS.adminUsers.detail.method,
    pathParams: { id },
  });
}

export function createAdminUser(payload: AdminUserCreateRequest): Promise<AdminUser> {
  return request<AdminUser>({
    path: API_ENDPOINTS.adminUsers.create.path,
    method: API_ENDPOINTS.adminUsers.create.method,
    data: payload,
  });
}

export function updateAdminUser(id: number, payload: AdminUserUpdateRequest): Promise<AdminUser> {
  return request<AdminUser>({
    path: API_ENDPOINTS.adminUsers.update.path,
    method: API_ENDPOINTS.adminUsers.update.method,
    pathParams: { id },
    data: payload,
  });
}

export function updateAdminUserStatus(id: number, payload: AdminUserStatusRequest): Promise<AdminUser> {
  return request<AdminUser>({
    path: API_ENDPOINTS.adminUsers.status.path,
    method: API_ENDPOINTS.adminUsers.status.method,
    pathParams: { id },
    data: payload,
  });
}

export function deleteAdminUser(id: number): Promise<void> {
  return request<void>({
    path: API_ENDPOINTS.adminUsers.remove.path,
    method: API_ENDPOINTS.adminUsers.remove.method,
    pathParams: { id },
  });
}

export function fetchAdminAnnouncementPage(
  params: AnnouncementQueryRequest = {},
): Promise<PageResponse<AnnouncementListItem>> {
  return request<PageResponse<AnnouncementListItem>>({
    path: API_ENDPOINTS.announcementsAdmin.page.path,
    method: API_ENDPOINTS.announcementsAdmin.page.method,
    params,
  });
}

export function fetchAdminAnnouncementDetail(id: number): Promise<AnnouncementDetail> {
  return request<AnnouncementDetail>({
    path: API_ENDPOINTS.announcementsAdmin.detail.path,
    method: API_ENDPOINTS.announcementsAdmin.detail.method,
    pathParams: { id },
  });
}

export function createAdminAnnouncement(payload: AnnouncementSaveRequest): Promise<AnnouncementDetail> {
  return request<AnnouncementDetail>({
    path: API_ENDPOINTS.announcementsAdmin.create.path,
    method: API_ENDPOINTS.announcementsAdmin.create.method,
    data: payload,
  });
}

export function updateAdminAnnouncement(id: number, payload: AnnouncementSaveRequest): Promise<AnnouncementDetail> {
  return request<AnnouncementDetail>({
    path: API_ENDPOINTS.announcementsAdmin.update.path,
    method: API_ENDPOINTS.announcementsAdmin.update.method,
    pathParams: { id },
    data: payload,
  });
}

export function publishAdminAnnouncement(id: number): Promise<AnnouncementDetail> {
  return request<AnnouncementDetail>({
    path: API_ENDPOINTS.announcementsAdmin.publish.path,
    method: API_ENDPOINTS.announcementsAdmin.publish.method,
    pathParams: { id },
  });
}

export function deleteAdminAnnouncement(id: number): Promise<void> {
  return request<void>({
    path: API_ENDPOINTS.announcementsAdmin.remove.path,
    method: API_ENDPOINTS.announcementsAdmin.remove.method,
    pathParams: { id },
  });
}

export function fetchAdminPermissionPage(
  params: AdminPermissionQueryRequest = {},
): Promise<PageResponse<AdminPermission>> {
  return request<PageResponse<AdminPermission>>({
    path: API_ENDPOINTS.adminPermissions.page.path,
    method: API_ENDPOINTS.adminPermissions.page.method,
    params,
  });
}

export function fetchAdminPermissionTree(): Promise<AdminPermission[]> {
  return request<AdminPermission[]>({
    path: API_ENDPOINTS.adminPermissions.tree.path,
    method: API_ENDPOINTS.adminPermissions.tree.method,
  });
}

export function fetchAdminPermissionDetail(id: number): Promise<AdminPermission> {
  return request<AdminPermission>({
    path: API_ENDPOINTS.adminPermissions.detail.path,
    method: API_ENDPOINTS.adminPermissions.detail.method,
    pathParams: { id },
  });
}

export function createAdminPermission(payload: AdminPermissionSaveRequest): Promise<AdminPermission> {
  return request<AdminPermission>({
    path: API_ENDPOINTS.adminPermissions.create.path,
    method: API_ENDPOINTS.adminPermissions.create.method,
    data: payload,
  });
}

export function updateAdminPermission(id: number, payload: AdminPermissionSaveRequest): Promise<AdminPermission> {
  return request<AdminPermission>({
    path: API_ENDPOINTS.adminPermissions.update.path,
    method: API_ENDPOINTS.adminPermissions.update.method,
    pathParams: { id },
    data: payload,
  });
}

export function deleteAdminPermission(id: number): Promise<void> {
  return request<void>({
    path: API_ENDPOINTS.adminPermissions.remove.path,
    method: API_ENDPOINTS.adminPermissions.remove.method,
    pathParams: { id },
  });
}
