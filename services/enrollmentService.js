module.exports = (EnrollmentRepo) => ({
  getAll() {
    return EnrollmentRepo.findAll();
  },

  getByStudent(studentId) {
    return EnrollmentRepo.findByStudent(studentId);
  },

  getByStudentSemester(studentId, semester) {
    return EnrollmentRepo.findByStudentSemester(studentId, semester);
  },

  getStudentSemesters(studentId) {
    return EnrollmentRepo.getStudentSemesters(studentId);
  },

  create(data) {
    if (!data.student_id || !data.course_id) throw new Error("student_id and course_id are required");
    return EnrollmentRepo.create(data);
  },

  update(id, data) {
    const enrollment = EnrollmentRepo.update(id, data);
    if (!enrollment) throw new Error("Enrollment not found");
    return enrollment;
  },

  remove(id) {
    const result = EnrollmentRepo.remove(id);
    if (result.changes === 0) throw new Error("Enrollment not found");
  },
});
