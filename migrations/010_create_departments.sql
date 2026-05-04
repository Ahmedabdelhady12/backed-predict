CREATE TABLE IF NOT EXISTS departments (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT    NOT NULL UNIQUE,
  code        TEXT    UNIQUE DEFAULT '',
  head        TEXT    DEFAULT '',
  description TEXT    DEFAULT '',
  created_at  TEXT    DEFAULT (datetime('now'))
);
