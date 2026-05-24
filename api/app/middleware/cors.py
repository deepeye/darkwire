from starlette.middleware.cors import CORSMiddleware

from app.core.config import get_settings


def add_cors_middleware(app) -> None:
    settings = get_settings()
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
