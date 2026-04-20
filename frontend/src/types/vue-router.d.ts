import type { LayoutScope, PermissionCode, RoleCode } from '@contracts';

declare module 'vue-router' {
  interface RouteMeta {
    title?: string;
    layout?: LayoutScope;
    roles?: RoleCode[];
    permissions?: PermissionCode[];
    public?: boolean;
    description?: string;
    hidden?: boolean;
  }
}

export {};
