# Frontend Contract Freeze

This directory captures the step-1 output from `前端开发步骤.md`:

- route tree and route permissions
- API endpoint naming
- request and response shapes
- shared status / enum code conventions

The goal is to keep the frontend contract stable before building the Vue app.

## Contract Rules

- Auth header: `Authorization: Bearer <JWT>`
- Response wrapper: `ApiResponse<T> { code, message, data, timestamp }`
- Pagination wrapper: `PageResponse<T> { total, records }`
- Date-time format: `yyyy-MM-dd HH:mm:ss`
- Date format: `yyyy-MM-dd`
- Roles: `ADMIN`, `USER`
- Permissions are taken from backend authorities

## Route Catalog

### Public

- `/login`
- `/403`
- `/404`

### Admin

- `/admin/dashboard`
- `/admin/evaluation/list`
- `/admin/evaluation/create`
- `/admin/evaluation/edit/:id`
- `/admin/evaluation/detail/:id`
- `/admin/evaluation/result/:id`
- `/admin/user/list`
- `/admin/user/create`
- `/admin/user/edit/:id`
- `/admin/notice/list`
- `/admin/notice/create`
- `/admin/notice/edit/:id`
- `/admin/export`
- `/admin/permission`

### User

- `/user/home`
- `/user/evaluation/:id`
- `/user/my-votes`
- `/user/favorites`
- `/user/result/:id`
- `/user/notice`
- `/user/profile`

## Permission Mapping

- `system:dashboard:view` -> admin dashboard
- `poll:manage` -> admin evaluation management
- `result:export` -> result export
- `user:manage` -> admin user management
- `announcement:manage` -> admin announcement management
- `announcement:view` -> user announcement center
- `permission:manage` -> admin permission management
- `poll:view` -> public/user poll browsing and result pages
- `vote:submit` -> vote submission

## Backend Sources

The contract was frozen from the current backend controllers and VOs under:

- `src/main/java/com/democracy/module/sys/controller`
- `src/main/java/com/democracy/module/poll/controller`
- `src/main/java/com/democracy/module/user/controller`
- `src/main/java/com/democracy/module/dashboard/controller`

