import pytest
from pydantic import ValidationError

from app.core.config import Settings


def test_environment_configuration(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("APP_NAME", "Test name")
    monkeypatch.setenv("CORS_ORIGINS", '["https://example.test"]')
    monkeypatch.setenv("LLM_API_KEY", "test-only-secret")
    monkeypatch.setenv("DEBUG", "release")
    settings = Settings(_env_file=None)
    assert settings.debug is False
    monkeypatch.setenv("DOCMIND_DEBUG", "true")
    assert Settings(_env_file=None).debug is True
    assert settings.app_name == "Test name"
    assert settings.cors_origins == ["https://example.test"]
    assert "test-only-secret" not in repr(settings)
    with pytest.raises(ValidationError, match="CHUNK_OVERLAP"):
        Settings(_env_file=None, chunk_size=10, chunk_overlap=10)
