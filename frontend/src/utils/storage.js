const AUTH_SESSION_KEY = 'democracy:auth-session';
function safeParse(raw) {
    if (!raw) {
        return null;
    }
    try {
        return JSON.parse(raw);
    }
    catch {
        return null;
    }
}
function canUseStorage() {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}
export function readAuthSession() {
    if (!canUseStorage()) {
        return null;
    }
    return safeParse(window.localStorage.getItem(AUTH_SESSION_KEY));
}
export function writeAuthSession(session) {
    if (!canUseStorage()) {
        return;
    }
    window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
}
export function clearAuthSession() {
    if (!canUseStorage()) {
        return;
    }
    window.localStorage.removeItem(AUTH_SESSION_KEY);
}
