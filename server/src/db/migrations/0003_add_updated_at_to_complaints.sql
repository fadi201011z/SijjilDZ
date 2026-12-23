-- Add updated_at column to complaints table (existing databases may not have it).
ALTER TABLE complaints ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();
