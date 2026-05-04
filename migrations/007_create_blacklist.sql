CREATE TABLE IF NOT EXISTS token_blacklist (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  token      TEXT    UNIQUE NOT NULL,
  expires_at TEXT    NOT NULL,
  created_at TEXT    DEFAULT (datetime('now'))
);
