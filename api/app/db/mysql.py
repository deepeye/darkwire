from collections.abc import AsyncGenerator

from sqlalchemy.ext.asyncio import AsyncEngine, AsyncSession, async_sessionmaker, create_async_engine

from app.core.config import Settings

_async_engine: AsyncEngine | None = None
_async_session_factory: async_sessionmaker[AsyncSession] | None = None


def init_mysql(settings: Settings) -> None:
    global _async_engine, _async_session_factory
    _async_engine = create_async_engine(
        settings.mysql_url,
        pool_size=settings.mysql_pool_size,
        max_overflow=settings.mysql_max_overflow,
        pool_pre_ping=True,
        echo=settings.debug,
    )
    _async_session_factory = async_sessionmaker(_async_engine, expire_on_commit=False)


async def get_mysql_session() -> AsyncGenerator[AsyncSession, None]:
    if _async_session_factory is None:
        raise RuntimeError("MySQL not initialized. Call init_mysql() first.")
    async with _async_session_factory() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise


async def close_mysql() -> None:
    if _async_engine is not None:
        await _async_engine.dispose()


async def mysql_health_check() -> dict:
    try:
        if _async_session_factory is None:
            return {"status": "error", "detail": "not initialized"}
        async with _async_session_factory() as session:
            from sqlalchemy import text
            await session.execute(text("SELECT 1"))
        return {"status": "ok"}
    except Exception as e:
        return {"status": "error", "detail": str(e)}
