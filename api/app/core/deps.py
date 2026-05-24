from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer

from app.core.exceptions import ForbiddenException, UnauthorizedException
from app.core.security import TOKEN_TYPE_ACCESS, decode_token
from app.services.rbac import RBACService

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")


async def get_current_user(token: str = Depends(oauth2_scheme)) -> dict:
    payload = decode_token(token, expected_type=TOKEN_TYPE_ACCESS)
    user_id = payload.get("sub")
    if user_id is None:
        raise UnauthorizedException(message="Invalid token payload")
    return {"user_id": user_id, "role": payload.get("role", "viewer")}


def require_permission(resource: str, action: str):
    """Returns a dependency function (not Depends) — use as Depends(require_permission(...))."""

    async def _check(user: dict = Depends(get_current_user)) -> dict:
        rbac = RBACService()
        allowed = rbac.check_permission(user["role"], resource, action)
        if not allowed:
            raise ForbiddenException(message=f"No permission to {action} {resource}")
        return user

    return _check
