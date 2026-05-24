from app.core.exceptions import (
    AppException,
    BadRequestException,
    ConflictException,
    ErrorCode,
    ForbiddenException,
    InternalServerException,
    NotFoundException,
    RateLimitException,
    UnauthorizedException,
    ValidationException,
    code_to_http_status,
)


def test_app_exception_defaults():
    exc = AppException()
    assert exc.code == 50000
    assert exc.message == "Internal server error"
    assert exc.detail is None


def test_bad_request():
    exc = BadRequestException(detail="invalid input")
    assert exc.code == 40000
    assert exc.detail == "invalid input"


def test_unauthorized():
    exc = UnauthorizedException()
    assert exc.code == 40100


def test_forbidden():
    exc = ForbiddenException()
    assert exc.code == 40300


def test_not_found():
    exc = NotFoundException()
    assert exc.code == 40400


def test_conflict():
    exc = ConflictException()
    assert exc.code == 40900


def test_validation():
    exc = ValidationException()
    assert exc.code == 42200


def test_rate_limit():
    exc = RateLimitException()
    assert exc.code == 42900


def test_internal_server():
    exc = InternalServerException()
    assert exc.code == 50000


def test_code_to_http_status():
    assert code_to_http_status(40400) == 404
    assert code_to_http_status(40100) == 401
    assert code_to_http_status(50000) == 500
    assert code_to_http_status(0) == 200


def test_error_codes():
    assert ErrorCode.SUCCESS == 0
    assert ErrorCode.NOT_FOUND == 40400
