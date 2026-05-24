import json
from functools import wraps
from hashlib import sha256

from redis.asyncio import Redis

from app.core.logging import get_logger

logger = get_logger(__name__)


class CacheService:
    def __init__(self, redis: Redis):
        self._redis = redis

    async def get(self, key: str) -> str | None:
        return await self._redis.get(key)

    async def set(self, key: str, value: str, ttl: int | None = None) -> None:
        await self._redis.set(key, value, ex=ttl)

    async def delete(self, key: str) -> None:
        await self._redis.delete(key)

    async def get_json(self, key: str) -> any:
        raw = await self.get(key)
        if raw is None:
            return None
        return json.loads(raw)

    async def set_json(self, key: str, value: any, ttl: int | None = None) -> None:
        await self.set(key, json.dumps(value, default=str), ttl=ttl)


def _hash_args(args: tuple, kwargs: dict) -> str:
    """Hash positional and keyword args into a stable cache key.

    Skips `self`/`cls` for bound methods. Includes type names to avoid
    collisions between different types with the same str() representation.
    """
    skip_self = 1 if args and hasattr(args[0], "__dict__") else 0
    serializable_args = [
        {"type": type(a).__name__, "value": str(a)} for a in args[skip_self:]
    ]
    serializable_kwargs = {
        k: {"type": type(v).__name__, "value": str(v)} for k, v in kwargs.items()
    }
    raw = json.dumps({"args": serializable_args, "kwargs": serializable_kwargs}, sort_keys=True)
    return sha256(raw.encode()).hexdigest()[:16]


def cached(ttl: int = 300, namespace: str = "default"):
    """Decorator that caches the return value of an async function in Redis."""

    def decorator(func):
        @wraps(func)
        async def wrapper(*args, _cache_service: CacheService | None = None, **kwargs):
            if _cache_service is None:
                return await func(*args, **kwargs)

            cache_key = f"cache:{namespace}:{func.__name__}:{_hash_args(args, kwargs)}"
            cached_val = await _cache_service.get_json(cache_key)
            if cached_val is not None:
                logger.debug("cache_hit", key=cache_key)
                return cached_val

            result = await func(*args, **kwargs)
            await _cache_service.set_json(cache_key, result, ttl=ttl)
            return result

        return wrapper

    return decorator
