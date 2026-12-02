# RAG concepts

Retrieval-augmented generation gathers evidence before asking a model to answer. Ingestion converts a document into searchable chunks. Retrieval ranks chunks for a question. Generation consumes a limited selection of evidence and can cite the chunks used.

- **Extraction** preserves the original page number. Scanned PDFs may yield no text and require a later OCR workflow.
- **Chunking** balances local context and retrieval precision. Overlap can preserve sentences across boundaries at the cost of duplicate evidence.
- **Embeddings** map text to numeric representations. Index and query with the same model and dimensions. Reindex when either changes.
- **Similarity search** ranks candidates by a vector metric. Measure whether expected evidence is retrieved before tuning the answer prompt.
- **Citations** connect claims to stored chunk IDs, page numbers and excerpts. Validate citations against retrieved evidence.
- **Corrective RAG** assesses the evidence and can revise retrieval or abstain when the evidence is insufficient.
- **Agentic RAG** allows bounded choices about tools and retrieval. Apply time and step budgets and evaluate trace behavior.

Start with page-level PDF extraction. Use a small PDF fixture with known page text and a blank or image-only page. This establishes provenance and behavior for missing text before chunking.
