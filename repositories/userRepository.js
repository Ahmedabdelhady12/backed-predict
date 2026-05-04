module.exports = (db) => ({
  findByEmail(email) {
    return db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  },

  findById(id) {
    return db.prepare("SELECT id, email, role, name, image, created_at FROM users WHERE id = ?").get(id);
  },

  create({ email, password, role, name, image }) {
    const img = image || '';
    const result = db
      .prepare("INSERT INTO users (email, password, role, name, image) VALUES (?, ?, ?, ?, ?)")
      .run(email, password, role, name, img);
    return db.prepare("SELECT id, email, role, name, image, created_at FROM users WHERE id = ?").get(result.lastInsertRowid);
  },

  updatePassword(id, hashedPassword) {
    return db.prepare("UPDATE users SET password = ? WHERE id = ?").run(hashedPassword, id);
  },

  updateProfile(id, { name, email, image }) {
    if (image !== undefined) {
      return db.prepare("UPDATE users SET name = ?, email = ?, image = ? WHERE id = ?").run(name, email, image, id);
    }
    return db.prepare("UPDATE users SET name = ?, email = ? WHERE id = ?").run(name, email, id);
  },

  updateImage(id, image) {
    return db.prepare("UPDATE users SET image = ? WHERE id = ?").run(image, id);
  },
});
