from fastapi import APIRouter

from app.core.exceptions import not_implemented

router = APIRouter(prefix="/conversations", tags=["conversations"])


@router.post("", status_code=501)
def create_conversation() -> None:
    raise not_implemented()


@router.get("/{id}", status_code=501)
def get_conversation(id: str) -> None:
    raise not_implemented()
