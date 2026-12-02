# Architecture

PostgreSQL owns documents, conversations, messages and citations. The local filesystem holds original PDFs. Chroma will store derived vectors and metadata. A vector index can be rebuilt from source documents, so application records do not depend on Chroma identifiers as SQL foreign keys.

```mermaid
flowchart LR
  Browser["Next.js workspace"] --> API["FastAPI /api/v1"]
  API --> SQL[("PostgreSQL")]
  API -. Planned .-> Services["Document and chat services"]
  Services -.-> SQL
  Services -.-> Files[("Document files")]
  Services -. Planned .-> RAG["RAG pipeline"]
  RAG -.-> Chroma[("Chroma")]
  RAG -.-> LLM["LLM provider"]
```

## Planned ingestion

Page boundaries carry provenance through chunking. Record failure explicitly and define retry cleanup when ingestion is implemented.

```mermaid
flowchart LR
  Upload --> Validate --> Store --> Extract["Extract numbered pages"]
  Extract --> Chunk --> Embed --> Index --> Ready["Mark completed"]
  Extract --> Fail["Mark failed on processing error"]
  Index --> Fail
```

## Planned question answering

The vector store protocol accepts explicit document scopes and stores typed chunks. A pgvector implementation can replace Chroma behind that contract. A message-based LLM protocol can support hosted or local generation. Retrieval or grading can evolve without coupling API routes to a provider SDK.

```mermaid
flowchart LR
  Question --> Search["Retrieve scoped evidence"]
  Search --> Context["Build grounded prompt"]
  Context --> Generate["Generate answer"]
  Generate --> Cite["Validate citations against retrieved chunks"]
  Cite --> Save["Persist message and citations"]
```

## Database relationships

```mermaid
erDiagram
  CONVERSATION ||--o{ MESSAGE : contains
  CONVERSATION ||--o{ CONVERSATION_DOCUMENT : selects
  DOCUMENT ||--o{ CONVERSATION_DOCUMENT : links
  MESSAGE ||--o{ MESSAGE_CITATION : cites
  DOCUMENT ||--o{ MESSAGE_CITATION : supplies
```

SQL timestamps use timezone-aware columns. Postgres runs in UTC in Compose. The initial deployment has one API worker and one local writable Chroma directory. If indexing later needs durable retries or independently scaled workers, introduce a queue after defining job idempotency and recovery. Evaluate caching, streaming infrastructure, and orchestration when measured workload requires them.
