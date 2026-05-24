from contextlib import asynccontextmanager

import structlog
from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException

from app.core.config import get_settings
from app.core.exceptions import AppException
from app.core.logging import setup_logging
from app.db import (
    close_elasticsearch,
    close_milvus,
    close_mongodb,
    close_mysql,
    close_postgresql,
    close_redis,
    init_elasticsearch,
    init_milvus,
    init_mongodb,
    init_mysql,
    init_postgresql,
    init_redis,
)
from app.middleware.cors import add_cors_middleware
from app.middleware.exception_handler import (
    app_exception_handler,
    http_exception_handler,
    unhandled_exception_handler,
    validation_exception_handler,
)
from app.middleware.request_id import RequestIDMiddleware
from app.middleware.timing import TimingMiddleware
from app.routers import auth, health, user, websocket
from app.services.rate_limit import get_limiter

logger = structlog.get_logger()


@asynccontextmanager
async def lifespan(app: FastAPI):
    settings = get_settings()
    setup_logging(debug=settings.debug)

    # Initialize databases
    init_mysql(settings)
    init_postgresql(settings)
    await init_redis(settings)
    init_elasticsearch(settings)
    init_mongodb(settings)
    init_milvus(settings)

    logger.info("application_started", env=settings.app_env, app=settings.app_name)
    yield

    # Graceful shutdown
    await close_mysql()
    await close_postgresql()
    await close_redis()
    await close_elasticsearch()
    await close_mongodb()
    close_milvus()
    logger.info("application_shutdown_complete")


def create_app() -> FastAPI:
    settings = get_settings()

    app = FastAPI(
        title=settings.app_name,
        version="0.1.0",
        lifespan=lifespan,
        docs_url=f"{settings.api_v1_prefix}/docs",
        openapi_url=f"{settings.api_v1_prefix}/openapi.json",
    )

    # Rate limiter
    limiter = get_limiter()
    app.state.limiter = limiter

    # Middleware (order matters: outermost first)
    app.add_middleware(RequestIDMiddleware)
    app.add_middleware(TimingMiddleware)
    add_cors_middleware(app)

    # Exception handlers
    app.add_exception_handler(AppException, app_exception_handler)
    app.add_exception_handler(RequestValidationError, validation_exception_handler)
    app.add_exception_handler(HTTPException, http_exception_handler)
    app.add_exception_handler(Exception, unhandled_exception_handler)

    # Routers
    app.include_router(health.router)
    app.include_router(auth.router, prefix=settings.api_v1_prefix)
    app.include_router(user.router, prefix=settings.api_v1_prefix)
    app.include_router(websocket.router)

    return app


app = create_app()
