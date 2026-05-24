import casbin

from app.core.config import BASE_DIR

_enforcer: casbin.Enforcer | None = None


class RBACService:
    """Wraps Casbin enforcer for RBAC permission checks."""

    def __init__(self) -> None:
        self._ensure_enforcer()

    def _ensure_enforcer(self) -> None:
        global _enforcer
        if _enforcer is None:
            model_path = BASE_DIR / "rbac_model.conf"
            policy_path = BASE_DIR / "rbac_policy.csv"
            _enforcer = casbin.Enforcer(str(model_path), str(policy_path))
        self._enforcer = _enforcer

    def check_permission(self, role: str, resource: str, action: str) -> bool:
        return self._enforcer.enforce(role, resource, action)

    def add_policy(self, role: str, resource: str, action: str) -> None:
        self._enforcer.add_policy(role, resource, action)

    def remove_policy(self, role: str, resource: str, action: str) -> None:
        self._enforcer.remove_policy(role, resource, action)

    def get_roles_for_user(self, user: str) -> list[str]:
        return self._enforcer.get_roles_for_user(user)

    def add_role_for_user(self, user: str, role: str) -> None:
        self._enforcer.add_role_for_user(user, role)
