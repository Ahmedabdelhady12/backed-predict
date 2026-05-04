module.exports = (db) => ({
  add(token, expiresAt) {
    db.prepare("INSERT OR IGNORE INTO token_blacklist (token, expires_at) VALUES (?, ?)").run(token, expiresAt);
  },

  isBlacklisted(token) {
    const row = db.prepare("SELECT id FROM token_blacklist WHERE token = ?").get(token);
    return !!row;
  },

  cleanExpired() {
    db.prepare("DELETE FROM token_blacklist WHERE expires_at < datetime('now')").run();
  },
});
