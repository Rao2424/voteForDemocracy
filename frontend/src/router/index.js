import { createRouter, createWebHistory } from 'vue-router';
import { ROUTE_CATALOG } from '@contracts';
import { APP_NAME } from '@/constants/app';
import { useAuthStore } from '@/store/auth';
import AdminLayout from '@/layouts/AdminLayout.vue';
import UserLayout from '@/layouts/UserLayout.vue';
import AdminDashboardView from '@/views/admin/AdminDashboardView.vue';
import AdminEvaluationDetailView from '@/views/admin/AdminEvaluationDetailView.vue';
import AdminEvaluationEditorView from '@/views/admin/AdminEvaluationEditorView.vue';
import AdminEvaluationListView from '@/views/admin/AdminEvaluationListView.vue';
import AdminProfileView from '@/views/admin/AdminProfileView.vue';
import AdminEvaluationResultView from '@/views/admin/AdminEvaluationResultView.vue';
import AdminExportView from '@/views/admin/AdminExportView.vue';
import AdminNoticeEditorView from '@/views/admin/AdminNoticeEditorView.vue';
import AdminNoticeListView from '@/views/admin/AdminNoticeListView.vue';
import AdminUserEditorView from '@/views/admin/AdminUserEditorView.vue';
import AdminUserListView from '@/views/admin/AdminUserListView.vue';
import LoginView from '@/views/public/LoginView.vue';
import RegisterView from '@/views/public/RegisterView.vue';
import ForbiddenView from '@/views/public/ForbiddenView.vue';
import NotFoundView from '@/views/public/NotFoundView.vue';
import RouteLandingView from '@/views/public/RouteLandingView.vue';
import ProtectedPageView from '@/views/route/ProtectedPageView.vue';
import UserHomeView from '@/views/user/UserHomeView.vue';
import UserEvaluationView from '@/views/user/UserEvaluationView.vue';
import UserMyVotesView from '@/views/user/UserMyVotesView.vue';
import UserFavoritesView from '@/views/user/UserFavoritesView.vue';
import UserResultView from '@/views/user/UserResultView.vue';
import UserNoticeView from '@/views/user/UserNoticeView.vue';
import UserProfileView from '@/views/user/UserProfileView.vue';
function toRouteName(path) {
    return (path
        .replace(/^\//, '')
        .replace(/\/+/g, '-')
        .replace(/[:{}]/g, '')
        .replace(/[^a-zA-Z0-9-]/g, '-')
        .replace(/^-+|-+$/g, '') || 'root');
}
function resolveAdminComponent(path) {
    switch (path) {
        case '/admin/dashboard':
            return AdminDashboardView;
        case '/admin/profile':
            return AdminProfileView;
        case '/admin/evaluation/list':
            return AdminEvaluationListView;
        case '/admin/evaluation/create':
        case '/admin/evaluation/edit/:id':
            return AdminEvaluationEditorView;
        case '/admin/evaluation/detail/:id':
            return AdminEvaluationDetailView;
        case '/admin/evaluation/result/:id':
            return AdminEvaluationResultView;
        case '/admin/user/list':
            return AdminUserListView;
        case '/admin/user/create':
        case '/admin/user/edit/:id':
            return AdminUserEditorView;
        case '/admin/notice/list':
            return AdminNoticeListView;
        case '/admin/notice/create':
        case '/admin/notice/edit/:id':
            return AdminNoticeEditorView;
        case '/admin/export':
            return AdminExportView;
        default:
            return ProtectedPageView;
    }
}
function resolveUserComponent(path) {
    switch (path) {
        case '/user/home':
            return UserHomeView;
        case '/user/evaluation/:id':
            return UserEvaluationView;
        case '/user/my-votes':
            return UserMyVotesView;
        case '/user/favorites':
            return UserFavoritesView;
        case '/user/result/:id':
            return UserResultView;
        case '/user/notice':
            return UserNoticeView;
        case '/user/profile':
            return UserProfileView;
        default:
            return ProtectedPageView;
    }
}
function createPublicRoutes() {
    return [
        {
            path: '/',
            name: 'root',
            component: RouteLandingView,
            meta: {
                title: APP_NAME,
                layout: 'public',
                public: true,
                description: '系统入口',
            },
        },
        {
            path: '/login',
            name: 'login',
            component: LoginView,
            meta: {
                title: '登录',
                layout: 'public',
                public: true,
                hidden: true,
                description: '账号登录',
            },
        },
        {
            path: '/register',
            name: 'register',
            component: RegisterView,
            meta: {
                title: '注册',
                layout: 'public',
                public: true,
                hidden: true,
                description: '注册账号',
            },
        },
        {
            path: '/403',
            name: 'forbidden',
            component: ForbiddenView,
            meta: {
                title: '无权访问',
                layout: 'public',
                public: true,
                hidden: true,
            },
        },
        {
            path: '/404',
            name: 'not-found',
            component: NotFoundView,
            meta: {
                title: '页面不存在',
                layout: 'public',
                public: true,
                hidden: true,
            },
        },
    ];
}
function buildChildRoute(spec, parentPath, parent) {
    const relativePath = spec.path.slice(parentPath.length).replace(/^\//, '');
    return {
        path: relativePath,
        name: toRouteName(spec.path),
        component: spec.layout === 'user' ? resolveUserComponent(spec.path) : resolveAdminComponent(spec.path),
        meta: {
            title: spec.title,
            layout: spec.layout,
            roles: spec.roles ?? parent?.roles,
            permissions: spec.permissions,
            hidden: spec.hidden ?? spec.path.includes('/:'),
            description: spec.title,
        },
    };
}
function buildLayoutRoute(shellPath, component) {
    const shell = ROUTE_CATALOG.find((item) => item.path === shellPath);
    const children = shell?.children?.map((child) => buildChildRoute(child, shellPath, shell)) ?? [];
    return {
        path: shellPath,
        component,
        meta: {
            title: shell?.title ?? shellPath,
            layout: shell?.layout,
            roles: shell?.roles,
        },
        children,
    };
}
const routes = [
    ...createPublicRoutes(),
    buildLayoutRoute('/admin', AdminLayout),
    buildLayoutRoute('/user', UserLayout),
    {
        path: '/:pathMatch(.*)*',
        redirect: '/404',
    },
];
const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior() {
        return { top: 0 };
    },
});
router.beforeEach(async (to) => {
    const auth = useAuthStore();
    auth.hydrate();
    if (auth.isAuthenticated) {
        try {
            await auth.initialize();
        }
        catch {
            if (!to.meta.public) {
                return {
                    path: '/login',
                    query: {
                        redirect: to.fullPath,
                    },
                };
            }
        }
    }
    if (to.path === '/') {
        return auth.isAuthenticated ? auth.landingRoute : '/login';
    }
    if (to.meta.public) {
        if ((to.path === '/login' || to.path === '/register') && auth.isAuthenticated) {
            return auth.landingRoute;
        }
        return true;
    }
    if (!auth.isAuthenticated) {
        return {
            path: '/login',
            query: {
                redirect: to.fullPath,
            },
        };
    }
    if (to.path === '/admin') {
        if (!auth.canAccessMeta(to.meta)) {
            return {
                path: '/403',
                query: {
                    redirect: to.fullPath,
                },
            };
        }
        return auth.getScopeLandingRoute('admin');
    }
    if (to.path === '/user') {
        if (!auth.canAccessMeta(to.meta)) {
            return {
                path: '/403',
                query: {
                    redirect: to.fullPath,
                },
            };
        }
        return auth.getScopeLandingRoute('user');
    }
    if (!auth.canAccessMeta(to.meta)) {
        return {
            path: '/403',
            query: {
                redirect: to.fullPath,
            },
        };
    }
    return true;
});
router.afterEach((to) => {
    const pageTitle = to.meta.title ? `${to.meta.title} | ${APP_NAME}` : APP_NAME;
    document.title = pageTitle;
});
export default router;
