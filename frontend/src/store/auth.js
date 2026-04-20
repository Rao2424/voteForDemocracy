import { defineStore } from 'pinia';
import { fetchCurrentUser, login as loginApi } from '@/api/auth';
import { canAccessRouteMeta, canAccessRouteSpec, resolveLandingRoute, resolveScopeLandingRoute } from '@/utils/permission';
import { clearAuthSession, readAuthSession, writeAuthSession } from '@/utils/storage';
let initializePromise = null;
export const useAuthStore = defineStore('auth', {
    state: () => ({
        session: null,
        hydrated: false,
        initialized: false,
    }),
    getters: {
        isAuthenticated: (state) => Boolean(state.session?.token),
        currentUser: (state) => state.session?.user ?? null,
        roles: (state) => state.session?.user.roles ?? [],
        permissions: (state) => state.session?.user.permissions ?? [],
        landingRoute: (state) => resolveLandingRoute(state.session),
    },
    actions: {
        hydrate() {
            if (this.hydrated) {
                return;
            }
            this.session = readAuthSession();
            this.hydrated = true;
            this.initialized = false;
        },
        setSession(session, initialized = true) {
            this.session = session;
            writeAuthSession(session);
            this.hydrated = true;
            this.initialized = initialized;
        },
        clearSession() {
            this.session = null;
            clearAuthSession();
            this.hydrated = true;
            this.initialized = false;
            initializePromise = null;
        },
        getScopeLandingRoute(scope) {
            return resolveScopeLandingRoute(this.session, scope);
        },
        async initialize() {
            this.hydrate();
            if (!this.session?.token) {
                this.initialized = true;
                return;
            }
            if (this.initialized) {
                return;
            }
            if (!initializePromise) {
                initializePromise = this.refreshCurrentUser()
                    .catch((error) => {
                    this.clearSession();
                    throw error;
                })
                    .finally(() => {
                    initializePromise = null;
                });
            }
            await initializePromise;
            this.initialized = true;
        },
        async login(payload) {
            const loginResponse = await loginApi(payload);
            this.setSession({
                token: loginResponse.token,
                tokenType: loginResponse.tokenType,
                expiresAt: loginResponse.expiresAt,
                user: loginResponse.user,
            }, false);
            try {
                await this.refreshCurrentUser();
                this.initialized = true;
            }
            catch (error) {
                this.clearSession();
                throw error;
            }
            return {
                ...loginResponse,
                user: this.session?.user ?? loginResponse.user,
            };
        },
        async refreshCurrentUser() {
            if (!this.session?.token) {
                return;
            }
            const user = await fetchCurrentUser();
            this.session = {
                ...this.session,
                user,
            };
            writeAuthSession(this.session);
            this.initialized = true;
        },
        canAccessMeta(meta) {
            return canAccessRouteMeta(this.session, meta);
        },
        canAccessSpec(spec) {
            return canAccessRouteSpec(this.session, spec);
        },
    },
});
