CREATE TABLE IF NOT EXISTS doctors (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  name       TEXT    NOT NULL DEFAULT '',
  email      TEXT    UNIQUE NOT NULL,
  phone      TEXT    DEFAULT '',
  title      TEXT    DEFAULT '',
  department TEXT    DEFAULT '',
  bio        TEXT    DEFAULT '',
  created_at TEXT    DEFAULT (datetime('now'))
);
