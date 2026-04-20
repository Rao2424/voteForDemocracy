# Democracy Platform

## 1. 启动方式

### 环境要求

- JDK 17
- Maven 3.9+
- MySQL 8.x
- Node.js 18+、npm 9+（前端开发和本地联调会用到）

### 项目获取

```bash
git clone <your-repo-url>
cd democracy
```

### 数据库初始化

1. 先在 MySQL 里创建数据库，库名默认是 `democracy`。
2. 字符集建议用 `utf8mb4`。
3. 项目启动时会自动执行下面两个脚本：
   - `src/main/resources/schema-mysql.sql`
   - `src/main/resources/data-mysql.sql`
4. 默认会插入两个账号：
   - 管理员：`admin_demo / AdminDemo_OnlyLocal_2026!`
   - 普通用户：`user_demo / UserDemo_OnlyLocal_2026!`

建库示例：

```sql
CREATE DATABASE democracy DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 配置文件修改说明

后端配置在 `src/main/resources/application.yml`，启动前至少看一下这几项：

- `spring.datasource.url`：数据库地址，默认是 `jdbc:mysql://127.0.0.1:3306/democracy`
- `spring.datasource.username` / `spring.datasource.password`：数据库账号密码
- `app.security.jwt-secret`：通过环境变量 `JWT_SECRET` 提供；公开仓库里不要写死
- `server.port`：后端端口，默认 `8080`

前端本地开发代理在 `frontend/vite.config.ts`，默认把 `/api` 转发到 `http://localhost:8080`。如果你改了后端端口，这里也要一起改。

### 启动命令

后端：

```bash
mvn spring-boot:run
```

前端：

```bash
cd frontend
npm install
npm run dev
```

如果只是确认前端能打包：

```bash
cd frontend
npm run build
```

### 访问地址

- 后端接口根地址：`http://localhost:8080`
- 前端开发地址：`http://localhost:5173`
- 登录接口：`POST http://localhost:8080/api/auth/login`

## 2. 项目简介

一个带后台管理的民主测评系统。管理员负责维护测评、公告、用户和权限，普通用户登录后可以参与投票、查看结果、收藏测评、维护个人资料。

## 3. 技术栈

- 后端框架：Spring Boot 3.3.2、Spring Security、Spring Validation
- 数据访问：MyBatis-Plus 3.5.7
- 数据库：MySQL 8.x
- 中间件：当前没有接 Redis 之类的缓存中间件
- 构建工具：Maven
- 前端：Vue 3、TypeScript、Vite、Pinia、Vue Router、Element Plus、ECharts
- 其他：JWT 做认证，EasyExcel 做结果导出

## 4. 功能模块

### 认证与权限

- 登录、注册、获取当前登录用户信息
- 基于角色和权限码控制接口访问
- JWT 无状态认证

### 测评管理

- 管理端分页查看测评
- 新建、编辑、发布、删除测评
- 支持单选、多选、评分三种测评类型
- 支持匿名测评、开始时间和结束时间配置

### 投票与结果

- 用户查看可参与的测评列表和详情
- 提交投票、查询自己已经提交的投票记录
- 查看测评结果和图表数据
- 管理端导出测评结果 Excel

### 用户中心

- 首页聚合最新、热门、即将结束的测评
- 收藏和取消收藏测评
- 查看我的投票记录
- 修改个人资料和密码

### 公告管理

- 前台查看公告列表和详情
- 后台新增、编辑、发布、删除公告

### 后台管理

- 用户列表、详情、状态维护、角色分配
- 权限列表、权限树、权限维护
- 仪表盘总览数据

## 5. 系统角色

- 管理员：管理测评、查看统计面板、管理公告、管理用户、管理权限、导出结果
- 普通用户：查看已发布测评、参与投票、查看结果、收藏测评、查看公告、维护个人资料
- 未登录用户：只能注册和登录

