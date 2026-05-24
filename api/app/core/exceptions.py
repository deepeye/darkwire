from enum import IntEnum


class AppException(Exception):
    """Base application exception with business error code."""

    def __init__(self, code: int = 50000, message: str = "Internal server error", detail: str | None = None):
        self.code = code
        self.message = message
        self.detail = detail
        super().__init__(message)


class BadRequestException(AppException):
    def __init__(self, message: str = "Bad request", detail: str | None = None):
        super().__init__(code=40000, message=message, detail=detail)


class UnauthorizedException(AppException):
    def __init__(self, message: str = "Unauthorized", detail: str | None = None):
        super().__init__(code=40100, message=message, detail=detail)


class ForbiddenException(AppException):
    def __init__(self, message: str = "Forbidden", detail: str | None = None):
        super().__init__(code=40300, message=message, detail=detail)


class NotFoundException(AppException):
    def __init__(self, message: str = "Not found", detail: str | None = None):
        super().__init__(code=40400, message=message, detail=detail)


class ConflictException(AppException):
    def __init__(self, message: str = "Conflict", detail: str | None = None):
        super().__init__(code=40900, message=message, detail=detail)


class ValidationException(AppException):
    def __init__(self, message: str = "Validation error", detail: str | None = None):
        super().__init__(code=42200, message=message, detail=detail)


class RateLimitException(AppException):
    def __init__(self, message: str = "Rate limit exceeded", detail: str | None = None):
        super().__init__(code=42900, message=message, detail=detail)


class InternalServerException(AppException):
    def __init__(self, message: str = "Internal server error", detail: str | None = None):
        super().__init__(code=50000, message=message, detail=detail)


class ErrorCode(IntEnum):
    SUCCESS = 0
    BAD_REQUEST = 40000
    UNAUTHORIZED = 40100
    FORBIDDEN = 40300
    NOT_FOUND = 40400
    CONFLICT = 40900
    VALIDATION = 42200
    RATE_LIMIT = 42900
    INTERNAL = 50000


def code_to_http_status(code: int) -> int:
    """Convert business error code to HTTP status code. 40400 -> 404, etc."""
    if code == 0:
        return 200
    return code // 100
