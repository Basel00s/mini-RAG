# Mini RAG

Mini RAG is a Retrieval-Augmented Generation (RAG) project that combines Python document processing, vector search, a PostgreSQL database, and an LLM provider.

> **Repository status:** the Python dependency manifest and project configuration are set up. Application source code, the API entry point, database setup, and model integration are implemented in later stages.

## How the RAG process works

The completed workflow will follow these steps:

1. Start the application and load configuration from `.env`.
2. Upload or place source documents in the application.
3. Extract text from each document with `pypdf` or another supported parser.
4. Split extracted text into smaller chunks.
5. Generate embeddings for every chunk.
6. Store the text chunks and embeddings in PostgreSQL using `pgvector`.
7. Convert a user's question into an embedding.
8. Search the vector store for the most relevant chunks.
9. Send the question and retrieved context to the language model.
10. Return the generated answer and, if implemented, source references.

## Current project structure

- `requirements.txt` - Python dependencies.
- `.env.example` - safe environment-variable template.
- `.env` - local configuration; ignored by Git and must contain no committed secrets.
- `.gitignore` - generated files, local environments, logs, and secrets excluded from Git.
- `assets/` - location for project assets and sample documents.
- `README.md` - setup and usage documentation.

## Prerequisites

- Python 3.10 or newer
- `pip`
- PostgreSQL with the `pgvector` extension, once database integration is implemented
- An OpenAI API key, if OpenAI is used for embeddings or answer generation

Optional:

- Docker and Docker Compose
- An IDE or terminal with virtual-environment support

## Complete setup from the beginning

### 1. Clone the repository

```bash
git clone https://github.com/Basel00s/mini-RAG.git
cd mini-RAG
```

### 2. Create a virtual environment

Linux or macOS:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Windows PowerShell:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

The virtual environment isolates this project's Python packages from system packages.

### 3. Upgrade `pip` and install dependencies

```bash
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

Run the install command again whenever `requirements.txt` changes:

```bash
python -m pip install -r requirements.txt
```

### 4. Verify multipart support

The dependencies include `python-multipart`, which FastAPI uses to process file uploads:

```bash
python -m pip show python-multipart
```

### 5. Create the local environment file

Linux or macOS:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Never commit `.env`.

### 6. Configure environment variables

Edit `.env` and set values appropriate for the local environment:

| Variable | Purpose | Example |
| --- | --- | --- |
| `APP_NAME` | Application name | `mini-RAG` |
| `APP_VERSION` | Application version | `1.0.0` |
| `APP_ENV` | Runtime environment | `development` |
| `APP_HOST` | Host on which the application listens | `127.0.0.1` |
| `APP_PORT` | Port on which the application listens | `8000` |
| `OPENAI_API_KEY` | Authentication key for OpenAI | `replace-with-your-key` |

Keep `.env.example` free of real credentials. Database variables can be added here when PostgreSQL configuration is implemented.

## Running the project

No application entry point exists yet, so the project cannot run a complete API at this stage.

After the FastAPI entry point is added, the expected run process is:

1. Activate the virtual environment.
2. Confirm `.env` contains valid settings.
3. Start PostgreSQL and enable `pgvector`.
4. Start the application.

If the entry point is `main.py`:

```bash
python main.py
```

If the FastAPI entry point is `app/main.py`, a typical start command is:

```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The final command depends on the entry module created by the application. Once started, the API will normally be available at `http://127.0.0.1:8000`.

## Document ingestion process

1. Add a document to `assets/` or upload it through the API.
2. Read the file and extract its text.
3. Split the text into overlapping chunks.
4. Generate an embedding for every chunk.
5. Save the chunks and embeddings in PostgreSQL.
6. Keep document metadata so answers can reference their source.

## Question-answering process

1. Receive a question from the user.
2. Convert the question into an embedding.
3. Search for the closest matching document chunks.
4. Limit the result set to the most relevant chunks.
5. Combine the question and retrieved chunks into a prompt.
6. Send the prompt to the language model.
7. Return the generated answer.

If PostgreSQL or the model provider is unavailable, ingestion or question answering stops at that integration point until the service is configured.

## Docker

Docker instructions apply after Docker configuration is added:

```bash
docker compose up --build
```

Stop the services with:

```bash
docker compose down
```

## Testing

After test files are added, run the Python test suite from the virtual environment:

```bash
pytest
```

## Security and Git behavior

Before committing:

1. Confirm that `.env` is ignored.
2. Confirm that `.env.example` contains no real secrets.
3. Remove local virtual environments and caches.
4. Review the staged files before committing.

Check Git ignore rules:

```bash
git check-ignore -v .env
git check-ignore -v .env.example
```

Only `.env.example` should be tracked. `.env` must remain local.
