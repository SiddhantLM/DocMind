from fastapi import APIRouter

from app.core.exceptions import not_implemented

router = APIRouter(prefix="/chat", tags=["chat"])


@router.post("", status_code=501)
def chat() -> None:
    raise not_implemented()
