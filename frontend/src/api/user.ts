import type {
  AnnouncementDetail,
  AnnouncementListItem,
  AnnouncementQueryRequest,
  FavoriteListItem,
  FavoriteQueryRequest,
  PasswordChangeRequest,
  PageResponse,
  PollDetail,
  PollResult,
  ProfileUpdateRequest,
  UserHome,
  VoteRecord,
  VoteSubmitRequest,
} from '@contracts';
import { API_ENDPOINTS } from '@/api/endpoints';
import { request } from '@/api/request';
import type { AuthSession } from '@/types/session';

export function fetchUserHome(): Promise<UserHome> {
  return request<UserHome>({
    path: '/api/user/home',
    method: 'GET',
  });
}

export function fetchPollDetail(pollId: number | string): Promise<PollDetail> {
  return request<PollDetail>({
    path: API_ENDPOINTS.pollsPublic.detail.path,
    method: API_ENDPOINTS.pollsPublic.detail.method,
    pathParams: { id: pollId },
  });
}

export function fetchPollResult(pollId: number | string, topN = 10): Promise<PollResult> {
  return request<PollResult>({
    path: API_ENDPOINTS.pollsPublic.result.path,
    method: API_ENDPOINTS.pollsPublic.result.method,
    pathParams: { id: pollId },
    params: { topN },
  });
}

export function submitVote(pollId: number | string, payload: VoteSubmitRequest): Promise<VoteRecord> {
  return request<VoteRecord>({
    path: API_ENDPOINTS.vote.submit.path,
    method: API_ENDPOINTS.vote.submit.method,
    pathParams: { pollId },
    data: payload,
  });
}

export function fetchMyVote(pollId: number | string): Promise<VoteRecord> {
  return request<VoteRecord>({
    path: API_ENDPOINTS.vote.myVote.path,
    method: API_ENDPOINTS.vote.myVote.method,
    pathParams: { pollId },
  });
}

export function fetchMyVotes(pageNo = 1, pageSize = 10): Promise<PageResponse<VoteRecord>> {
  return request<PageResponse<VoteRecord>>({
    path: '/api/user/my-votes',
    method: 'GET',
    params: { pageNo, pageSize },
  });
}

export function fetchFavorites(params?: FavoriteQueryRequest): Promise<PageResponse<FavoriteListItem>> {
  return request<PageResponse<FavoriteListItem>>({
    path: API_ENDPOINTS.favorites.page.path,
    method: API_ENDPOINTS.favorites.page.method,
    params,
  });
}

export function addFavorite(pollId: number | string): Promise<void> {
  return request<void>({
    path: API_ENDPOINTS.favorites.add.path,
    method: API_ENDPOINTS.favorites.add.method,
    pathParams: { pollId },
  });
}

export function removeFavorite(pollId: number | string): Promise<void> {
  return request<void>({
    path: API_ENDPOINTS.favorites.remove.path,
    method: API_ENDPOINTS.favorites.remove.method,
    pathParams: { pollId },
  });
}

export function fetchAnnouncements(params?: AnnouncementQueryRequest): Promise<PageResponse<AnnouncementListItem>> {
  return request<PageResponse<AnnouncementListItem>>({
    path: API_ENDPOINTS.announcementsPublic.page.path,
    method: API_ENDPOINTS.announcementsPublic.page.method,
    params,
  });
}

export function fetchAnnouncementDetail(announcementId: number | string): Promise<AnnouncementDetail> {
  return request<AnnouncementDetail>({
    path: API_ENDPOINTS.announcementsPublic.detail.path,
    method: API_ENDPOINTS.announcementsPublic.detail.method,
    pathParams: { id: announcementId },
  });
}

export function fetchUserProfile(): Promise<AuthSession['user']> {
  return request<AuthSession['user']>({
    path: API_ENDPOINTS.userProfile.current.path,
    method: API_ENDPOINTS.userProfile.current.method,
  });
}

export function updateUserProfile(payload: ProfileUpdateRequest): Promise<AuthSession['user']> {
  return request<AuthSession['user']>({
    path: API_ENDPOINTS.userProfile.update.path,
    method: API_ENDPOINTS.userProfile.update.method,
    data: payload,
  });
}

export function changePassword(payload: PasswordChangeRequest): Promise<void> {
  return request<void>({
    path: API_ENDPOINTS.userProfile.changePassword.path,
    method: API_ENDPOINTS.userProfile.changePassword.method,
    data: payload,
  });
}