## 6. 项目结构

```text
democracy/
├── pom.xml
├── src/
│   └── main/
│       ├── java/com/democracy/
│       │   ├── common/                 # 通用返回、异常、安全常量
│       │   ├── config/                 # Security、MyBatis-Plus 配置
│       │   ├── module/
│       │   │   ├── dashboard/
│       │   │   │   ├── controller/
│       │   │   │   ├── service/
│       │   │   │   └── vo/
│       │   │   ├── poll/
│       │   │   │   ├── controller/
│       │   │   │   ├── service/
│       │   │   │   ├── mapper/
│       │   │   │   ├── entity/
│       │   │   │   ├── dto/
│       │   │   │   ├── vo/
│       │   │   │   └── enums/
│       │   │   ├── sys/
│       │   │   │   ├── controller/
│       │   │   │   ├── service/
│       │   │   │   ├── mapper/
│       │   │   │   ├── entity/
│       │   │   │   ├── dto/
│       │   │   │   ├── vo/
│       │   │   │   └── enums/
│       │   │   └── user/
│       │   │       ├── controller/
│       │   │       ├── service/
│       │   │       ├── dto/
│       │   │       └── vo/
│       │   └── DemocracyApplication.java
│       └── resources/
│           ├── application.yml
│           ├── schema-mysql.sql
│           └── data-mysql.sql
├── frontend/                           # Vue 3 前端
└── frontend-contract/                  # 前后端共享路由/接口契约
```

## 7. 接口说明

下面挑几个常用接口，完整路由可以直接看各模块 `controller`。

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| POST | `/api/auth/login` | 登录，返回 JWT 和用户信息 |
| POST | `/api/auth/register` | 注册普通用户 |
| GET | `/api/auth/me` | 获取当前登录用户信息 |
| GET | `/api/polls` | 用户端测评列表 |
| GET | `/api/polls/{id}` | 用户端测评详情 |
| POST | `/api/votes/{pollId}` | 提交投票 |
| GET | `/api/votes/{pollId}/me` | 查看当前用户在指定测评下的投票记录 |
| GET | `/api/user/favorites` | 我的收藏列表 |
| PUT | `/api/user/profile` | 修改个人资料 |
| GET | `/api/admin/polls` | 管理端测评分页 |
| POST | `/api/admin/polls` | 新建测评 |
| POST | `/api/admin/polls/{id}/publish` | 发布测评 |
| GET | `/api/admin/dashboard/overview` | 后台仪表盘概览 |
| GET | `/api/admin/users` | 管理端用户列表 |
| GET | `/api/admin/permissions/tree` | 权限树 |
| GET | `/api/results/export?pollId={id}` | 导出测评结果 Excel |

接口统一返回格式：

```json
{
  "code": 0,
  "message": "success",
  "data": {},
  "timestamp": 1710000000000
}
```

需要认证的接口在请求头里带上：

```http
Authorization: Bearer <token>
```

## 8. 注意事项

- 数据库不会自动帮你创建，先把 `democracy` 这个库建好再启动。
- `spring.sql.init.mode=always` 已开启，每次启动都会执行初始化脚本。脚本里用了 `CREATE TABLE IF NOT EXISTS` 和 `INSERT IGNORE`，本地开发没问题，正式环境别直接照搬。
- `JWT_SECRET` 需要在启动前注入环境变量；不要把真实密钥写回仓库。
- 前端代理默认指向 `8080`，后端端口改了之后，`frontend/vite.config.ts` 也要同步改。
- 测评发布时必须同时带开始时间和结束时间；已经开始或已经结束的测评不能再编辑。
- 同一个用户对同一个测评只能投一次。
- 评分型测评的分值范围是 `1-5`，单选测评只能提交一个选项。
- 如果你发现初始化出来的中文有乱码，先检查文件编码和 MySQL 字符集，统一用 UTF-8 / `utf8mb4`。
