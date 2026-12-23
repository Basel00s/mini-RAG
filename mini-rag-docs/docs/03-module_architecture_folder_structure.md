# <span style="color:#58A6FF;">Mini RAG — Architecture & Folder Structure</span>

| Feature | Controller | Service | Entity |
|---|---|---|---|
| Projects | `projects.py` | `project_service.py` | `Project` |
| Documents | `documents.py` | `document_service.py`, `ingestion_service.py` | `Document`, `Chunk` |
| Query | `query.py` | `retrieval_service.py`, `answer_service.py` | none |
| AI provider | none | `llm_client.py` (embed and generate) | none |

```text
src/
├── main.py            # app, routers under /api/v1, error handlers
├── core/              # config.py, errors.py
├── controllers/       # projects.py, documents.py, query.py
├── services/          # the services above
├── dto/               # Pydantic request and response models
├── entities/          # SQLAlchemy models
└── database/          # engine, session dependency
assets/uploads/        # uploaded files (gitignored)
tests/
```

## <span style="color:#3FB950;">Dependency rules</span>
* `controllers → services → entities/database`, never the other way.
* Only `llm_client.py` talks to OpenAI, so the provider is easy to swap or fake in tests.
* `answer_service` uses `retrieval_service`, not the reverse.
* Services raise domain errors; one handler in `main.py` turns them into the error envelope.

## <span style="color:#3FB950;">Stack</span>
FastAPI, PostgreSQL + pgvector, SQLAlchemy with psycopg, LangChain text splitters, pypdf, OpenAI.

We use our own tables, so `langchain-postgres` (which creates its own) is not needed.
