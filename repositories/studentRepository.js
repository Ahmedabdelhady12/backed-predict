module.exports = (db) => ({
  findAll() {
    return db.prepare(`
      SELECT s.*, d.name AS department_name, p.name AS program_name
      FROM students s
      LEFT JOIN departments d ON s.department_id = d.id
      LEFT JOIN programs p ON s.program_id = p.id
      ORDER BY s.created_at DESC
    `).all();
  },

  findById(id) {
    return db.prepare(`
      SELECT s.*, d.name AS department_name, p.name AS program_name
      FROM students s
      LEFT JOIN departments d ON s.department_id = d.id
      LEFT JOIN programs p ON s.program_id = p.id
      WHERE s.id = ?
    `).get(id);
  },

  findByUserId(userId) {
    return db.prepare("SELECT * FROM students WHERE user_id = ?").get(userId);
  },

  create(data) {
    const result = db
      .prepare(
        `INSERT INTO students (user_id, name, email, student_id, phone, program, year, gpa, status, address, department_id, program_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(data.user_id, data.name, data.email, data.student_id, data.phone, data.program, data.year, data.gpa, data.status, data.address, data.department_id || null, data.program_id || null);
    return db.prepare("SELECT * FROM students WHERE id = ?").get(result.lastInsertRowid);
  },

  update(id, data) {
    const allowed = ["name", "email", "student_id", "phone", "program", "year", "gpa", "status", "address", "department_id", "program_id"];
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
    db.prepare(`UPDATE students SET ${fields.join(", ")} WHERE id = ?`).run(...values);
    return db.prepare(`
      SELECT s.*, d.name AS department_name, p.name AS program_name
      FROM students s
      LEFT JOIN departments d ON s.department_id = d.id
      LEFT JOIN programs p ON s.program_id = p.id
      WHERE s.id = ?
    `).get(id);
  },

  remove(id) {
    return db.prepare("DELETE FROM students WHERE id = ?").run(id);
  },
});
