from collections.abc import AsyncGenerator

import pytest
from httpx import ASGITransport, AsyncClient

from app.core.config import get_settings
from app.core.security import create_access_token
from app.main import create_app


@pytest.fixture
async def client() -> AsyncGenerator[AsyncClient, None]:
    app = create_app()
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        yield ac


@pytest.fixture
def auth_headers() -> dict[str, str]:
    """Generate auth headers with a valid access token for a test user."""
    token = create_access_token(subject="00000000-0000-0000-0000-000000000001", role="admin")
    return {"Authorization": f"Bearer {token}"}


@pytest.fixture
def settings():
    return get_settings()
