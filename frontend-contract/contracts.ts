export type RoleCode = 'ADMIN' | 'USER';

export type PermissionCode =
  | 'system:dashboard:view'
  | 'poll:view'
  | 'poll:manage'
  | 'vote:submit'
  | 'result:export'
  | 'user:manage'
  | 'announcement:view'
  | 'announcement:manage'
  | 'permission:manage';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';
export type LayoutScope = 'public' | 'admin' | 'user';

export type PollTypeCode = 1 | 2 | 3;
export type PollLifecycleStatusCode = 0 | 1 | 2 | 3;
export type AnnouncementStatusCode = 0 | 1 | 2;
export type SwitchStatusCode = 0 | 1;
export type PermissionResourceTypeCode = 1 | 2 | 3;

export type DateTimeString = string;
export type DateString = string;

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T | null;
  timestamp: number;
}

export interface PageResponse<T> {
  total: number;
  records: T[];
}

export interface RouteSpec {
  path: string;
  title: string;
  layout: LayoutScope;
  roles?: RoleCode[];
  permissions?: PermissionCode[];
  hidden?: boolean;
  children?: RouteSpec[];
}

export interface ApiEndpoint {
  method: HttpMethod;
  path: string;
  permission?: PermissionCode;
  public?: boolean;
  description: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  confirmPassword: string;
  realName?: string | null;
}

export interface CurrentUser {
  id: number;
  username: string;
  realName: string | null;
  phone: string | null;
  email: string | null;
  avatarUrl: string | null;
  status: SwitchStatusCode;
  lastLoginAt: DateTimeString | null;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
  roles: string[];
  permissions: string[];
}

export interface LoginResponse {
  token: string;
  tokenType: string;
  expiresAt: DateTimeString;
  user: CurrentUser;
}

export interface DashboardMetric {
  code: number;
  label: string;
  count: number;
  percentage: number;
}

export interface DashboardTrendPoint {
  day: DateString;
  voteCount: number;
}

export interface DashboardTopPoll {
  pollId: number;
  title: string;
  pollType: PollTypeCode;
  pollTypeLabel: string;
  status: PollLifecycleStatusCode;
  statusLabel: string;
  anonymous: boolean;
  startTime: DateTimeString | null;
  endTime: DateTimeString | null;
  voteCount: number;
}

export interface DashboardOverview {
  totalUsers: number;
  totalPolls: number;
  totalVotes: number;
  draftPolls: number;
  upcomingPolls: number;
  activePolls: number;
  endedPolls: number;
  pollStatusStats: DashboardMetric[];
  pollTypeStats: DashboardMetric[];
  voteTrend: DashboardTrendPoint[];
  topPolls: DashboardTopPoll[];
}

export interface UserHome {
  totalPolls: number;
  activePolls: number;
  endedPolls: number;
  totalVotes: number;
  latestPolls: PollListItem[];
  hotPolls: PollListItem[];
  endingSoonPolls: PollListItem[];
}

export interface PollQueryRequest {
  pageNo?: number;
  pageSize?: number;
  keyword?: string;
  status?: PollLifecycleStatusCode;
}

export interface PollOptionRequest {
  optionName: string;
  optionDesc?: string | null;
  sortOrder?: number | null;
  status?: SwitchStatusCode | null;
}

export interface PollSaveRequest {
  title: string;
  description?: string | null;
  pollType: PollTypeCode;
  anonymous: boolean;
  startTime?: DateTimeString | null;
  endTime?: DateTimeString | null;
  sortOrder?: number | null;
  options: PollOptionRequest[];
}

export interface PollOption {
  id: number;
  pollId: number;
  optionName: string;
  optionDesc: string | null;
  sortOrder: number | null;
  status: SwitchStatusCode | null;
}

export interface PollListItem {
  id: number;
  title: string;
  description: string | null;
  pollType: PollTypeCode;
  pollTypeLabel: string;
  status: PollLifecycleStatusCode;
  statusLabel: string;
  anonymous: boolean;
  startTime: DateTimeString | null;
  endTime: DateTimeString | null;
  publishedAt: DateTimeString | null;
  creatorId: number;
  sortOrder: number | null;
  voteCount: number;
}

export interface PollDetail extends PollListItem {
  options: PollOption[];
}

export interface PollResultItem {
  optionId: number;
  optionName: string;
  optionDesc: string | null;
  sortOrder: number | null;
  selectionCount: number;
  scoreCount: number;
  averageScore: number;
  selectionRate: number;
}

