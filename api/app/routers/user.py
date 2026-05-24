import uuid

from fastapi import APIRouter, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_current_user, require_permission
from app.core.exceptions import UnauthorizedException
from app.core.responses import success
from app.db.mysql import get_mysql_session
from app.schemas.common import PaginationParams
from app.schemas.user import UserRoleUpdate, UserUpdate
from app.services.user import UserService

router = APIRouter(prefix="/users", tags=["users"])


@router.get("/me")
async def get_me(
    request: Request,
    user: dict = Depends(get_current_user),
    session: AsyncSession = Depends(get_mysql_session),
):
    service = UserService(session)
    try:
        user_id = uuid.UUID(user["user_id"])
    except (ValueError, AttributeError):
        raise UnauthorizedException(message="Invalid user identity in token")
    user_obj = await service.get_by_id(user_id)
    return success(data=user_obj, request_id=getattr(request.state, "request_id", ""))


@router.get("/")
async def list_users(
    request: Request,
    params: PaginationParams = Depends(),
    _user: dict = Depends(require_permission("users", "list")),
    session: AsyncSession = Depends(get_mysql_session),
):
    service = UserService(session)
    result = await service.list_users(params.page, params.page_size)
    return success(data=result, request_id=getattr(request.state, "request_id", ""))


@router.patch("/{user_id}")
async def update_user(
    user_id: uuid.UUID,
    data: UserUpdate,
    request: Request,
    _user: dict = Depends(require_permission("users", "update")),
    session: AsyncSession = Depends(get_mysql_session),
):
    service = UserService(session)
    updated = await service.update_user(user_id, data)
    return success(data=updated, request_id=getattr(request.state, "request_id", ""))


@router.patch("/{user_id}/role")
async def update_user_role(
    user_id: uuid.UUID,
    data: UserRoleUpdate,
    request: Request,
    _user: dict = Depends(require_permission("users", "change_role")),
    session: AsyncSession = Depends(get_mysql_session),
):
    service = UserService(session)
    updated = await service.update_role(user_id, data.role)
    return success(data=updated, request_id=getattr(request.state, "request_id", ""))


@router.delete("/{user_id}")
async def delete_user(
    user_id: uuid.UUID,
    request: Request,
    _user: dict = Depends(require_permission("users", "delete")),
    session: AsyncSession = Depends(get_mysql_session),
):
    service = UserService(session)
    await service.delete_user(user_id)
    return success(request_id=getattr(request.state, "request_id", ""))
