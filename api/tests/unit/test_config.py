from app.core.config import AppEnv, Settings, get_settings


def test_settings_defaults():
    settings = Settings()
    assert settings.app_env == AppEnv.DEVELOPMENT
    assert settings.app_name == "backend-service"
    assert settings.api_v1_prefix == "/api/v1"


def test_settings_mysql_url():
    settings = Settings()
    assert "mysql+aiomysql://" in settings.mysql_url


def test_settings_postgresql_url():
    settings = Settings()
    assert "postgresql+asyncpg://" in settings.postgresql_url


def test_settings_secret_str():
    settings = Settings()
    assert isinstance(settings.jwt_secret_key, type(settings.mysql_password))


def test_get_settings_cached():
    s1 = get_settings()
    s2 = get_settings()
    assert s1 is s2
