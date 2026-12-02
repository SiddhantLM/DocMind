import logging

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import JSONResponse

logger = logging.getLogger(__name__)


def not_implemented() -> HTTPException:
    return HTTPException(501, "This operation is not implemented yet.")


def register_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(Exception)
    async def unexpected_error(request: Request, error: Exception) -> JSONResponse:
        logger.error("Unhandled request error", exc_info=error)
        return JSONResponse(status_code=500, content={"detail": "Internal server error"})
