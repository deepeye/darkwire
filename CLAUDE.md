# Darkwire - Project Context

Multi-service system with four independent components sharing a monorepo structure. No shared code between services; each has its own dependencies, build, and deploy pipeline.

## Architecture

```
┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
│   api    │   │   web    │   │  mobile  │   │ scraper  │
│ FastAPI  │   │ Next.js  │   │ UniApp   │   │ Scrapling│
│ :8000    │   │ :3000    │   │ WeChat   │   │ :8000    │
│ Python   │   │ TypeScript│   │ Vue 3.5  │   │ Python   │
│ 3.12+    │   │ Node 22+ │   │ Node 20+ │   │ 3.12+    │
└──────────┘   └──────────┘   └──────────┘   └──────────┘
```

**Data flow**: Web and Mobile call the API backend. Scraper is standalone (its own PG + Redis). Web frontend also has direct Prisma/Supabase access for some data paths.

## Components

### api/ - Backend Service
- FastAPI + SQLAlchemy 2.x async, layered: Router → Service → Repository → Model/Schema
- 6 databases: MySQL (primary), PostgreSQL (analytics), Redis (cache/broker), MongoDB (docs), Elasticsearch (search), Milvus (vector)
- JWT auth (python-jose + passlib), RBAC (Casbin), WebSocket chat
- Celery async tasks with Redis broker (DB 1) and result backend (DB 2)
- Docker Compose starts 9 infra services + app + worker + beat
- Unified response format: `{code, message, data, request_id}`

### web/ - Frontend App
- Next.js 15.2 App Router + React 19.2 + TypeScript strict
- Tailwind v4 (CSS variables, oklch colors, @theme inline — no tailwind.config.js)
- shadcn/ui (Radix + Tailwind, CLI-managed, components/ui/)
- Zustand 5 stores (immer + devtools middleware, domain-split slices)
- TanStack Query v5 (60s staleTime, no refetchOnWindowFocus, 1 retry)
- ky HTTP client with retry on 408/502/503/504 (GET only)
- Theme: next-themes with class strategy, light/dark oklch palettes
- Auth: NextAuth.js v5 / Auth.js (not yet wired to API backend)
- Server Components default; Client Components only when needed

### mobile/ - Cross-Platform App
- UniApp 3.x + Vue 3.5 Composition API + TypeScript strict
- Targets: WeChat Mini Program, iOS/Android App, H5
- uView Plus 3.x UI, Pinia + persistedstate, SCSS theme tokens
- WeChat mini-program subPackages (main ≤2MB, total ≤20MB)
- Platform abstraction layer: platformLogin/platformPay/platformShare (no direct wx.* calls)
- Token management: accessToken in memory + storage, refreshToken XOR-obfuscated, 401 silent refresh queue

### web-scraper/ - Scraping Service
- Scrapling engine (static/Playwright/Camoufox/Stealthy fetchers)
- BaseSpider pattern: fetch → parse → pipeline, auto-register via decorator
- Async concurrency: asyncio.gather + Semaphore
- APScheduler (in-process) + Celery (distributed) scheduling
- Data pipeline: Pydantic validation → cleaners → Redis dedup → content hash → store
- PostgreSQL + Redis (own instances, separate from api/)
- API key auth (X-API-Key header), slowapi rate limiting
- Docker Compose: api + worker + beat + flower + postgres + redis

## Key Conventions

### API
- Response envelope: `code: 0` = success, non-zero = business error
- Debug `detail` field only in non-production
- All DB connections async with health checks
- Migrations: Alembic, `alembic upgrade head`

### Web
- pnpm 9+ only (packageManager field in package.json)
- shadcn/ui components: add via CLI, never edit components/ui/ manually
- Forms: React Hook Form + zodResolver, Zod schemas in lib/validations/
- CSS: oklch colors, @theme inline in globals.css, --radius: 0.625rem base
- Fonts: Geist Sans / Geist Mono (CSS variables)

### Mobile
- pnpm 9+, sizes in rpx (750px design baseline)
- Hairline borders: @include hairline mixin
- Safe area: @include safe-area-bottom mixin
- Page stack limit: 10 layers, auto downgrade to redirectTo
- Conditional compilation for platform differences

### Scraper
- Python 3.12+, ruff line-length 100 (vs api's 120)
- Spiders auto-register via @register_spider decorator
- Error codes: 1xxx spider, 2xxx job, 3xxx runtime, 4xxx storage

## Dev Commands

```bash
# API
cd api && uvicorn app.main:app --reload --port 8000
alembic upgrade head
ruff check app/ && ruff format app/
pytest tests/ -v --cov=app

# Web
cd web && pnpm dev        # Turbopack dev server
pnpm typecheck && pnpm lint && pnpm test

# Mobile
cd mobile && pnpm dev:mp-weixin    # WeChat dev
pnpm dev:h5                       # H5 dev

# Scraper
cd web-scraper && make dev          # API server
make worker && make beat            # Celery worker + scheduler
```

## Unresolved Questions

- Web frontend uses Prisma + Supabase directly; how does this relate to the api/ backend's MySQL/PG? Data ownership unclear.
- Auth not yet integrated between web (NextAuth) and api/ (JWT).
- Mobile app's backend target — does it call api/ directly or through a BFF?
- Scraper is fully standalone — no data exchange with api/ defined.