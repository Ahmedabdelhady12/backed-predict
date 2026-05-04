module.exports = (db) => ({
  findAll() {
    return db.prepare("SELECT * FROM departments ORDER BY created_at DESC").all();
  },

  findById(id) {
    return db.prepare("SELECT * FROM departments WHERE id = ?").get(id);
  },

  create(data) {
    const result = db
      .prepare("INSERT INTO departments (name, code, head, description) VALUES (?, ?, ?, ?)")
      .run(data.name, data.code || '', data.head || '', data.description || '');
    return db.prepare("SELECT * FROM departments WHERE id = ?").get(result.lastInsertRowid);
  },

  update(id, data) {
    const allowed = ["name", "code", "head", "description"];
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
    db.prepare(`UPDATE departments SET ${fields.join(", ")} WHERE id = ?`).run(...values);
    return db.prepare("SELECT * FROM departments WHERE id = ?").get(id);
  },

  remove(id) {
    return db.prepare("DELETE FROM departments WHERE id = ?").run(id);
  },
});
