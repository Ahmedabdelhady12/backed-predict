const ApiResponse = require("../utils/ApiResponse");

module.exports = (doctorService) => ({
  getAll(req, res) {
    const doctors = doctorService.getAll();
    return ApiResponse.success(res, doctors);
  },

  getById(req, res) {
    try {
      const doctor = doctorService.getById(req.params.id);
      return ApiResponse.success(res, doctor);
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  create(req, res) {
    try {
      const doctor = doctorService.create(req.body);
      return ApiResponse.created(res, doctor);
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },

  update(req, res) {
    try {
      const doctor = doctorService.update(req.params.id, req.body);
      return ApiResponse.success(res, doctor, "Doctor updated");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  remove(req, res) {
    try {
      doctorService.remove(req.params.id);
      return ApiResponse.success(res, null, "Doctor deleted");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },
});
