module.exports = (db) => ({
  findAll() {
    return db.prepare(`
      SELECT p.*, d.name AS department_name
      FROM programs p
      LEFT JOIN departments d ON p.department_id = d.id
      ORDER BY p.created_at DESC
    `).all();
  },

  findById(id) {
    return db.prepare(`
      SELECT p.*, d.name AS department_name
      FROM programs p
      LEFT JOIN departments d ON p.department_id = d.id
      WHERE p.id = ?
    `).get(id);
  },

  create(data) {
    const result = db
      .prepare("INSERT INTO programs (name, code, department_id, duration, description) VALUES (?, ?, ?, ?, ?)")
      .run(data.name, data.code || '', data.department_id || null, data.duration || 4, data.description || '');
    return db.prepare(`
      SELECT p.*, d.name AS department_name
      FROM programs p
      LEFT JOIN departments d ON p.department_id = d.id
      WHERE p.id = ?
    `).get(result.lastInsertRowid);
  },

  update(id, data) {
    const allowed = ["name", "code", "department_id", "duration", "description"];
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
    db.prepare(`UPDATE programs SET ${fields.join(", ")} WHERE id = ?`).run(...values);
    return db.prepare(`
      SELECT p.*, d.name AS department_name
      FROM programs p
      LEFT JOIN departments d ON p.department_id = d.id
      WHERE p.id = ?
    `).get(id);
  },

  remove(id) {
    return db.prepare("DELETE FROM programs WHERE id = ?").run(id);
  },
});
