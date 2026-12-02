# Roadmap

## Phase 1 — Basic RAG

- Extract PDF pages and chunk text with stable page metadata.
- Generate local embeddings and index them in Chroma.
- Add semantic retrieval, provider integration, and grounded answers with citations.

## Phase 2 — Conversational RAG

- Persist conversations and support follow-up questions, query rewriting, document selection, and streaming.

## Phase 3 — Advanced RAG

- Add PostgreSQL with pgvector, BM25, hybrid search, and reciprocal rank fusion.
- Evaluate cross-encoder reranking, metadata filtering, and advanced chunking strategies.

## Phase 4 — Agentic RAG

- Introduce LangGraph for dynamic retrieval, grading, query decomposition, and Corrective RAG.
- Add tool calling, conditional execution, and bounded agent loops.

## Phase 5 — Production engineering

- Add authentication, document isolation, asynchronous indexing, rate limiting, and caching.
- Build RAG evaluation, integrate Langfuse observability, harden security, and deploy to the cloud.
