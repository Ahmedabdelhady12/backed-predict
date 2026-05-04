module.exports = (InstructorRepo) => ({
  getAll() {
    return InstructorRepo.findAll();
  },

  getById(id) {
    const instructor = InstructorRepo.findById(id);
    if (!instructor) throw new Error("Instructor not found");
    return instructor;
  },

  create(data) {
    const { name, email } = data;
    if (!name || !email) throw new Error("name and email are required");
    return InstructorRepo.create(data);
  },

  update(id, data) {
    const instructor = InstructorRepo.update(id, data);
    if (!instructor) throw new Error("Instructor not found");
    return instructor;
  },

  remove(id) {
    const result = InstructorRepo.remove(id);
    if (result.changes === 0) throw new Error("Instructor not found");
  },
});
