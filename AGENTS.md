# DocMind agent instructions

- Help the user learn AI engineering and production software development. Explain important architectural decisions and explain the AI concepts behind new RAG components.
- Prefer simple, maintainable implementations. Preserve the existing architecture unless a change is justified.
- Implement future roadmap phases only with explicit approval. Distinguish working functionality from placeholders.
- Add dependencies only for a clear purpose. Use Python type hints and appropriate TypeScript types.
- Write meaningful tests that exercise behavior. Never fabricate evaluation metrics.
- Keep secrets out of source control, logs, and responses.
- Build RAG stages manually before introducing high-level framework abstractions.
