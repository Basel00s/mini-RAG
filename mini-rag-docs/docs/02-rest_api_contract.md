# <span style="color:#58A6FF;">Mini RAG — REST API Contract</span>

## <span style="color:#3FB950;">Conventions</span>
* Base URL: `/api/v1`
* JSON, except file upload (`multipart/form-data`)
* IDs are UUIDs, dates are UTC ISO-8601, fields are camelCase
* No authentication for now: run it locally only

### <span style="color:#F0883E;">Error envelope</span>
```json
{ "statusCode": 409, "code": "DUPLICATE_DOCUMENT", "message": "This file was already uploaded." }
```

## <span style="color:#3FB950;">Endpoints</span>

| # | Method and path | Success | Errors |
|---|---|---|---|
| 1 | `POST /projects` | 201 | 400, 409 `PROJECT_EXISTS` |
| 2 | `GET /projects` | 200 | |
| 3 | `POST /projects/{projectId}/documents` | 201 | 404, 409 `DUPLICATE_DOCUMENT`, 413, 415 |
| 4 | `POST /documents/{documentId}/process` | 202 | 404, 409 `INVALID_STATUS` |
| 5 | `GET /projects/{projectId}/documents` | 200 | 404 |
| 6 | `POST /projects/{projectId}/search` | 200 | 400, 404, 502 `AI_PROVIDER_ERROR` |
| 7 | `POST /projects/{projectId}/ask` | 200 | 400, 404, 502 `AI_PROVIDER_ERROR` |
| 8 | `DELETE /documents/{documentId}` | 204 | 404, 409 `INVALID_STATUS` |

Validation errors return `400 VALIDATION_ERROR`. FastAPI returns 422 by default, so override its handler.

## <span style="color:#3FB950;">Payloads</span>

### <span style="color:#F0883E;">Create project</span>
```json
{ "name": "university-notes" }
```
```json
{ "id": "uuid", "name": "university-notes", "createdAt": "2026-12-23T10:00:00Z" }
```
`GET /projects` returns `{ "data": [ project ] }`.

### <span style="color:#F0883E;">Upload document</span>
Form field: `file`. Response (also each item of the list endpoint, inside `data`):
```json
{ "id": "uuid", "fileName": "lecture1.pdf", "status": "UPLOADED", "chunkCount": 0, "errorMessage": null, "createdAt": "2026-12-23T10:01:00Z" }
```

### <span style="color:#F0883E;">Process</span>
No body.
```json
{ "id": "uuid", "status": "PROCESSING" }
```

### <span style="color:#F0883E;">Search</span>
```json
{ "query": "What is normalization?", "topK": 5 }
```
```json
{ "data": [ { "chunkId": "uuid", "documentId": "uuid", "fileName": "lecture1.pdf", "page": 3, "content": "...", "score": 0.82 } ] }
```

### <span style="color:#F0883E;">Ask</span>
```json
{ "question": "What is normalization?", "topK": 5 }
```
```json
{ "answer": "...", "sources": [ { "documentId": "uuid", "fileName": "lecture1.pdf", "page": 3, "score": 0.82 } ] }
```
