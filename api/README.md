# backend-service

FastAPI backend service with layered architecture, async-first design, and multi-database support.

[中文文档](README.zh-CN.md)

## Architecture

```
Router (api/v1/) → Service → Repository → Model/Schema
     |                |           |
     v                v           v
  middleware       core/        db/
```

- **Router**: HTTP routing, param validation (Pydantic), response serialization
- **Service**: Business logic, orchestrates repositories, handles transactions
- **Repository**: Data access abstraction, ORM queries only
- **Model**: SQLAlchemy ORM definitions
- **Schema**: Pydantic v2 request/response models

## Databases

| Database | Driver | Purpose |
|----------|--------|---------|
| MySQL | SQLAlchemy + aiomysql | Primary relational store |
| PostgreSQL | SQLAlchemy + asyncpg | Secondary relational / analytics |
| Redis | redis-py async | Cache, session, rate limit, Celery broker |
| MongoDB | Motor | Document store |
| Elasticsearch | elasticsearch-py async | Full-text search |
| Milvus | pymilvus | Vector database |

All connections are async with connection pooling and health checks.

## Quick Start

### With Docker Compose (recommended)

```bash
# Start all services (app + 6 databases + Celery)
docker-compose up --build

# API: http://localhost:8000
# Docs: http://localhost:8000/api/v1/docs
```

### Local Development

```bash
# Install with uv (recommended)
uv pip install -e ".[dev]"

# Or with pip
pip install -e ".[dev]"

# Copy environment config
cp .env.example .env.development

# Start databases (requires Docker)
docker-compose up -d mysql postgresql redis mongodb elasticsearch etcd minio milvus

# Run database migrations
alembic upgrade head

# Seed demo data
python scripts/seed.py

# Start the app
uvicorn app.main:app --reload --port 8000
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Database connectivity check |
| POST | `/api/v1/auth/register` | Register new user |
| POST | `/api/v1/auth/login` | Login (OAuth2 compatible) |
| POST | `/api/v1/auth/refresh` | Refresh access token |
| POST | `/api/v1/auth/logout` | Logout |
| GET | `/api/v1/users/me` | Get current user profile |
| GET | `/api/v1/users/` | List users (admin) |
| PATCH | `/api/v1/users/{id}` | Update user |
| DELETE | `/api/v1/users/{id}` | Soft-delete user |
| WS | `/ws` | WebSocket real-time chat |

## Unified Response Format

All endpoints return:

```json
{
  "code": 0,
  "message": "success",
  "data": {},
  "request_id": "uuid"
}
```

Error responses include `code` (business error code) and `message`. Debug `detail` is only shown in non-production environments.

## Configuration

Environment-based configuration via `pydantic-settings`:

- `.env.development` — dev defaults
- `.env.testing` — test config
- `.env.production` — production (use env vars, not file)

Key settings: `APP_ENV`, `MYSQL_*`, `POSTGRESQL_*`, `REDIS_URL`, `JWT_SECRET_KEY`, `CORS_ORIGINS`.

See `.env.example` for all available variables.

## Features

| Feature | Description |
|---------|-------------|
| JWT Auth | python-jose + passlib, access/refresh dual-token mechanism |
| RBAC | Casbin policy engine, role-based access control |
| Structured Logging | structlog JSON output with request_id tracing |
| Middleware | CORS, request timing, unified exception handling, request ID injection |
| Async Tasks | Celery + Redis broker, Beat scheduler support |
| WebSocket | FastAPI WebSocket + connection manager |
| File Upload | Local storage / S3-compatible object storage, type and size validation |
| Caching | Redis cache decorator with TTL and key namespace management |
| Rate Limiting | slowapi rate limiting |
| i18n | Babel + Accept-Language header auto-switching |

## Development

### Lint & Format

```bash
ruff check app/          # Lint
ruff format app/         # Format
mypy app/                # Type check
```

### Test

```bash
pytest tests/unit -v                    # Unit tests only
pytest tests/ -v --cov=app              # All tests with coverage
pytest -m "not integration"             # Skip integration tests
```

### Migrations

```bash
alembic revision --autogenerate -m "description"   # Generate migration
alembic upgrade head                                # Apply migrations
alembic downgrade -1                                # Rollback one
```

### Celery

```bash
celery -A app.tasks.celery_app worker --loglevel=info   # Start worker
celery -A app.tasks.celery_app beat --loglevel=info     # Start scheduler
```

## Project Structure

```
app/
├── core/          # Config, logging, security, exceptions, responses, deps
├── db/            # Database clients (mysql, postgresql, redis, es, mongodb, milvus)
├── models/        # SQLAlchemy ORM models
├── schemas/       # Pydantic request/response schemas
├── repositories/  # Data access layer
├── services/      # Business logic
├── routers/       # API routes
├── middleware/     # Request ID, timing, CORS, exception handler
├── tasks/         # Celery task definitions
└── utils/         # Pure utility functions
```

## Docker

```bash
docker-compose up                                       # Development
docker-compose -f docker-compose.prod.yml up            # Production
```

Production compose:
- No database ports exposed to host
- Resource limits on all services
- Secrets via Docker secrets or environment variables
- Restart policies enabled
