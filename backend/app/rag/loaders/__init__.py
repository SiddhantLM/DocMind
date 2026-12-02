from pathlib import Path

from app.rag.types import Page


def load_pdf(path: Path) -> list[Page]:
    # TODO: Open a PDF with PyMuPDF and extract page-level text.
    raise NotImplementedError("Open a PDF with PyMuPDF and extract page-level text.")
