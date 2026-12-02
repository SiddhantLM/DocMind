from collections.abc import Sequence
from typing import Protocol

from langchain_core.messages import BaseMessage


class LLMProvider(Protocol):
    def generate(self, messages: Sequence[BaseMessage]) -> str: ...
