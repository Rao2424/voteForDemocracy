import type { RouteMeta } from 'vue-router';
import type { PermissionCode, RoleCode, RouteSpec } from '@contracts';
import { ROUTE_CATALOG } from '@contracts';
import type { AuthSession } from '@/types/session';

export type AppScope = 'admin' | 'user';

function matchesRoleSet(userRoles: string[], required?: readonly RoleCode[]): boolean {
  if (!required || required.length === 0) {
    return true;
  }

  return required.some((role) => userRoles.includes(role));
}

function matchesPermissionSet(userPermissions: string[], required?: readonly PermissionCode[]): boolean {
  if (!required || required.length === 0) {
    return true;
  }

  return required.some((permission) => userPermissions.includes(permission));
}

function hasPathParams(path: string): boolean {
  return /\/:/.test(path);
}

function getShell(scope: AppScope): RouteSpec | undefined {
  const shellPath = scope === 'admin' ? '/admin' : '/user';
  return ROUTE_CATALOG.find((item) => item.path === shellPath);
}

function firstRoutePath(items: RouteSpec[]): string | null {
  return items[0]?.path ?? null;
}

function findPreferredScopeRoute(items: RouteSpec[], scope: AppScope): string | null {
  const preferredPath = scope === 'admin' ? '/admin/dashboard' : '/user/home';
  return items.find((item) => item.path === preferredPath)?.path ?? null;
}

function filterAccessibleRoutes(items: RouteSpec[], session: AuthSession | null): RouteSpec[] {
  return items.filter((item) => canAccessRouteSpec(session, item));
}

function resolveScopeLeafRoute(session: AuthSession | null, scope: AppScope): string | null {
  const shell = getShell(scope);
  if (!shell || !canAccessRouteSpec(session, shell)) {
    return null;
  }

  const children = shell?.children ?? [];
  const accessible = filterAccessibleRoutes(children, session);
  const menuRoutes = accessible.filter(isMenuRoute);
  return findPreferredScopeRoute(menuRoutes, scope) ?? firstRoutePath(menuRoutes) ?? firstRoutePath(accessible);
}

export function isMenuRoute(spec: RouteSpec): boolean {
  return !spec.hidden && !hasPathParams(spec.path);
}

export function getAccessibleShellRoutes(session: AuthSession | null, scope: AppScope): RouteSpec[] {
  const shell = getShell(scope);
  if (!shell || !canAccessRouteSpec(session, shell)) {
    return [];
  }

  return filterAccessibleRoutes(shell?.children ?? [], session);
}

export function getAccessibleMenuRoutes(session: AuthSession | null, scope: AppScope): RouteSpec[] {
  return getAccessibleShellRoutes(session, scope).filter(isMenuRoute);
}

export function resolveScopeLandingRoute(session: AuthSession | null, scope: AppScope): string {
  return resolveScopeLeafRoute(session, scope) ?? resolveLandingRoute(session);
}

export function resolveLandingRoute(session: AuthSession | null): string {
  if (!session?.token) {
    return '/login';
  }

  const preferredScopes: AppScope[] = session.user.roles.includes('ADMIN') ? ['admin', 'user'] : ['user', 'admin'];

  for (const scope of preferredScopes) {
    const route = resolveScopeLeafRoute(session, scope);
    if (route) {
      return route;
    }
  }

  return '/403';
}

export function canAccessRouteMeta(session: AuthSession | null, meta: Pick<RouteMeta, 'public' | 'roles' | 'permissions'>): boolean {
  if (meta.public) {
    return true;
  }

  if (!session?.token) {
    return false;
  }

  return matchesRoleSet(session.user.roles, meta.roles) && matchesPermissionSet(session.user.permissions, meta.permissions);
}

export function canAccessRouteSpec(session: AuthSession | null, spec: RouteSpec): boolean {
  if (!session?.token) {
    return false;
  }

  return matchesRoleSet(session.user.roles, spec.roles) && matchesPermissionSet(session.user.permissions, spec.permissions);
}
