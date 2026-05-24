import uuid

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.user import User, UserRole
from app.schemas.user import UserCreate, UserUpdate
from app.utils.pagination import compute_offset


class UserRepo:
    def __init__(self, session: AsyncSession):
        self._session = session

    async def get_by_id(self, user_id: uuid.UUID) -> User | None:
        return await self._session.get(User, user_id)

    async def get_by_username(self, username: str) -> User | None:
        stmt = select(User).where(User.username == username)
        result = await self._session.execute(stmt)
        return result.scalar_one_or_none()

    async def get_by_email(self, email: str) -> User | None:
        stmt = select(User).where(User.email == email)
        result = await self._session.execute(stmt)
        return result.scalar_one_or_none()

    async def create(self, data: UserCreate, hashed_password: str) -> User:
        user = User(
            username=data.username,
            email=data.email,
            hashed_password=hashed_password,
            role=UserRole.viewer,
        )
        self._session.add(user)
        await self._session.flush()
        return user

    async def update(self, user: User, data: UserUpdate) -> User:
        update_data = data.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(user, field, value)
        await self._session.flush()
        return user

    async def delete(self, user: User) -> None:
        user.is_active = False
        await self._session.flush()

    async def list_paginated(self, page: int = 1, page_size: int = 20) -> tuple[list[User], int]:
        offset = compute_offset(page, page_size)
        count_stmt = select(func.count()).select_from(User)
        total = (await self._session.execute(count_stmt)).scalar() or 0

        stmt = select(User).offset(offset).limit(page_size).order_by(User.created_at.desc())
        result = await self._session.execute(stmt)
        return list(result.scalars().all()), total
