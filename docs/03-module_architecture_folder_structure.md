# <span style="color:#58A6FF;">Mini RAG — Module Architecture & Folder Structure (NestJS)</span>

**Goal:** keep the codebase small and easy to navigate while maintaining clean module boundaries so this project can serve as a reusable blueprint for future RAG systems.

## <span style="color:#3FB950;">Architecture Overview</span>

The application is structured as a **modular monolith** in NestJS, split into three layers:

1. **Feature Modules** (`projects`, `documents`, `rag`) — own the HTTP endpoints, DTO validation, and domain workflows.
2. **Infrastructure Modules** (`database`, `ai`) — wrap external dependencies (PostgreSQL + `pgvector`, embedding/LLM providers) behind clean services so they can be swapped without touching business logic.
3. **Cross-Cutting Folders** (`config`, `common`) — handle environment validation, global error formatting, and shared utilities.

### <span style="color:#F0883E;">Module Dependency Flow</span>

```text
                       AppModule
             ┌─────────────┼─────────────┐
             ▼             ▼             ▼
      ProjectsModule DocumentsModule  RagModule
             │             │             │
             └──────┬──────┴──────┬──────┘
                    ▼             ▼
             DatabaseModule    AiModule
               (@Global)
```

* `ProjectsModule` depends only on `DatabaseModule`.
* `DocumentsModule` and `RagModule` both depend on `DatabaseModule` and `AiModule`, while staying decoupled from each other.
* `AppModule` stays thin—it only wires modules, global config, and global pipes/filters.

## <span style="color:#3FB950;">Module Responsibilities</span>

### <span style="color:#F0883E;">1. `projects` (Feature)</span>
* **Endpoints:** `POST /projects`, `GET /projects`
* **Responsibilities:** project creation, unique name enforcement (`409 PROJECT_EXISTS`), and listing projects.

### <span style="color:#F0883E;">2. `documents` (Feature — Ingestion Pipeline)</span>
* **Endpoints:** `POST /projects/:projectId/documents`, `POST /documents/:documentId/process`, `GET /projects/:projectId/documents`, `DELETE /documents/:documentId`
* **Responsibilities:**
  * File upload validation (PDF/TXT only, max 10 MB) and SHA-256 deduplication per project.
  * Internal pipeline services kept modular inside the feature:
    * `storage.service.ts` — saves/deletes generated file names on local disk (easy to swap for S3 later).
    * `extractor.service.ts` — extracts text and page numbers from PDF/TXT files.
    * `chunker.service.ts` — splits extracted text into 1000-char chunks with 150-char overlap.
  * Triggers background processing (`202 Accepted`), embeds chunks in batches via `AiModule`, and saves all chunks in a single DB transaction.

### <span style="color:#F0883E;">3. `rag` (Feature — Answering Pipeline)</span>
* **Endpoints:** `POST /projects/:projectId/search`, `POST /projects/:projectId/ask`
* **Responsibilities:**
  * Embeds incoming queries via `AiModule`.
  * Performs `pgvector` similarity search scoped to `projectId` and `READY` documents only.
  * Filters chunks by minimum score threshold, builds the grounded prompt, and calls the LLM (or returns the fallback message if no chunks pass).

### <span style="color:#F0883E;">4. `ai` (Infrastructure)</span>
* **Responsibilities:** wraps the AI provider SDK (OpenAI, Gemini, etc.) behind `EmbeddingService` and `LlmService`, and normalizes upstream failures into `502 AI_PROVIDER_ERROR`.

### <span style="color:#F0883E;">5. `database` (Global Infrastructure)</span>
* **Responsibilities:** manages the PostgreSQL + `pgvector` connection, ORM client lifecycle, and transaction helpers.

## <span style="color:#3FB950;">Folder Structure</span>

```text
mini-rag/
├── docs/
│   ├── 01-use-cases-and-rules.md
│   ├── 02-rest_api_contract.md
│   ├── 03-module_architecture_folder_structure.md
│   └── erd&schema/
├── uploads/
│   └── .gitkeep
├── src/
│   ├── main.ts                         # Global prefix (/api/v1), ValidationPipe, ExceptionFilter
│   ├── app.module.ts                   # Root module wiring
│   │
│   ├── config/
│   │   └── env.validation.ts           # @nestjs/config schema validation
│   │
│   ├── common/
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts # Enforces { statusCode, code, message } envelope
│   │   ├── pipes/
│   │   │   └── validation.pipe.ts       # Formats DTO errors as 400 VALIDATION_ERROR
│   │   └── constants/
│   │       └── error-codes.ts           # PROJECT_EXISTS, DUPLICATE_DOCUMENT, INVALID_STATUS, etc.
│   │
│   ├── database/
│   │   ├── database.module.ts
│   │   └── database.service.ts          # ORM / pgvector client
│   │
│   ├── ai/
│   │   ├── ai.module.ts
│   │   ├── embedding.service.ts         # Batch & single query embeddings
│   │   └── llm.service.ts               # Grounded Q&A generation
│   │
│   ├── projects/
│   │   ├── projects.module.ts
│   │   ├── projects.controller.ts
│   │   ├── projects.service.ts
│   │   └── dto/
│   │       └── create-project.dto.ts
│   │
│   ├── documents/
│   │   ├── documents.module.ts
│   │   ├── documents.controller.ts
│   │   ├── documents.service.ts         # Orchestrates upload, status, process, delete
│   │   ├── services/
│   │   │   ├── storage.service.ts       # Disk I/O + SHA-256 hashing
│   │   │   ├── extractor.service.ts     # PDF (with pages) & TXT extraction
│   │   │   └── chunker.service.ts       # 1000 chars / 150 overlap splitting
│   │   └── dto/
│   │       └── document-response.dto.ts
│   │
│   └── rag/
│       ├── rag.module.ts
│       ├── rag.controller.ts
│       ├── rag.service.ts               # Vector search + threshold check + prompt building
│       └── dto/
│           ├── search.dto.ts
│           └── ask.dto.ts
│
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

## <span style="color:#3FB950;">Blueprint Extensibility Rules</span>

* **Swapping AI Providers:** only modify `src/ai/`—never import an AI SDK directly inside `documents/` or `rag/`.
* **Swapping File Storage (Disk → S3/R2):** only replace the implementation inside `src/documents/services/storage.service.ts`.
* **Upgrading Background Jobs:** when moving from local async processing to a queue, introduce `@nestjs/bullmq` inside `DocumentsModule` without changing the controller contract (`202 Accepted`).
* **Adding Future Features:** `auth`, `chat-history`, or `streaming` can be added as standalone feature modules without rewriting the core ingestion or retrieval pipelines.