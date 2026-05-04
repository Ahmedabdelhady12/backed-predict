module.exports = (db) => ({
  findAll() {
    return db.prepare("SELECT * FROM doctors ORDER BY created_at DESC").all();
  },

  findById(id) {
    return db.prepare("SELECT * FROM doctors WHERE id = ?").get(id);
  },

  findByUserId(userId) {
    return db.prepare("SELECT * FROM doctors WHERE user_id = ?").get(userId);
  },

  create(data) {
    const result = db
      .prepare(
        `INSERT INTO doctors (user_id, name, email, phone, title, department, bio)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .run(data.user_id, data.name, data.email, data.phone, data.title, data.department, data.bio);
    return db.prepare("SELECT * FROM doctors WHERE id = ?").get(result.lastInsertRowid);
  },

  update(id, data) {
    const allowed = ["name", "email", "phone", "title", "department", "bio"];
    const fields = [];
    const values = [];
    for (const [key, val] of Object.entries(data)) {
      if (allowed.includes(key)) {
        fields.push(`${key} = ?`);
        values.push(val);
      }
    }
    if (fields.length === 0) return null;
    values.push(id);
    db.prepare(`UPDATE doctors SET ${fields.join(", ")} WHERE id = ?`).run(...values);
    return db.prepare("SELECT * FROM doctors WHERE id = ?").get(id);
  },

  remove(id) {
    return db.prepare("DELETE FROM doctors WHERE id = ?").run(id);
  },
});
