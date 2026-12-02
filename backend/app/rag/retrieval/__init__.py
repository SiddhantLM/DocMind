from collections.abc import Sequence
from uuid import UUID

from app.rag.types import SearchHit
from app.rag.vectorstores import VectorStore


def retrieve(
    question: str, store: VectorStore, document_ids: Sequence[UUID], limit: int
) -> list[SearchHit]:
    # TODO: Embed the query and search only the selected documents.
    raise NotImplementedError("Embed the query and search only the selected documents.")
