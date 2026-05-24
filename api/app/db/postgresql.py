from collections.abc import AsyncGenerator

from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncEngine, AsyncSession, async_sessionmaker, create_async_engine

from app.core.config import Settings

_async_engine: AsyncEngine | None = None
_async_session_factory: async_sessionmaker[AsyncSession] | None = None


def init_postgresql(settings: Settings) -> None:
    global _async_engine, _async_session_factory
    _async_engine = create_async_engine(
        settings.postgresql_url,
        pool_size=settings.postgresql_pool_size,
        max_overflow=settings.postgresql_max_overflow,
        pool_pre_ping=True,
        echo=settings.debug,
    )
    _async_session_factory = async_sessionmaker(_async_engine, expire_on_commit=False)


async def get_postgresql_session() -> AsyncGenerator[AsyncSession, None]:
    if _async_session_factory is None:
        raise RuntimeError("PostgreSQL not initialized. Call init_postgresql() first.")
    async with _async_session_factory() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise


async def close_postgresql() -> None:
    if _async_engine is not None:
        await _async_engine.dispose()


async def postgresql_health_check() -> dict:
    try:
        if _async_session_factory is None:
            return {"status": "error", "detail": "not initialized"}
        async with _async_session_factory() as session:
            await session.execute(text("SELECT 1"))
        return {"status": "ok"}
    except Exception as e:
        return {"status": "error", "detail": str(e)}
