import uuid

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import BadRequestException, UnauthorizedException
from app.core.security import (
    TOKEN_TYPE_REFRESH,
    create_access_token,
    create_refresh_token,
    decode_token,
    hash_password,
    verify_password,
)
from app.models.user import User
from app.repositories.user import UserRepo
from app.schemas.auth import LoginRequest, RegisterRequest, TokenResponse
from app.schemas.user import UserCreate


class AuthService:
    def __init__(self, session: AsyncSession):
        self._repo = UserRepo(session)

    async def register(self, data: RegisterRequest) -> TokenResponse:
        existing = await self._repo.get_by_username(data.username)
        if existing:
            raise BadRequestException(message="Username already exists")

        existing_email = await self._repo.get_by_email(data.email)
        if existing_email:
            raise BadRequestException(message="Email already registered")

        hashed = hash_password(data.password)
        user_create = UserCreate(
            username=data.username, email=data.email
        )
        user = await self._repo.create(user_create, hashed)

        return self._generate_tokens(user)

    async def login(self, data: LoginRequest) -> TokenResponse:
        user = await self._repo.get_by_username(data.username)
        if not user or not verify_password(data.password, user.hashed_password):
            raise UnauthorizedException(message="Invalid credentials")
        if not user.is_active:
            raise UnauthorizedException(message="Account is disabled")
        return self._generate_tokens(user)

    async def refresh(self, refresh_token: str) -> TokenResponse:
        payload = decode_token(refresh_token, expected_type=TOKEN_TYPE_REFRESH)
        user_id = payload.get("sub")
        if not user_id:
            raise UnauthorizedException(message="Invalid refresh token")

        user = await self._repo.get_by_id(uuid.UUID(user_id))
        if not user or not user.is_active:
            raise UnauthorizedException(message="User not found or disabled")

        return self._generate_tokens(user)

    def _generate_tokens(self, user: User) -> TokenResponse:
        subject = str(user.id)
        access_token = create_access_token(subject, role=user.role)
        refresh_token = create_refresh_token(subject, role=user.role)
        return TokenResponse(access_token=access_token, refresh_token=refresh_token)
