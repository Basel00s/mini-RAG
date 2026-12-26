# <span style="color:#58A6FF;">Mini RAG — Use Cases & Business Rules</span>

**Goal:** upload assets (files) into a project, extract and store their chunks in PostgreSQL, index those chunks into a vector store (`pgvector` or `Qdrant`), and answer questions grounded only in those documents.

> **Lean scope (deferred for now):** authentication, chat history, streaming, background job queues (BullMQ/Celery + Redis/RabbitMQ), Nginx, Prometheus/Grafana, and extra file types beyond PDF/TXT.

## <span style="color:#3FB950;">Core business flow</span>
1. **Phase 1 — Data & Chunk Ingestion (Videos 09–12, synchronous):** create project → upload asset → extract text → split into chunks → save chunks in PostgreSQL.
2. **Phase 2 — Indexing & Answering (after Checkpoint-1):** embed saved chunks → push vectors to vector store (`pgvector`) → embed question → retrieve closest chunks → build localized prompt (`en` / `ar`) → call LLM → return answer and sources.

## <span style="color:#3FB950;">Phase 1 Use Cases (Relational Postgres + TypeORM)</span>

### <span style="color:#F0883E;">UC-01: Create Project</span>
* **Actor:** API client
* **Flow:** submit `name` → project is created → `201`.
* **Rules:** name is 1–100 characters and unique (`409 PROJECT_EXISTS`).

### <span style="color:#F0883E;">UC-02: Upload Asset</span>
* **Preconditions:** project exists.
* **Flow:** send a file → validate → save to disk with generated filename → create an `assets` row with `asset_type: 'FILE'` and `status: 'UPLOADED'` → `201`.
* **Rules:** PDF or TXT only (`415`), max 10 MB (`413`). Duplicate content in the same project is rejected (`409 DUPLICATE_DOCUMENT`, compared by SHA-256).

### <span style="color:#F0883E;">UC-03: Process Asset (Extract, Split & Save Chunks)</span>
* **Preconditions:** project exists; target asset(s) exist on disk and in `assets`.
* **Flow:** accept optional `filename` / `assetId`, `chunk_size` (default `1000`), `over_lap` (default `150`), and `do_reset` (`0` or `1`). Runs synchronously for now: set `PROCESSING` → extract text → split into chunks → if `do_reset === 1`, delete existing chunks first → save all chunks in one database transaction → set `READY` → `200` (or `201`).
* **Rules:** all-or-nothing transaction per asset. No extractable text → mark `FAILED` with `error_message`. Reprocessing without `do_reset` does not duplicate existing `chunk_index` values.

### <span style="color:#F0883E;">UC-04: List Assets and Check Status</span>
* **Flow:** list a project's assets with `asset_type`, `status`, `chunkCount`, and `errorMessage`.

### <span style="color:#F0883E;">UC-05: Delete Asset</span>
* **Flow:** delete the asset row, its chunks (cascade), its vectors if indexed, and the file on disk → `204`.
* **Rules:** not allowed while `PROCESSING` (`409 INVALID_STATUS`).

## <span style="color:#3FB950;">Phase 2 Use Cases (Vector DB + LLM — After Checkpoint-1)</span>

### <span style="color:#F0883E;">UC-06: Index Chunks into Vector Store</span>
* **Preconditions:** project has saved rows in `chunks`.
* **Flow:** read project chunks from PostgreSQL in batches → generate embeddings via the configured LLM provider → push vectors into the vector store (`pgvector` first, swappable to `Qdrant` via provider interface). Supports `do_reset` to rebuild the project's vectors cleanly.

### <span style="color:#F0883E;">UC-07: Inspect Vector Index Info</span>
* **Flow:** return collection name, vector dimension, distance metric, and total indexed vector count for the project.

### <span style="color:#F0883E;">UC-08: Search Chunks (Semantic Retrieval)</span>
* **Flow:** submit `query` and `topK` → embed query → run cosine similarity search in the vector store → return closest chunks with similarity scores.
* **Rules:** scoped strictly to the given `projectId` and `READY` assets. `topK` is 1–10, default 5.

### <span style="color:#F0883E;">UC-09: Ask a Question</span>
* **Flow:** retrieve as in UC-08 → drop chunks below minimum score threshold → render localized system/user prompt (`en` or `ar` via template parser) → call configured LLM → return grounded answer and sources.
* **Rules:** question is 1–1000 characters. If no chunk passes the threshold, skip the LLM call and return a safe fallback answer. Answer must rely only on retrieved context.