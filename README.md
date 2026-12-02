# DocMind

DocMind is a local-first workspace for asking questions about documents. This repository provides the application shell, API and database foundation for building a document-grounded RAG pipeline incrementally.

## Prerequisites on Windows 11

- Python 3.12 with pip. Verify with `py -3.12 --version`. Install a Python 3.12 distribution from [Python.org](https://www.python.org/downloads/) if needed.
- Node.js 24 LTS with npm 11. Verify with `node --version` and `npm.cmd --version`. Install the LTS distribution from [Node.js](https://nodejs.org/en/download) if needed. The setup script uses npm 11 through npx when the bundled version is older.
- Git and VS Code. Run `git --version`. Install Git for Windows with `winget install --exact --id Git.Git` if needed.
- Docker Desktop with the WSL 2 backend for PostgreSQL and the full container stack. Follow [Docker’s Windows prerequisites](https://docs.docker.com/desktop/setup/install/windows-install/), run `winget install --exact --id Docker.DockerDesktop`, then launch Docker Desktop and verify with `docker compose version`.

## Run natively

From the workspace root in PowerShell:

```powershell
.\scripts\setup.ps1
.\scripts\dev.ps1
```

Setup creates the backend virtual environment, installs dependencies and copies environment templates where needed. Dev starts PostgreSQL using Compose, applies migrations, and runs both apps. For frontend and API liveness work without PostgreSQL, use `.\scripts\dev.ps1 -WithoutDatabase`. If a PostgreSQL server already exists, configure its URL in backend/.env and run `.\scripts\dev.ps1 -Database Existing` to migrate and start the apps. The VS Code tasks also support starting either app independently.

- Workspace at [localhost:3000](http://localhost:3000)
- Swagger UI at [localhost:8000/docs](http://localhost:8000/docs)
- Liveness at [localhost:8000/api/v1/health](http://localhost:8000/api/v1/health)
- Readiness at [localhost:8000/api/v1/health/ready](http://localhost:8000/api/v1/health/ready)

Readiness checks PostgreSQL connectivity and whether document and Chroma storage directories are writable. It returns HTTP 503 when a dependency is unavailable. The frontend status indicator uses liveness, so the shell works without a database. No API credentials or model weights are needed.

### Use an existing PostgreSQL server

Connect with `psql -U postgres -d postgres` or with your database administrator role. If the development role and database are absent, create them in that session.

```sql
CREATE ROLE docmind LOGIN;
\password docmind
CREATE DATABASE docmind OWNER docmind;
```

Set `DATABASE_URL` in `backend/.env` to the new database with your chosen password. URL-encode reserved characters in the password. Run `.\scripts\dev.ps1 -Database Existing`.

## Run with Docker

```powershell
docker compose config
docker compose up --build -d --wait
docker compose ps
docker compose logs -f
docker compose down
```

Compose publishes services on loopback and stores PostgreSQL, documents and vectors in named volumes. The backend applies migrations before starting. The frontend API URL is embedded at build time and must resolve from the browser. Rebuild the frontend when changing it.

## Environment variables

Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env.local` when configuring manually. Keep credentials in ignored environment files or a deployment secret store. Compose uses its own local database defaults.

| Variables | Purpose |
| --- | --- |
| `APP_NAME`, `APP_ENV`, `DEBUG`, `DOCMIND_DEBUG`, `LOG_LEVEL` | Service identity, environment, dev reload and app logging. Set DEBUG in backend/.env or DOCMIND_DEBUG in the process environment. |
| `API_V1_PREFIX`, `HOST`, `PORT` | Route prefix and server bind settings |
| `DATABASE_URL` | SQLAlchemy PostgreSQL URL using psycopg |
| `CORS_ORIGINS` | JSON array of allowed browser origins |
| `DOCUMENT_STORAGE_PATH`, `MAX_UPLOAD_SIZE_MB` | Local storage and future upload limit |
| `VECTOR_STORE_PROVIDER`, `CHROMA_PERSIST_DIRECTORY`, `CHROMA_COLLECTION_NAME` | Vector backend and storage configuration |
| `EMBEDDING_PROVIDER`, `EMBEDDING_MODEL`, `EMBEDDING_DIMENSIONS` | Reserved for local embeddings |
| `CHUNK_SIZE`, `CHUNK_OVERLAP`, `RETRIEVAL_TOP_K` | Reserved for chunking and retrieval |
| `LLM_PROVIDER`, `LLM_MODEL`, `LLM_API_KEY`, `LLM_BASE_URL`, `LLM_TEMPERATURE`, `LLM_MAX_TOKENS` | Reserved for a future generation provider |
| `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_APP_NAME` | Browser API base URL and product name |

## Migrations and quality checks

```powershell
Push-Location backend
.\.venv\Scripts\Activate.ps1
python -m alembic upgrade head
python -m alembic current
python -m alembic revision --autogenerate -m "Describe the change"
python -m ruff check .
python -m ruff format --check .
Pop-Location

.\scripts\test.ps1
Push-Location frontend
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd run start
Pop-Location
```

Use `python -m alembic upgrade head --sql` to inspect migration SQL without a database. Run the production server on a free port or stop the development server first.

## Architecture and repository

- `backend/` uses FastAPI, Pydantic Settings, SQLAlchemy, psycopg and Alembic. PostgreSQL owns application records. The RAG boundaries reserve PyMuPDF for PDF text, LangChain Text Splitters for chunking, Sentence Transformers with MiniLM and NumPy for embeddings, and Chroma for local vector persistence. LangChain Core supplies provider-neutral message types.
- `frontend/` uses Next.js App Router, React, TypeScript, Tailwind, shadcn/ui and Lucide. TanStack Query manages health polling, Axios handles HTTP, Zod validates responses, and React Markdown renders assistant messages.
- `scripts/`, `.vscode/` and `.github/workflows/` contain PowerShell automation, debugging and CI. Ruff and Pytest cover Python quality. ESLint, Prettier and Vitest support the frontend.
- `docs/` contains [architecture](docs/architecture.md), the [roadmap](docs/roadmap.md) and [RAG concepts](docs/rag-concepts.md).

## Current scope

The root endpoint, API liveness and readiness, Swagger, database schema and frontend shell are implemented. Upload, document CRUD, chat and conversation endpoints return HTTP 501. The shell displays real API failures and empty states. Extraction, chunking, embedding, indexing, retrieval, generation and citation resolution remain explicit placeholders. Authentication, tenant isolation and hosted deployment are future work.

## Troubleshooting

- **PowerShell blocks activation.** Use `backend/.venv/Scripts/python.exe` directly or run the scripts with a process-scoped execution policy that permits local scripts.
- **API unavailable in the browser.** Confirm liveness, check `NEXT_PUBLIC_API_BASE_URL` and ensure your frontend origin is in `CORS_ORIGINS`. Restart dev after editing environment files.
- **Readiness returns 503.** Check the database service and the two storage dependency flags. Confirm the backend process can write to each directory.
- **Port is busy.** Stop the conflicting process or update the application port, public API URL and allowed browser origin as needed.
- **Docker commands fail.** Confirm Docker Desktop is running and `docker compose version` works from a fresh terminal.
