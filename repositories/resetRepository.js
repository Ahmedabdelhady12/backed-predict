module.exports = (db) => ({
  create(email, token, expiresAt) {
    db.prepare("DELETE FROM password_resets WHERE email = ?").run(email);
    db.prepare("INSERT INTO password_resets (email, token, expires_at) VALUES (?, ?, ?)").run(email, token, expiresAt);
  },

  findByToken(token) {
    return db
      .prepare("SELECT * FROM password_resets WHERE token = ? AND expires_at > datetime('now')")
      .get(token);
  },

  removeByEmail(email) {
    return db.prepare("DELETE FROM password_resets WHERE email = ?").run(email);
  },
});
