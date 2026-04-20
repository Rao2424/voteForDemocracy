INSERT IGNORE INTO sys_role (id, role_code, role_name, role_desc, status, created_at, updated_at, deleted) VALUES
    (1, 'ADMIN', '管理员', '系统管理员角色', 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0),
    (2, 'USER', '普通用户', '系统普通用户角色', 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0);

INSERT IGNORE INTO sys_permission (id, permission_code, permission_name, resource_type, request_method, request_path, parent_id, sort_order, status, created_at, updated_at, deleted) VALUES
    (1, 'system:auth:me', '查看当前用户', 2, 'GET', '/api/auth/me', NULL, 1, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0),
    (2, 'system:dashboard:view', '查看仪表盘', 2, 'GET', '/api/demo/admin', NULL, 2, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0),
    (3, 'poll:view', '查看测评', 2, 'GET', '/api/polls/**', NULL, 3, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0),
    (4, 'poll:manage', '管理测评', 2, 'POST', '/api/admin/polls/**', NULL, 4, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0),
    (5, 'vote:submit', '提交投票', 2, 'POST', '/api/votes/**', NULL, 5, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0),
    (6, 'announcement:view', '查看公告', 2, 'GET', '/api/announcements/**', NULL, 6, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0),
    (7, 'announcement:manage', '管理公告', 2, 'POST', '/api/admin/announcements/**', NULL, 7, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0),
    (8, 'result:export', '导出结果', 2, 'GET', '/api/results/export', NULL, 8, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0),
    (9, 'user:manage', '管理用户', 2, 'GET', '/api/admin/users/**', NULL, 9, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0),
    (10, 'permission:manage', '管理权限', 2, 'GET', '/api/admin/permissions/**', NULL, 10, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0);

INSERT IGNORE INTO sys_user (id, username, password_hash, real_name, phone, email, avatar_url, status, last_login_at, created_at, updated_at, deleted) VALUES
    (1, 'admin_demo', '{noop}AdminDemo_OnlyLocal_2026!', '系统管理员', NULL, NULL, NULL, 1, NULL, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0),
    (2, 'user_demo', '{noop}UserDemo_OnlyLocal_2026!', '普通用户', NULL, NULL, NULL, 1, NULL, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 0);

INSERT IGNORE INTO sys_user_role (id, user_id, role_id, created_at) VALUES
    (1, 1, 1, CURRENT_TIMESTAMP),
    (2, 2, 2, CURRENT_TIMESTAMP);

INSERT IGNORE INTO sys_role_permission (id, role_id, permission_id, created_at) VALUES
    (1, 1, 1, CURRENT_TIMESTAMP),
    (2, 1, 2, CURRENT_TIMESTAMP),
    (3, 1, 3, CURRENT_TIMESTAMP),
    (4, 1, 4, CURRENT_TIMESTAMP),
    (5, 1, 5, CURRENT_TIMESTAMP),
    (6, 1, 6, CURRENT_TIMESTAMP),
    (7, 1, 7, CURRENT_TIMESTAMP),
    (8, 1, 8, CURRENT_TIMESTAMP),
    (9, 1, 9, CURRENT_TIMESTAMP),
    (10, 1, 10, CURRENT_TIMESTAMP),
    (11, 2, 1, CURRENT_TIMESTAMP),
    (12, 2, 2, CURRENT_TIMESTAMP),
    (13, 2, 3, CURRENT_TIMESTAMP),
    (14, 2, 5, CURRENT_TIMESTAMP),
    (15, 2, 6, CURRENT_TIMESTAMP);
