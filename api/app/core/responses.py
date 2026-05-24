from typing import Any

from pydantic import BaseModel


class UnifiedResponse[T](BaseModel):
    code: int = 0
    message: str = "success"
    data: T | None = None
    request_id: str = ""


def success(data: Any = None, message: str = "success", request_id: str = "") -> dict[str, Any]:
    return {"code": 0, "message": message, "data": data, "request_id": request_id}


def error(code: int, message: str, detail: str | None = None, request_id: str = "") -> dict[str, Any]:
    result: dict[str, Any] = {"code": code, "message": message, "data": None, "request_id": request_id}
    if detail is not None:
        result["data"] = {"detail": detail}
    return result
