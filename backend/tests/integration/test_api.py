from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.exc import OperationalError

from app.core.config import Settings
from app.main import create_app


@pytest.fixture
def client(tmp_path: Path):
    app = create_app(
        Settings(
            _env_file=None,
            document_storage_path=tmp_path / "documents",
            chroma_persist_directory=tmp_path / "chroma",
        )
    )
    with TestClient(app) as test_client:
        yield test_client


def test_liveness_and_openapi(client: TestClient) -> None:
    assert client.get("/").json() == {"name": "DocMind", "status": "ok"}
    assert client.get("/api/v1/health").json() == {"status": "ok"}
    assert client.get("/docs").status_code == 200
    assert "/api/v1/health/ready" in client.get("/openapi.json").json()["paths"]


def test_readiness_handles_database_failure(client: TestClient, monkeypatch) -> None:
    def unavailable():
        raise OperationalError(None, None, RuntimeError("test internal detail"))

    monkeypatch.setattr(client.app.state.engine, "connect", unavailable)
    response = client.get("/api/v1/health/ready")
    assert response.status_code == 503
    assert response.json() == {
        "status": "unavailable",
        "dependencies": {
            "postgresql": False,
            "document_storage": True,
            "chroma_storage": True,
        },
    }


@pytest.mark.parametrize(
    ("method", "path"),
    [
        ("POST", "documents/upload"),
        ("GET", "documents"),
        ("GET", "documents/example"),
        ("DELETE", "documents/example"),
        ("GET", "documents/example/status"),
        ("POST", "chat"),
        ("POST", "conversations"),
        ("GET", "conversations/example"),
    ],
)
def test_placeholder_operations_return_501(client: TestClient, method: str, path: str) -> None:
    response = client.request(method, f"/api/v1/{path}")
    assert response.status_code == 501
    assert response.json()["detail"] == "This operation is not implemented yet."
