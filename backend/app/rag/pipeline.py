from collections.abc import Sequence
from uuid import UUID

from app.rag.generation import LLMProvider
from app.rag.types import Answer
from app.rag.vectorstores import VectorStore


def answer_question(
    question: str, document_ids: Sequence[UUID], store: VectorStore, provider: LLMProvider
) -> Answer:
    # TODO: Orchestrate retrieval, context construction, generation and citation resolution.
    raise NotImplementedError(
        "Orchestrate retrieval, context construction, generation and citation resolution."
    )
