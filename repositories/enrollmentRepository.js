module.exports = (db) => ({
  findAll() {
    return db.prepare(`
      SELECT e.*, s.name AS student_name, s.student_id AS student_code,
             c.name AS course_name, c.code AS course_code, c.credits
      FROM enrollments e
      LEFT JOIN students s ON e.student_id = s.id
      LEFT JOIN courses c ON e.course_id = c.id
      ORDER BY e.semester DESC, c.code
    `).all();
  },

  findByStudent(studentId) {
    return db.prepare(`
      SELECT e.*, c.name AS course_name, c.code AS course_code, c.credits, c.instructor
      FROM enrollments e
      LEFT JOIN courses c ON e.course_id = c.id
      WHERE e.student_id = ?
      ORDER BY e.semester DESC, c.code
    `).all(studentId);
  },

  findByStudentSemester(studentId, semester) {
    return db.prepare(`
      SELECT e.*, c.name AS course_name, c.code AS course_code, c.credits, c.instructor
      FROM enrollments e
      LEFT JOIN courses c ON e.course_id = c.id
      WHERE e.student_id = ? AND e.semester = ?
      ORDER BY c.code
    `).all(studentId, semester);
  },

  getStudentSemesters(studentId) {
    return db.prepare(`
      SELECT DISTINCT semester FROM enrollments WHERE student_id = ? ORDER BY semester DESC
    `).all(studentId);
  },

  findById(id) {
    return db.prepare("SELECT * FROM enrollments WHERE id = ?").get(id);
  },

  create(data) {
    const result = db.prepare(
      "INSERT INTO enrollments (student_id, course_id, grade, semester) VALUES (?, ?, ?, ?)"
    ).run(data.student_id, data.course_id, data.grade ?? null, data.semester || '');
    return db.prepare("SELECT * FROM enrollments WHERE id = ?").get(result.lastInsertRowid);
  },

  update(id, data) {
    const allowed = ["student_id", "course_id", "grade", "semester"];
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
    db.prepare(`UPDATE enrollments SET ${fields.join(", ")} WHERE id = ?`).run(...values);
    return db.prepare("SELECT * FROM enrollments WHERE id = ?").get(id);
  },

  remove(id) {
    return db.prepare("DELETE FROM enrollments WHERE id = ?").run(id);
  },
});