export interface PollChartPoint {
  optionId: number;
  name: string;
  value: number;
  rate: number;
  scoreCount: number;
  averageScore: number;
}

export interface PollResult {
  pollId: number;
  title: string;
  pollType: PollTypeCode;
  pollTypeLabel: string;
  status: PollLifecycleStatusCode;
  statusLabel: string;
  anonymous: boolean;
  startTime: DateTimeString | null;
  endTime: DateTimeString | null;
  publishedAt: DateTimeString | null;
  totalVotes: number;
  rankings: PollResultItem[];
  chartPoints: PollChartPoint[];
}

export interface VoteItemRequest {
  optionId: number;
  scoreValue?: number | null;
}

export interface VoteSubmitRequest {
  items: VoteItemRequest[];
}

export interface VoteRecordItem {
  optionId: number;
  optionName: string;
  optionDesc: string | null;
  sortOrder: number | null;
  scoreValue: number | null;
}

export interface VoteRecord {
  voteId: number;
  pollId: number;
  pollTitle: string;
  pollType: PollTypeCode;
  pollTypeLabel: string;
  anonymousSnapshot: boolean;
  submitTime: DateTimeString;
  items: VoteRecordItem[];
}

export interface AnnouncementQueryRequest {
  pageNo?: number;
  pageSize?: number;
  keyword?: string;
  status?: AnnouncementStatusCode;
}

export interface AnnouncementSaveRequest {
  title: string;
  content: string;
  status: AnnouncementStatusCode;
}

