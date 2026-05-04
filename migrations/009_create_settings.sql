CREATE TABLE IF NOT EXISTS settings (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
);

INSERT OR IGNORE INTO settings (key, value) VALUES
  ('institution_name', 'EduPredict University'),
  ('academic_year', '2025-2026'),
  ('email_notifications', 'true'),
  ('grade_submissions', 'true'),
  ('session_timeout', '30 min'),
  ('two_factor_auth', 'false');
