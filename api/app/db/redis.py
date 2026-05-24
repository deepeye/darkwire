from redis.asyncio import Redis

from app.core.config import Settings

_client: Redis | None = None


async def init_redis(settings: Settings) -> None:
    global _client
    _client = Redis.from_url(settings.redis_url, decode_responses=True)


def get_redis() -> Redis:
    if _client is None:
        raise RuntimeError("Redis not initialized. Call init_redis() first.")
    return _client


async def close_redis() -> None:
    if _client is not None:
        await _client.aclose()


async def redis_health_check() -> dict:
    try:
        if _client is None:
            return {"status": "error", "detail": "not initialized"}
        await _client.ping()
        return {"status": "ok"}
    except Exception as e:
        return {"status": "error", "detail": str(e)}
