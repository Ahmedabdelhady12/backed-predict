module.exports = (db) => ({
  getAll() {
    return db.prepare("SELECT key, value FROM settings").all();
  },

  get(key) {
    const row = db.prepare("SELECT value FROM settings WHERE key = ?").get(key);
    return row ? row.value : null;
  },

  set(key, value) {
    return db.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = ?").run(key, value, value);
  },

  setMany(entries) {
    const stmt = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = ?");
    const tx = db.transaction((items) => {
      for (const { key, value } of items) {
        stmt.run(key, value, value);
      }
    });
    tx(entries);
  },
});
