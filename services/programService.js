module.exports = (ProgramRepo) => ({
  getAll() {
    return ProgramRepo.findAll();
  },

  getById(id) {
    const program = ProgramRepo.findById(id);
    if (!program) throw new Error("Program not found");
    return program;
  },

  create(data) {
    if (!data.name) throw new Error("name is required");
    return ProgramRepo.create(data);
  },

  update(id, data) {
    const program = ProgramRepo.update(id, data);
    if (!program) throw new Error("Program not found");
    return program;
  },

  remove(id) {
    const result = ProgramRepo.remove(id);
    if (result.changes === 0) throw new Error("Program not found");
  },
});
