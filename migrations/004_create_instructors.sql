CREATE TABLE IF NOT EXISTS instructors (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  name            TEXT    NOT NULL DEFAULT '',
  email           TEXT    UNIQUE NOT NULL,
  title           TEXT    DEFAULT '',
  phone           TEXT    DEFAULT '',
  department      TEXT    DEFAULT '',
  office          TEXT    DEFAULT '',
  office_hours    TEXT    DEFAULT '',
  specialization  TEXT    DEFAULT '',
  bio             TEXT    DEFAULT '',
  created_at      TEXT    DEFAULT (datetime('now'))
);
