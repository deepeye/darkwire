import pytest
from httpx import AsyncClient

from app.core.security import create_access_token, create_refresh_token, decode_token, TOKEN_TYPE_ACCESS, TOKEN_TYPE_REFRESH


@pytest.mark.asyncio
async def test_health_endpoint(client: AsyncClient):
    response = await client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["code"] == 0
    assert "data" in data


@pytest.mark.asyncio
async def test_access_token_decode():
    token = create_access_token(subject="test-user-id")
    payload = decode_token(token, expected_type=TOKEN_TYPE_ACCESS)
    assert payload["sub"] == "test-user-id"
    assert payload["type"] == "access"


@pytest.mark.asyncio
async def test_refresh_token_decode():
    token = create_refresh_token(subject="test-user-id")
    payload = decode_token(token, expected_type=TOKEN_TYPE_REFRESH)
    assert payload["sub"] == "test-user-id"
    assert payload["type"] == "refresh"


@pytest.mark.asyncio
async def test_protected_endpoint_without_token(client: AsyncClient):
    response = await client.get("/api/v1/users/me")
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_protected_endpoint_with_token(client: AsyncClient, auth_headers: dict):
    # This will fail at the DB level in integration test if no DB is running,
    # but verifies the auth middleware is wired correctly
    response = await client.get("/api/v1/users/me", headers=auth_headers)
    # Either 200 (with DB) or 500 (without DB) — but not 401
    assert response.status_code != 401
