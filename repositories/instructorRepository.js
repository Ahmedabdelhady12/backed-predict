module.exports = (db) => ({
  findAll() {
    return db.prepare(`
      SELECT i.*, d.name AS department_name
      FROM instructors i
      LEFT JOIN departments d ON i.department_id = d.id
      ORDER BY i.created_at DESC
    `).all();
  },

  findById(id) {
    return db.prepare(`
      SELECT i.*, d.name AS department_name
      FROM instructors i
      LEFT JOIN departments d ON i.department_id = d.id
      WHERE i.id = ?
    `).get(id);
  },

  create(data) {
    const result = db
      .prepare(
        `INSERT INTO instructors (name, email, title, phone, department, office, office_hours, specialization, bio, department_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(data.name, data.email, data.title, data.phone, data.department, data.office, data.office_hours, data.specialization, data.bio, data.department_id || null);
    return db.prepare("SELECT * FROM instructors WHERE id = ?").get(result.lastInsertRowid);
  },

  update(id, data) {
    const allowed = ["name", "email", "title", "phone", "department", "office", "office_hours", "specialization", "bio", "department_id"];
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
    db.prepare(`UPDATE instructors SET ${fields.join(", ")} WHERE id = ?`).run(...values);
    return db.prepare(`
      SELECT i.*, d.name AS department_name
      FROM instructors i
      LEFT JOIN departments d ON i.department_id = d.id
      WHERE i.id = ?
    `).get(id);
  },

  remove(id) {
    return db.prepare("DELETE FROM instructors WHERE id = ?").run(id);
  },
});
