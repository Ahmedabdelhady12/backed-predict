module.exports = (CourseRepo) => ({
  getAll() {
    return CourseRepo.findAll();
  },

  getById(id) {
    const course = CourseRepo.findById(id);
    if (!course) throw new Error("Course not found");
    return course;
  },

  create(data) {
    const { code, name } = data;
    if (!code || !name) throw new Error("code and name are required");
    return CourseRepo.create(data);
  },

  update(id, data) {
    const course = CourseRepo.update(id, data);
    if (!course) throw new Error("Course not found");
    return course;
  },

  remove(id) {
    const result = CourseRepo.remove(id);
    if (result.changes === 0) throw new Error("Course not found");
  },
});
