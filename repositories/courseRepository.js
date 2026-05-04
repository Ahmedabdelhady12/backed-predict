module.exports = (db) => ({
  findAll() {
    return db.prepare(`
      SELECT c.*, d.name AS department_name
      FROM courses c
      LEFT JOIN departments d ON c.department_id = d.id
      ORDER BY c.created_at DESC
    `).all();
  },

  findById(id) {
    return db.prepare(`
      SELECT c.*, d.name AS department_name
      FROM courses c
      LEFT JOIN departments d ON c.department_id = d.id
      WHERE c.id = ?
    `).get(id);
  },

  create(data) {
    const result = db
      .prepare(
        `INSERT INTO courses (code, name, department, credits, instructor, instructor_id, capacity, enrolled, schedule, room, semester, description, department_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(data.code, data.name, data.department, data.credits, data.instructor, data.instructor_id, data.capacity, data.enrolled, data.schedule, data.room, data.semester, data.description, data.department_id || null);
    return db.prepare("SELECT * FROM courses WHERE id = ?").get(result.lastInsertRowid);
  },

  update(id, data) {
    const allowed = ["code", "name", "department", "credits", "instructor", "instructor_id", "capacity", "enrolled", "schedule", "room", "semester", "description", "department_id"];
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
    db.prepare(`UPDATE courses SET ${fields.join(", ")} WHERE id = ?`).run(...values);
    return db.prepare(`
      SELECT c.*, d.name AS department_name
      FROM courses c
      LEFT JOIN departments d ON c.department_id = d.id
      WHERE c.id = ?
    `).get(id);
  },

  remove(id) {
    return db.prepare("DELETE FROM courses WHERE id = ?").run(id);
  },
});
