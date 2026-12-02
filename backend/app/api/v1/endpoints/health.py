from tempfile import TemporaryFile

from fastapi import APIRouter, Request, Response
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.api.dependencies import EngineDep
from app.schemas.health import Health, Readiness

router = APIRouter(tags=["health"])


@router.get("/health")
def health() -> Health:
    return Health()


@router.get("/health/ready", responses={503: {"model": Readiness}})
def readiness(engine: EngineDep, request: Request, response: Response) -> Readiness:
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        database = True
    except SQLAlchemyError:
        database = False

    settings = request.app.state.settings
    dependencies = {"postgresql": database}
    for name, directory in (
        ("document_storage", settings.document_storage_path),
        ("chroma_storage", settings.chroma_persist_directory),
    ):
        try:
            with TemporaryFile(dir=directory):
                dependencies[name] = True
        except OSError:
            dependencies[name] = False

    if all(dependencies.values()):
        return Readiness(status="ready", dependencies=dependencies)
    response.status_code = 503
    return Readiness(status="unavailable", dependencies=dependencies)
