import { defineStore } from 'pinia';
import type { LoginRequest, LoginResponse, RouteSpec } from '@contracts';
import { fetchCurrentUser, login as loginApi } from '@/api/auth';
import { canAccessRouteMeta, canAccessRouteSpec, resolveLandingRoute, resolveScopeLandingRoute, type AppScope } from '@/utils/permission';
import { clearAuthSession, readAuthSession, writeAuthSession } from '@/utils/storage';
import type { AuthSession } from '@/types/session';

let initializePromise: Promise<void> | null = null;

export const useAuthStore = defineStore('auth', {
  state: () => ({
    session: null as AuthSession | null,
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
    hydrate(): void {
      if (this.hydrated) {
        return;
      }

      this.session = readAuthSession();
      this.hydrated = true;
      this.initialized = false;
    },
    setSession(session: AuthSession, initialized = true): void {
      this.session = session;
      writeAuthSession(session);
      this.hydrated = true;
      this.initialized = initialized;
    },
    clearSession(): void {
      this.session = null;
      clearAuthSession();
      this.hydrated = true;
      this.initialized = false;
      initializePromise = null;
    },
    getScopeLandingRoute(scope: AppScope): string {
      return resolveScopeLandingRoute(this.session, scope);
    },
    async initialize(): Promise<void> {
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
    async login(payload: LoginRequest): Promise<LoginResponse> {
      const loginResponse = await loginApi(payload);

      this.setSession(
        {
          token: loginResponse.token,
          tokenType: loginResponse.tokenType,
          expiresAt: loginResponse.expiresAt,
          user: loginResponse.user,
        },
        false,
      );

      try {
        await this.refreshCurrentUser();
        this.initialized = true;
      } catch (error) {
        this.clearSession();
        throw error;
      }

      return {
        ...loginResponse,
        user: this.session?.user ?? loginResponse.user,
      };
    },
    async refreshCurrentUser(): Promise<void> {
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
    canAccessMeta(meta: { public?: boolean; roles?: RouteSpec['roles']; permissions?: RouteSpec['permissions'] }): boolean {
      return canAccessRouteMeta(this.session, meta);
    },
    canAccessSpec(spec: RouteSpec): boolean {
      return canAccessRouteSpec(this.session, spec);
    },
  },
});
