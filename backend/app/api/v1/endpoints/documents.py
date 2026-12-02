from fastapi import APIRouter

from app.core.exceptions import not_implemented

router = APIRouter(prefix="/documents", tags=["documents"])


@router.post("/upload", status_code=501)
def upload_document() -> None:
    raise not_implemented()


@router.get("", status_code=501)
def list_documents() -> None:
    raise not_implemented()


@router.get("/{id}", status_code=501)
def get_document(id: str) -> None:
    raise not_implemented()


@router.delete("/{id}", status_code=501)
def delete_document(id: str) -> None:
    raise not_implemented()


@router.get("/{id}/status", status_code=501)
def get_document_status(id: str) -> None:
    raise not_implemented()
