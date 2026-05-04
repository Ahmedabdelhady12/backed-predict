CREATE TABLE IF NOT EXISTS students (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  name       TEXT    NOT NULL DEFAULT '',
  email      TEXT    UNIQUE NOT NULL,
  student_id TEXT    UNIQUE NOT NULL,
  phone      TEXT    DEFAULT '',
  program    TEXT    DEFAULT '',
  year       TEXT    DEFAULT '',
  gpa        REAL    DEFAULT 0.0,
  status     TEXT    DEFAULT 'Active' CHECK(status IN ('Active', 'Inactive', 'Graduated', 'On Leave')),
  address    TEXT    DEFAULT '',
  created_at TEXT    DEFAULT (datetime('now'))
);
