from enum import StrEnum
from functools import lru_cache
from pathlib import Path
from urllib.parse import quote_plus

from pydantic import Field, SecretStr, computed_field
from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parent.parent.parent


class AppEnv(StrEnum):
    DEVELOPMENT = "development"
    TESTING = "testing"
    PRODUCTION = "production"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=str(BASE_DIR / ".env.development"),
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    # Application
    app_env: AppEnv = AppEnv.DEVELOPMENT
    app_name: str = "backend-service"
    debug: bool = False
    api_v1_prefix: str = "/api/v1"

    # MySQL
    mysql_host: str = "localhost"
    mysql_port: int = 3306
    mysql_user: str = "root"
    mysql_password: SecretStr = SecretStr("root")
    mysql_database: str = "backend_service"
    mysql_pool_size: int = 10
    mysql_max_overflow: int = 20

    @computed_field
    @property
    def mysql_url(self) -> str:
        pwd = quote_plus(self.mysql_password.get_secret_value())
        user = quote_plus(self.mysql_user)
        return f"mysql+aiomysql://{user}:{pwd}@{self.mysql_host}:{self.mysql_port}/{self.mysql_database}"

    # PostgreSQL
    postgresql_host: str = "localhost"
    postgresql_port: int = 5432
    postgresql_user: str = "postgres"
    postgresql_password: SecretStr = SecretStr("postgres")
    postgresql_database: str = "backend_service"
    postgresql_pool_size: int = 10
    postgresql_max_overflow: int = 20

    @computed_field
    @property
    def postgresql_url(self) -> str:
        pwd = quote_plus(self.postgresql_password.get_secret_value())
        user = quote_plus(self.postgresql_user)
        return f"postgresql+asyncpg://{user}:{pwd}@{self.postgresql_host}:{self.postgresql_port}/{self.postgresql_database}"

    # Redis
    redis_url: str = "redis://localhost:6379/0"

    # MongoDB
    mongodb_url: str = "mongodb://localhost:27017"
    mongodb_database: str = "backend_service"

    # Elasticsearch
    elasticsearch_url: str = "http://localhost:9200"

    # Milvus
    milvus_host: str = "localhost"
    milvus_port: int = 19530

    # JWT Auth
    jwt_secret_key: SecretStr = SecretStr("change-me")
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    refresh_token_expire_days: int = 7

    # Celery
    celery_broker_url: str = "redis://localhost:6379/1"
    celery_result_backend: str = "redis://localhost:6379/2"

    # Storage
    storage_type: str = "local"  # "local" or "s3"
    local_upload_dir: str = "./uploads"
    s3_bucket: str = ""
    s3_region: str = ""

    # CORS
    cors_origins: list[str] = Field(default_factory=lambda: ["http://localhost:3000", "http://localhost:8000"])

    # Rate Limiting
    rate_limit_default: str = "100/minute"


@lru_cache
def get_settings() -> Settings:
    return Settings()
