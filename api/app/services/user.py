import uuid

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import NotFoundException
from app.models.user import UserRole
from app.repositories.user import UserRepo
from app.schemas.common import PaginatedData
from app.schemas.user import UserUpdate


class UserService:
    def __init__(self, session: AsyncSession):
        self._repo = UserRepo(session)

    async def get_by_id(self, user_id: uuid.UUID):
        user = await self._repo.get_by_id(user_id)
        if not user:
            raise NotFoundException(message="User not found")
        return user

    async def list_users(self, page: int = 1, page_size: int = 20) -> PaginatedData:
        users, total = await self._repo.list_paginated(page, page_size)
        return PaginatedData.create(items=users, total=total, page=page, page_size=page_size)

    async def update_user(self, user_id: uuid.UUID, data: UserUpdate):
        user = await self.get_by_id(user_id)
        return await self._repo.update(user, data)

    async def update_role(self, user_id: uuid.UUID, role: UserRole):
        user = await self.get_by_id(user_id)
        user.role = role
        return user

    async def delete_user(self, user_id: uuid.UUID) -> None:
        user = await self.get_by_id(user_id)
        await self._repo.delete(user)
