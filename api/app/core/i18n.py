import gettext

from fastapi import Request

from app.core.config import BASE_DIR

_TRANSLATIONS: dict[str, gettext.GNUTranslations] = {}
_DEFAULT_DOMAIN = "messages"
_DEFAULT_LOCALE = "en"


def init_i18n() -> None:
    """Load translations from locales/ directory. Call once at startup."""
    from pathlib import Path

    locales_dir = Path(BASE_DIR) / "locales"
    if not locales_dir.exists():
        return

    for locale_path in locales_dir.iterdir():
        if locale_path.is_dir():
            lang = locale_path.name
            try:
                translation = gettext.translation(_DEFAULT_DOMAIN, localedir=str(locales_dir), languages=[lang])
                _TRANSLATIONS[lang] = translation
            except FileNotFoundError:
                pass


def get_locale(request: Request) -> str:
    """Resolve locale from Accept-Language header."""
    accept_language = request.headers.get("Accept-Language", _DEFAULT_LOCALE)
    lang = accept_language.split(",")[0].split("-")[0].strip().lower()
    return lang if lang in _TRANSLATIONS else _DEFAULT_LOCALE


def t(request: Request, message: str) -> str:
    """Translate a message based on request's Accept-Language."""
    lang = get_locale(request)
    if lang in _TRANSLATIONS:
        return _TRANSLATIONS[lang].gettext(message)
    return message
