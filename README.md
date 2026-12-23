# Mini RAG

Mini RAG is planned as a Retrieval-Augmented Generation (RAG) system built with NestJS and Python.

> **Repository status:** the source code and dependency manifests have not been added yet. The run instructions below describe the intended setup and will become executable once the NestJS application and Python RAG services are present.

## Intended architecture

- **NestJS API:** handles HTTP requests, authentication, document ingestion endpoints, and RAG queries.
- **Python RAG pipeline:** handles document parsing, chunking, embeddings, retrieval, and optional model integration.
- **Vector store:** stores document embeddings and supports similarity search.
- **LLM provider:** generates answers from retrieved context.

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- Python 3.10 or newer
- An API key or local endpoint for the embedding and language models
- A vector store, if the application is configured to use an external database

## Setup

Clone the repository and enter the project directory:

```bash
git clone https://github.com/Basel00s/mini-RAG.git
cd mini-RAG
```

### NestJS application

Install the Node.js dependencies:

```bash
npm install
```

Create the environment file:

```bash
cp .env.example .env
```

Configure database, model, and vector-store values in `.env`. Do not commit secrets or API keys.

### Python service

Create and activate a virtual environment:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install -r requirements.txt
```

On Windows, activate the virtual environment with:

```powershell
.venv\Scripts\Activate.ps1
```

Copy the Python environment template if one is provided:

```bash
cp .env.example .env
```

## Run locally

Start the NestJS API in development mode:

```bash
npm run start:dev
```

If the Python RAG service is a separate process, start it from the service directory after activating the virtual environment:

```bash
python main.py
```

The exact URLs and ports depend on the configuration added in the application code.

## Run with Docker

If Docker Compose configuration is added, start all services with:

```bash
docker compose up --build
```

Stop the services with:

```bash
docker compose down
```

## Tests

When the test suites are implemented, run them with:

```bash
npm test
```

For Python tests:

```bash
pytest
```