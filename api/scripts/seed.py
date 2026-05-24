"""Seed the database with demo data."""
import asyncio

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.security import hash_password
from app.db.mysql import get_mysql_session, init_mysql
from app.models.user import User, UserRole
from app.repositories.user import UserRepo


async def seed() -> None:
    settings = get_settings()
    init_mysql(settings)

    async for session in get_mysql_session():
        repo = UserRepo(session)
        existing = await repo.get_by_username("admin")
        if existing:
            print("Admin user already exists, skipping seed.")
            return

        hashed = hash_password("admin123")
        user = User(
            username="admin",
            email="admin@example.com",
            hashed_password=hashed,
            role=UserRole.admin,
            is_active=True,
        )
        session.add(user)
        await session.commit()
        print("Seeded admin user: admin / admin123")


if __name__ == "__main__":
    asyncio.run(seed())
