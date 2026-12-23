-- Idempotency keys for complaint submission (prevent duplicate complaints on retry).
CREATE TABLE IF NOT EXISTS idempotency_keys (
  key text PRIMARY KEY,
  complaint_id text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idempotency_keys_created_at_idx ON idempotency_keys (created_at DESC);

-- Index for public tracking lookups.
CREATE INDEX IF NOT EXISTS complaints_id_idx ON complaints (id);
