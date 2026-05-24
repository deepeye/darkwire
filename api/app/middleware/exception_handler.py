import structlog
from fastapi import Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException

from app.core.config import AppEnv, get_settings
from app.core.exceptions import AppException, code_to_http_status
from app.core.responses import error

logger = structlog.get_logger()


async def app_exception_handler(request: Request, exc: AppException) -> JSONResponse:
    request_id = getattr(request.state, "request_id", "")
    settings = get_settings()
    detail = exc.detail if settings.app_env != AppEnv.PRODUCTION else None

    body = error(code=exc.code, message=exc.message, detail=detail, request_id=request_id)
    status_code = code_to_http_status(exc.code)
    logger.warning("app_exception", code=exc.code, message=exc.message, detail=exc.detail)
    return JSONResponse(content=body, status_code=status_code)


async def validation_exception_handler(request: Request, exc: RequestValidationError) -> JSONResponse:
    request_id = getattr(request.state, "request_id", "")
    settings = get_settings()
    detail = str(exc.errors())
    body = error(code=42200, message="Validation error", request_id=request_id)
    if settings.app_env != AppEnv.PRODUCTION:
        body["data"] = {"detail": detail}
    return JSONResponse(content=body, status_code=422)


async def http_exception_handler(request: Request, exc: HTTPException) -> JSONResponse:
    request_id = getattr(request.state, "request_id", "")
    code = exc.status_code * 100
    body = error(code=code, message=str(exc.detail), request_id=request_id)
    return JSONResponse(content=body, status_code=exc.status_code)


async def unhandled_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    request_id = getattr(request.state, "request_id", "")
    logger.exception("unhandled_exception")
    body = error(code=50000, message="Internal server error", request_id=request_id)
    return JSONResponse(content=body, status_code=500)
