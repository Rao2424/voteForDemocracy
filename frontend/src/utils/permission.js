import { ROUTE_CATALOG } from '@contracts';
function matchesRoleSet(userRoles, required) {
    if (!required || required.length === 0) {
        return true;
    }
    return required.some((role) => userRoles.includes(role));
}
function matchesPermissionSet(userPermissions, required) {
    if (!required || required.length === 0) {
        return true;
    }
    return required.some((permission) => userPermissions.includes(permission));
}
function hasPathParams(path) {
    return /\/:/.test(path);
}
function getShell(scope) {
    const shellPath = scope === 'admin' ? '/admin' : '/user';
    return ROUTE_CATALOG.find((item) => item.path === shellPath);
}
function firstRoutePath(items) {
    return items[0]?.path ?? null;
}
function findPreferredScopeRoute(items, scope) {
    const preferredPath = scope === 'admin' ? '/admin/dashboard' : '/user/home';
    return items.find((item) => item.path === preferredPath)?.path ?? null;
}
function filterAccessibleRoutes(items, session) {
    return items.filter((item) => canAccessRouteSpec(session, item));
}
function resolveScopeLeafRoute(session, scope) {
    const shell = getShell(scope);
    if (!shell || !canAccessRouteSpec(session, shell)) {
        return null;
    }
    const children = shell?.children ?? [];
    const accessible = filterAccessibleRoutes(children, session);
    const menuRoutes = accessible.filter(isMenuRoute);
    return findPreferredScopeRoute(menuRoutes, scope) ?? firstRoutePath(menuRoutes) ?? firstRoutePath(accessible);
}
export function isMenuRoute(spec) {
    return !spec.hidden && !hasPathParams(spec.path);
}
export function getAccessibleShellRoutes(session, scope) {
    const shell = getShell(scope);
    if (!shell || !canAccessRouteSpec(session, shell)) {
        return [];
    }
    return filterAccessibleRoutes(shell?.children ?? [], session);
}
export function getAccessibleMenuRoutes(session, scope) {
    return getAccessibleShellRoutes(session, scope).filter(isMenuRoute);
}
export function resolveScopeLandingRoute(session, scope) {
    return resolveScopeLeafRoute(session, scope) ?? resolveLandingRoute(session);
}
export function resolveLandingRoute(session) {
    if (!session?.token) {
        return '/login';
    }
    const preferredScopes = session.user.roles.includes('ADMIN') ? ['admin', 'user'] : ['user', 'admin'];
    for (const scope of preferredScopes) {
        const route = resolveScopeLeafRoute(session, scope);
        if (route) {
            return route;
        }
    }
    return '/403';
}
export function canAccessRouteMeta(session, meta) {
    if (meta.public) {
        return true;
    }
    if (!session?.token) {
        return false;
    }
    return matchesRoleSet(session.user.roles, meta.roles) && matchesPermissionSet(session.user.permissions, meta.permissions);
}
export function canAccessRouteSpec(session, spec) {
    if (!session?.token) {
        return false;
    }
    return matchesRoleSet(session.user.roles, spec.roles) && matchesPermissionSet(session.user.permissions, spec.permissions);
}
