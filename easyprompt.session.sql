CREATE TABLE creations (
  id SERIAL PRIMARY KEY,
  user_id TEXT NOT NULL DEFAULT 'anonymous',
  prompt TEXT,
  content TEXT,
  type TEXT,
  publish BOOLEAN DEFAULT FALSE,
  likes TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE users (
  id TEXT PRIMARY KEY,
  plan TEXT NOT NULL DEFAULT 'free',
  free_usage INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);