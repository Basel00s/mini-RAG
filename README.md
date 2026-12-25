# Mini RAG

Mini RAG is a NestJS modular monolith for uploading documents, processing them into searchable chunks, and grounding AI answers in project documents.

## Architecture

- `projects` owns project operations.
- `documents` owns file upload and document ingestion.
- `rag` owns search and grounded question answering.
- `ai` wraps embedding and language-model providers.
- `common` contains shared pipes and validation behavior.
- `config` contains application data-source configuration.

HTTP concerns stay in controllers; business logic and health reporting stay in services.

## Requirements

- Node.js 24 or a compatible supported Node.js release
- npm
- PostgreSQL with `pgvector` for the complete RAG implementation
- AI provider credentials when provider integration is implemented

## Setup

```bash
npm install
```

Create a `.env` file:

```env
PORT=3000
APP_NAME=Mini RAG
APP_VERSION=1.0.0
```

## Running

```bash
npm run start
npm run start:dev
npm run start:prod
```

The default server URL is `http://localhost:3000`.

## Health endpoints

| Service | Base route | Explicit health route | Response |
|---|---|---|---|
| Projects | `GET /projects` | `GET /projects/health` | `{ "status": "ok", "service": "projects" }` |
| Documents | `GET /documents` | `GET /documents/health` | `{ "status": "ok", "service": "documents" }` |
| RAG | `GET /rag` | `GET /rag/health` | `{ "status": "ok", "service": "rag" }` |
| AI | `GET /ai` | `GET /ai/health` | `{ "status": "ok", "service": "ai" }` |

## Document upload

```bash
curl -F "file=@lecture.pdf" http://localhost:3000/documents/upload/<projectId>
```

Supported MIME types are plain text, PDF, JPEG, and PNG. Files are written under `uploads/<projectId>/` with generated UUID filenames.

## Tests and build

```bash
npm test
npm run test:e2e
npm run test:cov
npm run build
npm run lint
npm run format
```

## Project status

Implemented:

- NestJS module structure
- Project, document, RAG, and AI health endpoints
- Config-backed application information
- Multipart file upload by project ID
- File-size and file-type validation

Planned:

- Project CRUD
- Document listing and deletion
- Document extraction and chunking
- Embedding storage with PostgreSQL and `pgvector`
- Semantic search and grounded LLM answers
- Background processing and status tracking

## Design documents

- [`docs/01-use-cases-and-rules.md`](docs/01-use-cases-and-rules.md)
- [`docs/02-rest_api_contract.md`](docs/02-rest_api_contract.md)
- [`docs/03-module_architecture_folder_structure.md`](docs/03-module_architecture_folder_structure.md)

