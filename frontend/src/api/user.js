import { API_ENDPOINTS } from '@/api/endpoints';
import { request } from '@/api/request';
export function fetchUserHome() {
    return request({
        path: '/api/user/home',
        method: 'GET',
    });
}
export function fetchPollDetail(pollId) {
    return request({
        path: API_ENDPOINTS.pollsPublic.detail.path,
        method: API_ENDPOINTS.pollsPublic.detail.method,
        pathParams: { id: pollId },
    });
}
export function fetchPollResult(pollId, topN = 10) {
    return request({
        path: API_ENDPOINTS.pollsPublic.result.path,
        method: API_ENDPOINTS.pollsPublic.result.method,
        pathParams: { id: pollId },
        params: { topN },
    });
}
export function submitVote(pollId, payload) {
    return request({
        path: API_ENDPOINTS.vote.submit.path,
        method: API_ENDPOINTS.vote.submit.method,
        pathParams: { pollId },
        data: payload,
    });
}
export function fetchMyVote(pollId) {
    return request({
        path: API_ENDPOINTS.vote.myVote.path,
        method: API_ENDPOINTS.vote.myVote.method,
        pathParams: { pollId },
    });
}
export function fetchMyVotes(pageNo = 1, pageSize = 10) {
    return request({
        path: '/api/user/my-votes',
        method: 'GET',
        params: { pageNo, pageSize },
    });
}
export function fetchFavorites(params) {
    return request({
        path: API_ENDPOINTS.favorites.page.path,
        method: API_ENDPOINTS.favorites.page.method,
        params,
    });
}
export function addFavorite(pollId) {
    return request({
        path: API_ENDPOINTS.favorites.add.path,
        method: API_ENDPOINTS.favorites.add.method,
        pathParams: { pollId },
    });
}
export function removeFavorite(pollId) {
    return request({
        path: API_ENDPOINTS.favorites.remove.path,
        method: API_ENDPOINTS.favorites.remove.method,
        pathParams: { pollId },
    });
}
export function fetchAnnouncements(params) {
    return request({
        path: API_ENDPOINTS.announcementsPublic.page.path,
        method: API_ENDPOINTS.announcementsPublic.page.method,
        params,
    });
}
export function fetchAnnouncementDetail(announcementId) {
    return request({
        path: API_ENDPOINTS.announcementsPublic.detail.path,
        method: API_ENDPOINTS.announcementsPublic.detail.method,
        pathParams: { id: announcementId },
    });
}
export function fetchUserProfile() {
    return request({
        path: API_ENDPOINTS.userProfile.current.path,
        method: API_ENDPOINTS.userProfile.current.method,
    });
}
export function updateUserProfile(payload) {
    return request({
        path: API_ENDPOINTS.userProfile.update.path,
        method: API_ENDPOINTS.userProfile.update.method,
        data: payload,
    });
}
export function changePassword(payload) {
    return request({
        path: API_ENDPOINTS.userProfile.changePassword.path,
        method: API_ENDPOINTS.userProfile.changePassword.method,
        data: payload,
    });
}
