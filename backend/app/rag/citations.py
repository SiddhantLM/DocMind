from collections.abc import Sequence

from app.rag.types import Citation, SearchHit


def resolve_citations(answer: str, hits: Sequence[SearchHit]) -> tuple[Citation, ...]:
    # TODO: Resolve source references against retrieved chunks and their page metadata.
    raise NotImplementedError(
        "Resolve source references against retrieved chunks and their page metadata."
    )
