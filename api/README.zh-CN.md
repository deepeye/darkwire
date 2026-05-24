# backend-service

FastAPI 后端服务，采用分层架构、异步优先设计，支持多种数据库。

## 架构

```
Router (api/v1/) → Service → Repository → Model/Schema
     |                |           |
     v                v           v
  middleware       core/        db/
```

- **Router 层**：HTTP 路由、参数校验（Pydantic Schema）、响应序列化
- **Service 层**：业务逻辑，编排多个 Repository，处理事务
- **Repository 层**：数据访问抽象，仅包含 ORM 查询
- **Model 层**：SQLAlchemy ORM 模型定义
- **Schema 层**：Pydantic v2 请求/响应数据模型

## 数据库

| 数据库 | 驱动 | 用途 |
|--------|------|------|
| MySQL | SQLAlchemy + aiomysql | 主关系型存储 |
| PostgreSQL | SQLAlchemy + asyncpg | 辅助关系型 / 分析 |
| Redis | redis-py async | 缓存、会话、限流、Celery Broker |
| MongoDB | Motor | 文档存储 |
| Elasticsearch | elasticsearch-py async | 全文检索 |
| Milvus | pymilvus | 向量数据库 |

所有连接均为异步，支持连接池复用与健康检查。

## 快速开始

### 使用 Docker Compose（推荐）

```bash
# 启动所有服务（应用 + 6 个数据库 + Celery）
docker-compose up --build

# API 地址: http://localhost:8000
# 接口文档: http://localhost:8000/api/v1/docs
```

### 本地开发

```bash
# 使用 uv 安装（推荐）
uv pip install -e ".[dev]"

# 或使用 pip
pip install -e ".[dev]"

# 复制环境配置
cp .env.example .env.development

# 启动数据库（需要 Docker）
docker-compose up -d mysql postgresql redis mongodb elasticsearch etcd minio milvus

# 执行数据库迁移
alembic upgrade head

# 初始化演示数据
python scripts/seed.py

# 启动应用
uvicorn app.main:app --reload --port 8000
```

## API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/health` | 数据库连通性检查 |
| POST | `/api/v1/auth/register` | 用户注册 |
| POST | `/api/v1/auth/login` | 用户登录（OAuth2 兼容） |
| POST | `/api/v1/auth/refresh` | 刷新 Access Token |
| POST | `/api/v1/auth/logout` | 退出登录 |
| GET | `/api/v1/users/me` | 获取当前用户信息 |
| GET | `/api/v1/users/` | 用户列表（管理员） |
| PATCH | `/api/v1/users/{id}` | 更新用户 |
| DELETE | `/api/v1/users/{id}` | 软删除用户 |
| WS | `/ws` | WebSocket 实时通信 |

## 统一响应格式

所有接口返回统一结构：

```json
{
  "code": 0,
  "message": "success",
  "data": {},
  "request_id": "uuid"
}
```

错误响应包含 `code`（业务错误码）和 `message`（用户可读信息）。调试用的 `detail` 字段仅在非生产环境下返回。

## 配置管理

基于 pydantic-settings 的环境配置：

- `.env.development` — 开发环境默认值
- `.env.testing` — 测试环境配置
- `.env.production` — 生产环境（建议使用环境变量而非文件）

关键配置项：`APP_ENV`、`MYSQL_*`、`POSTGRESQL_*`、`REDIS_URL`、`JWT_SECRET_KEY`、`CORS_ORIGINS`。

完整变量列表参见 `.env.example`。

## 功能模块

| 模块 | 说明 |
|------|------|
| JWT 认证 | python-jose + passlib，access/refresh 双 Token 机制 |
| RBAC 权限 | Casbin 策略引擎，基于角色的访问控制 |
| 结构化日志 | structlog JSON 格式输出，含 request_id 链路追踪 |
| 中间件 | CORS、请求耗时、异常统一处理、请求 ID 注入 |
| 异步任务 | Celery + Redis Broker，支持 Beat 定时调度 |
| WebSocket | FastAPI WebSocket + 连接管理器 |
| 文件上传 | 本地存储 / S3 兼容对象存储，类型与大小校验 |
| 缓存 | Redis 缓存装饰器，支持 TTL 与 key namespace 管理 |
| 限流 | slowapi 接口限流 |
| 国际化 | Babel + Accept-Language 头自动切换 |

## 开发指南

### 代码检查与格式化

```bash
ruff check app/          # Lint 检查
ruff format app/         # 代码格式化
mypy app/                # 类型检查
```

### 测试

```bash
pytest tests/unit -v                    # 仅单元测试
pytest tests/ -v --cov=app              # 全部测试 + 覆盖率
pytest -m "not integration"             # 跳过集成测试
```

### 数据库迁移

```bash
alembic revision --autogenerate -m "描述"   # 生成迁移脚本
alembic upgrade head                        # 执行迁移
alembic downgrade -1                        # 回滚一个版本
```

### Celery

```bash
celery -A app.tasks.celery_app worker --loglevel=info   # 启动 Worker
celery -A app.tasks.celery_app beat --loglevel=info     # 启动定时调度
```

## 项目结构

```
app/
├── core/          # 配置、日志、安全、异常、统一响应、依赖注入
├── db/            # 数据库客户端（mysql, postgresql, redis, es, mongodb, milvus）
├── models/        # SQLAlchemy ORM 模型
├── schemas/       # Pydantic 请求/响应模型
├── repositories/  # 数据访问层
├── services/      # 业务逻辑层
├── routers/       # API 路由定义
├── middleware/     # 中间件（请求ID、耗时、CORS、异常处理）
├── tasks/         # Celery 任务定义
└── utils/         # 通用工具函数
```

## Docker 部署

```bash
docker-compose up                           # 开发环境
docker-compose -f docker-compose.prod.yml up  # 生产环境
```

生产环境 compose 特性：
- 数据库端口不暴露到宿主机
- 所有服务配置资源限制
- 敏感信息通过 Docker Secrets 或环境变量注入
- 启用自动重启策略
