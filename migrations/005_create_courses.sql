CREATE TABLE IF NOT EXISTS courses (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  code           TEXT    UNIQUE NOT NULL,
  name           TEXT    NOT NULL DEFAULT '',
  department     TEXT    DEFAULT '',
  credits        INTEGER DEFAULT 3,
  instructor     TEXT    DEFAULT '',
  instructor_id  INTEGER DEFAULT NULL REFERENCES instructors(id) ON DELETE SET NULL,
  capacity       INTEGER DEFAULT 30,
  enrolled       INTEGER DEFAULT 0,
  schedule       TEXT    DEFAULT '',
  room           TEXT    DEFAULT '',
  semester       TEXT    DEFAULT '',
  description    TEXT    DEFAULT '',
  created_at     TEXT    DEFAULT (datetime('now'))
);
