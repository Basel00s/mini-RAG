-- CREATE EXTENSION IF NOT EXISTS vector;

-- CREATE TABLE projects (
--   id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
--   name       varchar(100) NOT NULL UNIQUE,
--   created_at timestamptz  NOT NULL DEFAULT now()
-- );

-- CREATE TABLE documents (
--   id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
--   project_id    uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
--   file_name     varchar(255) NOT NULL,
--   storage_path  varchar(500) NOT NULL,
--   mime_type     varchar(100) NOT NULL,
--   size_bytes    integer      NOT NULL CHECK (size_bytes > 0),
--   content_hash  char(64)     NOT NULL,
--   status        varchar(20)  NOT NULL DEFAULT 'UPLOADED'
--                 CHECK (status IN ('UPLOADED','PROCESSING','READY','FAILED')),
--   error_message text,
--   created_at    timestamptz  NOT NULL DEFAULT now(),
--   UNIQUE (project_id, content_hash)
-- );

-- CREATE TABLE chunks (
--   id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
--   document_id uuid NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
--   chunk_index integer NOT NULL,
--   page        integer,
--   content     text    NOT NULL,
--   embedding   vector(1536) NOT NULL,
--   UNIQUE (document_id, chunk_index)
-- );

-- CREATE INDEX idx_chunks_embedding ON chunks USING hnsw (embedding vector_cosine_ops);
