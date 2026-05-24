from elasticsearch import AsyncElasticsearch

from app.core.config import Settings

_client: AsyncElasticsearch | None = None


def init_elasticsearch(settings: Settings) -> None:
    global _client
    _client = AsyncElasticsearch(hosts=[settings.elasticsearch_url])


def get_elasticsearch() -> AsyncElasticsearch:
    if _client is None:
        raise RuntimeError("Elasticsearch not initialized. Call init_elasticsearch() first.")
    return _client


async def close_elasticsearch() -> None:
    if _client is not None:
        await _client.close()


async def elasticsearch_health_check() -> dict:
    try:
        if _client is None:
            return {"status": "error", "detail": "not initialized"}
        info = await _client.info()
        return {"status": "ok", "version": info.get("version", {}).get("number", "unknown")}
    except Exception as e:
        return {"status": "error", "detail": str(e)}
