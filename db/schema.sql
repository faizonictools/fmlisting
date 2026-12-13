-- FMListing submissions / review queues (Cloudflare D1)
-- Apply with: wrangler d1 execute fmlisting --file=db/schema.sql
-- (or paste into the D1 console in the Cloudflare dashboard)

CREATE TABLE IF NOT EXISTS submissions (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('listing', 'post', 'claim', 'contact', 'review')),
  payload TEXT NOT NULL,
  email TEXT,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'auto-denied', 'in-review', 'approved', 'denied')),
  ai_check_result TEXT,
  ai_reason TEXT,
  reviewed_by TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS submissions_status_idx ON submissions (status, created_at DESC);
CREATE INDEX IF NOT EXISTS submissions_type_idx ON submissions (type, created_at DESC);
