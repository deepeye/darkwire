from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

from app.core.config import Settings

_client: AsyncIOMotorClient | None = None
_database: AsyncIOMotorDatabase | None = None


def init_mongodb(settings: Settings) -> None:
    global _client, _database
    _client = AsyncIOMotorClient(settings.mongodb_url)
    _database = _client[settings.mongodb_database]


def get_mongodb() -> AsyncIOMotorDatabase:
    if _database is None:
        raise RuntimeError("MongoDB not initialized. Call init_mongodb() first.")
    return _database


def get_mongodb_client() -> AsyncIOMotorClient:
    if _client is None:
        raise RuntimeError("MongoDB not initialized. Call init_mongodb() first.")
    return _client


async def close_mongodb() -> None:
    if _client is not None:
        _client.close()


async def mongodb_health_check() -> dict:
    try:
        if _client is None:
            return {"status": "error", "detail": "not initialized"}
        await _client.admin.command("ping")
        return {"status": "ok"}
    except Exception as e:
        return {"status": "error", "detail": str(e)}
