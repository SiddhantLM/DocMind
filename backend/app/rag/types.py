from dataclasses import dataclass, field
from uuid import UUID


@dataclass(frozen=True)
class Page:
    number: int
    text: str


@dataclass(frozen=True)
class Chunk:
    id: str
    document_id: UUID
    filename: str
    page_number: int
    index: int
    text: str
    metadata: dict[str, str | int | float | bool] = field(default_factory=dict)


@dataclass(frozen=True)
class SearchHit:
    chunk: Chunk
    score: float


@dataclass(frozen=True)
class Citation:
    document_id: UUID
    chunk_id: str
    page_number: int
    excerpt: str


@dataclass(frozen=True)
class Answer:
    text: str
    citations: tuple[Citation, ...]
