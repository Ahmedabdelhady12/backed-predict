CREATE TABLE IF NOT EXISTS enrollments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  grade REAL DEFAULT NULL,
  semester TEXT DEFAULT '',
  created_at TEXT DEFAULT (datetime('now')),
  UNIQUE(student_id, course_id, semester)
);
