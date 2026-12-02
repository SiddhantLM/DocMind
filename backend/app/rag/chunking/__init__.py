from collections.abc import Sequence
from uuid import UUID

from app.rag.types import Chunk, Page


def split_pages(pages: Sequence[Page], document_id: UUID, filename: str) -> list[Chunk]:
    # TODO: Split within page boundaries and assign stable chunk identifiers.
    raise NotImplementedError("Split within page boundaries and assign stable chunk identifiers.")
