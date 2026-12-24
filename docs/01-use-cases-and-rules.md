# <span style="color:#58A6FF;">Mini RAG — Use Cases & Business Rules</span>

**Goal:** upload documents into a project, then ask questions answered only from those documents.

> **Lean scope:** authentication, chat history, streaming and extra file types are deferred.

## <span style="color:#3FB950;">Core business flow</span>
1. **Ingestion:** upload → extract text → split into chunks → embed → store.
2. **Answering:** embed the question → find the closest chunks → build a prompt → call the LLM → return answer and sources.

## <span style="color:#3FB950;">Use cases</span>

### <span style="color:#F0883E;">UC-01: Create Project</span>
* **Actor:** API client
* **Flow:** submit `name` → project is created → `201`.
* **Rules:** name is 1–100 characters and unique (`409`).

### <span style="color:#F0883E;">UC-02: Upload Document</span>
* **Preconditions:** project exists.
* **Flow:** send a file → validate → save to disk → create a document with status `UPLOADED` → `201`.
* **Rules:** PDF or TXT only (`415`), max 10 MB (`413`). The same content twice in one project is rejected (`409`, compared by SHA-256). The stored file name is generated, never taken from the user.

### <span style="color:#F0883E;">UC-03: Process Document</span>
* **Preconditions:** status is `UPLOADED` or `FAILED`.
* **Flow:** set `PROCESSING` → return `202` → in the background: extract, chunk (1000 characters, 150 overlap), embed in batches, save chunks → `READY`.
* **Rules:** chunks are saved in one transaction (all or nothing). No extractable text → `FAILED` with a reason. Processing a `PROCESSING` or `READY` document → `409`.

### <span style="color:#F0883E;">UC-04: List Documents and Check Status</span>
* **Flow:** list a project's documents with status, chunk count and error message.

### <span style="color:#F0883E;">UC-05: Search Chunks</span>
* **Flow:** submit `query` and `topK` → embed → return the closest chunks with scores.
* **Rules:** search only inside the given project and only `READY` documents. `topK` is 1–10, default 5. Use this to test retrieval before adding the LLM.

### <span style="color:#F0883E;">UC-06: Ask a Question</span>
* **Flow:** retrieve as in UC-05 → drop chunks below the minimum score → send question and context to the LLM → return answer and sources.
* **Rules:** question is 1–1000 characters. If no chunk passes the threshold, do not call the LLM; return "I don't know based on these documents." The answer must use only the context.

### <span style="color:#F0883E;">UC-07: Delete Document</span>
* **Flow:** delete the document, its chunks and its file → `204`.
* **Rules:** not allowed while `PROCESSING` (`409`).
