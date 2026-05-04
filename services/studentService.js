module.exports = (StudentRepo) => ({
  getAll() {
    return StudentRepo.findAll();
  },

  getById(id) {
    const student = StudentRepo.findById(id);
    if (!student) throw new Error("Student not found");
    return student;
  },

  create(data) {
    const { name, email, student_id } = data;
    if (!name || !email || !student_id) {
      throw new Error("name, email, and student_id are required");
    }
    return StudentRepo.create(data);
  },

  update(id, data) {
    const student = StudentRepo.update(id, data);
    if (!student) throw new Error("Student not found");
    return student;
  },

  remove(id) {
    const result = StudentRepo.remove(id);
    if (result.changes === 0) throw new Error("Student not found");
  },
});
