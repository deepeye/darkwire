from fastapi import APIRouter, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_current_user
from app.core.responses import success
from app.db.mysql import get_mysql_session
from app.schemas.auth import LoginRequest, RefreshRequest, RegisterRequest
from app.services.auth import AuthService

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register")
async def register(data: RegisterRequest, request: Request, session: AsyncSession = Depends(get_mysql_session)):
    service = AuthService(session)
    tokens = await service.register(data)
    return success(data=tokens.model_dump(), request_id=getattr(request.state, "request_id", ""))


@router.post("/login")
async def login(data: LoginRequest, request: Request, session: AsyncSession = Depends(get_mysql_session)):
    service = AuthService(session)
    tokens = await service.login(data)
    return success(data=tokens.model_dump(), request_id=getattr(request.state, "request_id", ""))


@router.post("/refresh")
async def refresh(data: RefreshRequest, request: Request, session: AsyncSession = Depends(get_mysql_session)):
    service = AuthService(session)
    tokens = await service.refresh(data.refresh_token)
    return success(data=tokens.model_dump(), request_id=getattr(request.state, "request_id", ""))


@router.post("/logout")
async def logout(request: Request, user: dict = Depends(get_current_user)):
    # Token invalidation would be handled via Redis blocklist in production
    return success(data={"message": "Logged out"}, request_id=getattr(request.state, "request_id", ""))
