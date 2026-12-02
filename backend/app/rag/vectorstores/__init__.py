from collections.abc import Sequence
from typing import Protocol
from uuid import UUID

from app.rag.types import Chunk, SearchHit


class VectorStore(Protocol):
    def upsert(self, chunks: Sequence[Chunk], embeddings: Sequence[Sequence[float]]) -> None: ...

    def search(
        self, embedding: Sequence[float], *, document_ids: Sequence[UUID], limit: int
    ) -> list[SearchHit]: ...

    def delete_document(self, document_id: UUID) -> None: ...
