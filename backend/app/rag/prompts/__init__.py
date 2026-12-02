from collections.abc import Sequence

from langchain_core.messages import BaseMessage

from app.rag.types import SearchHit


def build_messages(question: str, hits: Sequence[SearchHit]) -> list[BaseMessage]:
    # TODO: Build grounded messages with stable source references.
    raise NotImplementedError("Build grounded messages with stable source references.")
