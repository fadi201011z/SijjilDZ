-- Sajjalek initial schema. Compatible with PostgreSQL 16+ and PGlite.
-- All integrity rules (unique codes/emails, 2-account QR cap, complaint linkage,
-- immutable audit log) are enforced by the database itself, not only in application code.

CREATE TABLE IF NOT EXISTS qr_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE CHECK (code ~ '^[A-Z0-9_-]{3,48}$'),
  label text NOT NULL CHECK (char_length(label) >= 3),
  department text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused')),
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE CHECK (email = lower(email) AND char_length(email) <= 254),
  full_name text NOT NULL CHECK (char_length(full_name) >= 3),
  password_hash text NOT NULL,
  role text NOT NULL CHECK (role IN ('SYSTEM_ADMIN', 'QR_EMPLOYEE')),
  employee_role text CHECK (employee_role IN ('intake_officer', 'complaint_reviewer', 'supervisor')),
  qr_code_id uuid REFERENCES qr_codes(id) ON DELETE CASCADE,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT users_role_linkage_check CHECK (
    (role = 'SYSTEM_ADMIN' AND qr_code_id IS NULL AND employee_role IS NULL)
    OR
    (role = 'QR_EMPLOYEE' AND qr_code_id IS NOT NULL AND employee_role IS NOT NULL)
  )
);

CREATE UNIQUE INDEX IF NOT EXISTS users_qr_email_unique ON users (qr_code_id, lower(email));

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'qr_codes_created_by_fkey') THEN
    ALTER TABLE qr_codes
      ADD CONSTRAINT qr_codes_created_by_fkey
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash text NOT NULL UNIQUE,
  kind text NOT NULL CHECK (kind IN ('access', 'refresh')),
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz,
  rotated_from_hash text,
  ip text NOT NULL DEFAULT '',
  user_agent text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS sessions_user_id_idx ON sessions (user_id);
CREATE INDEX IF NOT EXISTS sessions_expires_at_idx ON sessions (expires_at);

-- معرف الشكوى: رمز قصير فريد من 5 أحرف/أرقام (مثال: X7K2M)
CREATE TABLE IF NOT EXISTS complaints (
  id text PRIMARY KEY,
  title text NOT NULL,
  status text NOT NULL DEFAULT 'received' CHECK (status IN (
    'received', 'under_review', 'review_completed', 'action_taken',
    'pending_information', 'rejected', 'completed'
  )),
  submitted_at timestamptz NOT NULL DEFAULT now(),
  due_at timestamptz NOT NULL,
  completed_at timestamptz,
  full_name text NOT NULL,
  details text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  qr_code_value text,
  qr_code_id uuid REFERENCES qr_codes(id) ON DELETE RESTRICT,
  stage_timestamps jsonb NOT NULL DEFAULT '{}'::jsonb,
  version integer NOT NULL DEFAULT 1,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS complaints_qr_code_id_idx ON complaints (qr_code_id);
CREATE INDEX IF NOT EXISTS complaints_submitted_at_idx ON complaints (submitted_at DESC);

CREATE TABLE IF NOT EXISTS reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  complaint_id text NOT NULL UNIQUE REFERENCES complaints(id) ON DELETE CASCADE,
  outcome text NOT NULL CHECK (outcome IN ('accepted', 'rejected')),
  report_text text NOT NULL,
  created_by uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id bigserial PRIMARY KEY,
  actor_id uuid REFERENCES users(id) ON DELETE SET NULL,
  actor_email text NOT NULL DEFAULT '',
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id text NOT NULL DEFAULT '',
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  ip text NOT NULL DEFAULT '',
  user_agent text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS audit_logs_created_at_idx ON audit_logs (created_at DESC);
CREATE INDEX IF NOT EXISTS audit_logs_actor_id_idx ON audit_logs (actor_id);

-- Defense in depth: even a direct SQL INSERT cannot create a third account for one QR code.
CREATE OR REPLACE FUNCTION enforce_max_employees_per_qr() RETURNS trigger AS $$
DECLARE
  account_count integer;
BEGIN
  IF NEW.role <> 'QR_EMPLOYEE' OR NEW.qr_code_id IS NULL THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'UPDATE' AND OLD.role = 'QR_EMPLOYEE' AND OLD.qr_code_id = NEW.qr_code_id THEN
    RETURN NEW;
  END IF;

  SELECT count(*) INTO account_count
  FROM users
  WHERE role = 'QR_EMPLOYEE' AND qr_code_id = NEW.qr_code_id AND id <> NEW.id;

  IF account_count >= 2 THEN
    RAISE EXCEPTION 'MAX_EMPLOYEES_PER_QR';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS users_max_employees_per_qr ON users;
CREATE TRIGGER users_max_employees_per_qr
  BEFORE INSERT OR UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION enforce_max_employees_per_qr();

-- Append-only audit trail.
CREATE OR REPLACE FUNCTION prevent_audit_logs_mutation() RETURNS trigger AS $$
BEGIN
  RAISE EXCEPTION 'AUDIT_LOG_IMMUTABLE';
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS audit_logs_immutable ON audit_logs;
CREATE TRIGGER audit_logs_immutable
  BEFORE UPDATE OR DELETE ON audit_logs
  FOR EACH ROW EXECUTE FUNCTION prevent_audit_logs_mutation();