export interface AnnouncementListItem {
  id: number;
  title: string;
  contentPreview: string;
  status: AnnouncementStatusCode;
  statusLabel: string;
  publishTime: DateTimeString | null;
  creatorId: number;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export interface AnnouncementDetail {
  id: number;
  title: string;
  content: string;
  status: AnnouncementStatusCode;
  statusLabel: string;
  publishTime: DateTimeString | null;
  creatorId: number;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export interface FavoriteQueryRequest {
  pageNo?: number;
  pageSize?: number;
}

export interface FavoriteListItem {
  favoriteId: number;
  pollId: number;
  favoriteAt: DateTimeString;
  title: string;
  description: string | null;
  pollType: PollTypeCode;
  pollTypeLabel: string;
  status: PollLifecycleStatusCode;
  statusLabel: string;
  anonymous: boolean;
  startTime: DateTimeString | null;
  endTime: DateTimeString | null;
  creatorId: number;
  sortOrder: number | null;
  voteCount: number;
}

export interface ProfileUpdateRequest {
  realName?: string | null;
  phone?: string | null;
  email?: string | null;
  avatarUrl?: string | null;
}

export interface PasswordChangeRequest {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface AdminUserQueryRequest {
  pageNo?: number;
  pageSize?: number;
  keyword?: string;
  status?: SwitchStatusCode;
}

export interface AdminUserCreateRequest {
  username: string;
  password: string;
  realName?: string | null;
  phone?: string | null;
  email?: string | null;
  avatarUrl?: string | null;
  status: SwitchStatusCode;
  roleIds?: number[] | null;
}

export interface AdminUserUpdateRequest {
  realName?: string | null;
  phone?: string | null;
  email?: string | null;
  avatarUrl?: string | null;
  status?: SwitchStatusCode | null;
  password?: string | null;
  roleIds?: number[] | null;
}

export interface AdminUserStatusRequest {
  status: SwitchStatusCode;
}

export interface AdminUserRolesRequest {
  roleIds: number[];
}

export interface AdminUser {
  id: number;
  username: string;
  realName: string | null;
  phone: string | null;
  email: string | null;
  avatarUrl: string | null;
  status: SwitchStatusCode;
  statusLabel: string;
  lastLoginAt: DateTimeString | null;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
  roleIds: number[];
  roles: string[];
}

export interface AdminPermissionQueryRequest {
  pageNo?: number;
  pageSize?: number;
  keyword?: string;
  status?: SwitchStatusCode;
  resourceType?: PermissionResourceTypeCode;
}

export interface AdminPermissionSaveRequest {
  permissionCode: string;
  permissionName: string;
  resourceType: PermissionResourceTypeCode;
  requestMethod?: string | null;
  requestPath?: string | null;
  parentId?: number | null;
  sortOrder?: number | null;
  status: SwitchStatusCode;
}

export interface AdminPermission {
  id: number;
  permissionCode: string;
  permissionName: string;
  resourceType: PermissionResourceTypeCode;
  resourceTypeLabel: string;
  requestMethod: string | null;
  requestPath: string | null;
  parentId: number | null;
  sortOrder: number | null;
  status: SwitchStatusCode;
  statusLabel: string;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
  children: AdminPermission[];
}

export const API_ENDPOINTS = {
  auth: {
    login: { method: 'POST', path: '/api/auth/login', public: true, description: 'Login' },
    register: { method: 'POST', path: '/api/auth/register', public: true, description: 'Register' },
    me: { method: 'GET', path: '/api/auth/me', description: 'Current user' },
  },
  dashboard: {
    overview: {
      method: 'GET',
      path: '/api/admin/dashboard/overview',
      permission: 'system:dashboard:view',
      description: 'Admin dashboard overview',
    },
  },
  pollsAdmin: {
    page: { method: 'GET', path: '/api/admin/polls', permission: 'poll:manage', description: 'Admin poll list' },
    detail: { method: 'GET', path: '/api/admin/polls/{id}', permission: 'poll:manage', description: 'Admin poll detail' },
    create: { method: 'POST', path: '/api/admin/polls', permission: 'poll:manage', description: 'Create poll' },
    update: { method: 'PUT', path: '/api/admin/polls/{id}', permission: 'poll:manage', description: 'Update poll' },
    publish: { method: 'POST', path: '/api/admin/polls/{id}/publish', permission: 'poll:manage', description: 'Publish poll' },
    remove: { method: 'DELETE', path: '/api/admin/polls/{id}', permission: 'poll:manage', description: 'Delete poll' },
    result: { method: 'GET', path: '/api/admin/polls/{id}/result', permission: 'poll:manage', description: 'Admin poll result' },
    analysis: { method: 'GET', path: '/api/admin/polls/{id}/analysis', permission: 'poll:manage', description: 'Admin poll analysis' },
  },
  pollsPublic: {
    page: { method: 'GET', path: '/api/polls', permission: 'poll:view', description: 'Public poll list' },
    detail: { method: 'GET', path: '/api/polls/{id}', permission: 'poll:view', description: 'Public poll detail' },
    result: { method: 'GET', path: '/api/polls/{id}/result', permission: 'poll:view', description: 'Public poll result' },
  },
  vote: {
    submit: { method: 'POST', path: '/api/votes/{pollId}', permission: 'vote:submit', description: 'Submit vote' },
    myVote: { method: 'GET', path: '/api/votes/{pollId}/me', permission: 'vote:submit', description: 'Current user vote' },
  },
  export: {
    result: { method: 'GET', path: '/api/results/export', permission: 'result:export', description: 'Export poll result' },
  },
  announcementsPublic: {
    page: { method: 'GET', path: '/api/announcements', permission: 'announcement:view', description: 'Public announcement list' },
    detail: { method: 'GET', path: '/api/announcements/{id}', permission: 'announcement:view', description: 'Public announcement detail' },
  },
  announcementsAdmin: {
    page: { method: 'GET', path: '/api/admin/announcements', permission: 'announcement:manage', description: 'Admin announcement list' },
    detail: { method: 'GET', path: '/api/admin/announcements/{id}', permission: 'announcement:manage', description: 'Admin announcement detail' },
    create: { method: 'POST', path: '/api/admin/announcements', permission: 'announcement:manage', description: 'Create announcement' },
    update: { method: 'PUT', path: '/api/admin/announcements/{id}', permission: 'announcement:manage', description: 'Update announcement' },
    publish: { method: 'POST', path: '/api/admin/announcements/{id}/publish', permission: 'announcement:manage', description: 'Publish announcement' },
    remove: { method: 'DELETE', path: '/api/admin/announcements/{id}', permission: 'announcement:manage', description: 'Delete announcement' },
  },
  adminUsers: {
    page: { method: 'GET', path: '/api/admin/users', permission: 'user:manage', description: 'Admin user list' },
    detail: { method: 'GET', path: '/api/admin/users/{id}', permission: 'user:manage', description: 'Admin user detail' },
    create: { method: 'POST', path: '/api/admin/users', permission: 'user:manage', description: 'Create user' },
    update: { method: 'PUT', path: '/api/admin/users/{id}', permission: 'user:manage', description: 'Update user' },
    status: { method: 'PUT', path: '/api/admin/users/{id}/status', permission: 'user:manage', description: 'Update user status' },
    roles: { method: 'PUT', path: '/api/admin/users/{id}/roles', permission: 'user:manage', description: 'Update user roles' },
    remove: { method: 'DELETE', path: '/api/admin/users/{id}', permission: 'user:manage', description: 'Delete user' },
  },
  adminPermissions: {
    page: { method: 'GET', path: '/api/admin/permissions', permission: 'permission:manage', description: 'Permission list' },
    tree: { method: 'GET', path: '/api/admin/permissions/tree', permission: 'permission:manage', description: 'Permission tree' },
    detail: { method: 'GET', path: '/api/admin/permissions/{id}', permission: 'permission:manage', description: 'Permission detail' },
    create: { method: 'POST', path: '/api/admin/permissions', permission: 'permission:manage', description: 'Create permission' },
    update: { method: 'PUT', path: '/api/admin/permissions/{id}', permission: 'permission:manage', description: 'Update permission' },
    remove: { method: 'DELETE', path: '/api/admin/permissions/{id}', permission: 'permission:manage', description: 'Delete permission' },
  },
  userProfile: {
    current: { method: 'GET', path: '/api/user/profile', description: 'Current profile' },
    update: { method: 'PUT', path: '/api/user/profile', description: 'Update profile' },
    changePassword: { method: 'PUT', path: '/api/user/profile/password', description: 'Change password' },
  },
  favorites: {
    page: { method: 'GET', path: '/api/user/favorites', description: 'Favorite list' },
    add: { method: 'POST', path: '/api/user/favorites/{pollId}', description: 'Add favorite' },
    remove: { method: 'DELETE', path: '/api/user/favorites/{pollId}', description: 'Remove favorite' },
  },
} as const;

export const ROUTE_CATALOG: RouteSpec[] = [
  { path: '/login', title: '登录', layout: 'public', hidden: true },
  { path: '/403', title: '无权访问', layout: 'public', hidden: true },
  { path: '/404', title: '页面不存在', layout: 'public', hidden: true },
  {
    path: '/admin',
    title: '管理员端',
    layout: 'admin',
    roles: ['ADMIN'],
    children: [
      { path: '/admin/dashboard', title: '仪表盘', layout: 'admin', permissions: ['system:dashboard:view'] },
      { path: '/admin/evaluation/list', title: '测评列表', layout: 'admin', permissions: ['poll:manage'] },
      { path: '/admin/evaluation/create', title: '新建测评', layout: 'admin', permissions: ['poll:manage'] },
      { path: '/admin/evaluation/edit/:id', title: '编辑测评', layout: 'admin', permissions: ['poll:manage'] },
      { path: '/admin/evaluation/detail/:id', title: '测评详情', layout: 'admin', permissions: ['poll:manage'] },
      { path: '/admin/evaluation/result/:id', title: '测评结果', layout: 'admin', permissions: ['poll:manage'] },
      { path: '/admin/user/list', title: '用户列表', layout: 'admin', permissions: ['user:manage'] },
      { path: '/admin/user/create', title: '新建用户', layout: 'admin', permissions: ['user:manage'] },
      { path: '/admin/user/edit/:id', title: '编辑用户', layout: 'admin', permissions: ['user:manage'] },
      { path: '/admin/notice/list', title: '公告列表', layout: 'admin', permissions: ['announcement:manage'] },
      { path: '/admin/notice/create', title: '发布公告', layout: 'admin', permissions: ['announcement:manage'] },
      { path: '/admin/notice/edit/:id', title: '编辑公告', layout: 'admin', permissions: ['announcement:manage'] },
      { path: '/admin/export', title: '导出数据', layout: 'admin', permissions: ['result:export'] },
      { path: '/admin/profile', title: '个人中心', layout: 'admin' },
    ],
  },
  {
    path: '/user',
    title: '用户端',
    layout: 'user',
    roles: ['ADMIN', 'USER'],
    children: [
      { path: '/user/home', title: '首页', layout: 'user', permissions: ['poll:view'] },
      { path: '/user/evaluation/:id', title: '投票', layout: 'user', permissions: ['poll:view'] },
      { path: '/user/my-votes', title: '我的投票', layout: 'user', roles: ['ADMIN', 'USER'] },
      { path: '/user/favorites', title: '我的收藏', layout: 'user', roles: ['ADMIN', 'USER'] },
      { path: '/user/result/:id', title: '测评结果', layout: 'user', permissions: ['poll:view'] },
      { path: '/user/notice', title: '公告中心', layout: 'user', permissions: ['announcement:view'] },
      { path: '/user/profile', title: '个人中心', layout: 'user', roles: ['ADMIN', 'USER'] },
    ],
  },
];
