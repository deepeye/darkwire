from datetime import datetime, timedelta

from jose import JWTError, jwt
from passlib.context import CryptContext

from app.core.config import get_settings
from app.core.exceptions import UnauthorizedException

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

ALGORITHM = "HS256"
TOKEN_TYPE_ACCESS = "access"
TOKEN_TYPE_REFRESH = "refresh"


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)


def create_access_token(subject: str, role: str = "viewer", expires_delta: timedelta | None = None) -> str:
    settings = get_settings()
    expire = datetime.now(datetime.UTC) + (
        expires_delta or timedelta(minutes=settings.access_token_expire_minutes)
    )
    payload = {"sub": subject, "exp": expire, "type": TOKEN_TYPE_ACCESS, "role": role}
    return jwt.encode(payload, settings.jwt_secret_key.get_secret_value(), algorithm=ALGORITHM)


def create_refresh_token(subject: str, role: str = "viewer") -> str:
    settings = get_settings()
    expire = datetime.now(datetime.UTC) + timedelta(days=settings.refresh_token_expire_days)
    payload = {"sub": subject, "exp": expire, "type": TOKEN_TYPE_REFRESH, "role": role}
    return jwt.encode(payload, settings.jwt_secret_key.get_secret_value(), algorithm=ALGORITHM)


def decode_token(token: str, expected_type: str | None = None) -> dict:
    settings = get_settings()
    try:
        payload = jwt.decode(token, settings.jwt_secret_key.get_secret_value(), algorithms=[ALGORITHM])
    except JWTError:
        raise UnauthorizedException(message="Invalid or expired token")

    if expected_type and payload.get("type") != expected_type:
        raise UnauthorizedException(message=f"Expected {expected_type} token")

    return payload
