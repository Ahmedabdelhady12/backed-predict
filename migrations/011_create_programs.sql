CREATE TABLE IF NOT EXISTS programs (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  name           TEXT    NOT NULL UNIQUE,
  code           TEXT    UNIQUE DEFAULT '',
  department_id  INTEGER DEFAULT NULL REFERENCES departments(id) ON DELETE SET NULL,
  duration       INTEGER DEFAULT 4,
  description    TEXT    DEFAULT '',
  created_at     TEXT    DEFAULT (datetime('now'))
);
