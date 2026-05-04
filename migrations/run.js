const fs = require("fs");
const path = require("path");

function runMigrations(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS _migrations (
      id      INTEGER PRIMARY KEY AUTOINCREMENT,
      name    TEXT UNIQUE NOT NULL,
      run_at  TEXT DEFAULT (datetime('now'))
    )
  `);

  const dir = __dirname;

  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  for (const file of files) {
    const already = db
      .prepare("SELECT name FROM _migrations WHERE name = ?")
      .get(file);

    if (!already) {
      const sql = fs.readFileSync(path.join(dir, file), "utf8");
      db.exec(sql);
      db.prepare("INSERT INTO _migrations (name) VALUES (?)").run(file);
      console.log("  Migration ran:", file);
    }
  }
}

module.exports = runMigrations;
