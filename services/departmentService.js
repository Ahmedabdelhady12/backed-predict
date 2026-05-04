module.exports = (DepartmentRepo) => ({
  getAll() {
    return DepartmentRepo.findAll();
  },

  getById(id) {
    const dept = DepartmentRepo.findById(id);
    if (!dept) throw new Error("Department not found");
    return dept;
  },

  create(data) {
    if (!data.name) throw new Error("name is required");
    return DepartmentRepo.create(data);
  },

  update(id, data) {
    const dept = DepartmentRepo.update(id, data);
    if (!dept) throw new Error("Department not found");
    return dept;
  },

  remove(id) {
    const result = DepartmentRepo.remove(id);
    if (result.changes === 0) throw new Error("Department not found");
  },
});
