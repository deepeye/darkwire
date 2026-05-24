import asyncio

from fastapi import APIRouter, Request

from app.core.responses import success
from app.db import (
    elasticsearch_health_check,
    milvus_health_check,
    mongodb_health_check,
    mysql_health_check,
    postgresql_health_check,
    redis_health_check,
)

router = APIRouter(tags=["health"])


@router.get("/health")
async def health(request: Request):
    checks = await asyncio.gather(
        mysql_health_check(),
        postgresql_health_check(),
        redis_health_check(),
        elasticsearch_health_check(),
        mongodb_health_check(),
        milvus_health_check(),
    )
    data = {
        "mysql": checks[0],
        "postgresql": checks[1],
        "redis": checks[2],
        "elasticsearch": checks[3],
        "mongodb": checks[4],
        "milvus": checks[5],
    }
    return success(data=data, request_id=getattr(request.state, "request_id", ""))
