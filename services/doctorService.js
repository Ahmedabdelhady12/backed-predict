module.exports = (DoctorRepo) => ({
  getAll() {
    return DoctorRepo.findAll();
  },

  getById(id) {
    const doctor = DoctorRepo.findById(id);
    if (!doctor) throw new Error("Doctor not found");
    return doctor;
  },

  create(data) {
    const { name, email } = data;
    if (!name || !email) throw new Error("name and email are required");
    return DoctorRepo.create(data);
  },

  update(id, data) {
    const doctor = DoctorRepo.update(id, data);
    if (!doctor) throw new Error("Doctor not found");
    return doctor;
  },

  remove(id) {
    const result = DoctorRepo.remove(id);
    if (result.changes === 0) throw new Error("Doctor not found");
  },
});
