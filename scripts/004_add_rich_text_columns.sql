-- add rich text storage columns to blogs
ALTER TABLE public.blogs
ADD COLUMN IF NOT EXISTS content_html text,
ADD COLUMN IF NOT EXISTS content_json jsonb;

-- Optional excerpt column if not already present (safe to keep)
ALTER TABLE public.blogs
ADD COLUMN IF NOT EXISTS excerpt text;

-- Optional GIN index for searching excerpts (requires pg_trgm)
-- CREATE EXTENSION IF NOT EXISTS pg_trgm;
-- CREATE INDEX IF NOT EXISTS idx_blogs_excerpt_trgm ON public.blogs USING gin (excerpt gin_trgm_ops);
