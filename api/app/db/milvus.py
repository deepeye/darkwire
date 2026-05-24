from pymilvus import MilvusClient

from app.core.config import Settings

_client: MilvusClient | None = None


def init_milvus(settings: Settings) -> None:
    global _client
    _client = MilvusClient(uri=f"http://{settings.milvus_host}:{settings.milvus_port}")


def get_milvus() -> MilvusClient:
    if _client is None:
        raise RuntimeError("Milvus not initialized. Call init_milvus() first.")
    return _client


def close_milvus() -> None:
    global _client
    if _client is not None:
        _client.close()
        _client = None


async def milvus_health_check() -> dict:
    try:
        if _client is None:
            return {"status": "error", "detail": "not initialized"}
        _client.list_collections()
        return {"status": "ok"}
    except Exception as e:
        return {"status": "error", "detail": str(e)}
