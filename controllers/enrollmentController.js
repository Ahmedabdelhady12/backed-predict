const ApiResponse = require("../utils/ApiResponse");

module.exports = (enrollmentService) => ({
  getAll(req, res) {
    const enrollments = enrollmentService.getAll();
    return ApiResponse.success(res, enrollments);
  },

  getByStudent(req, res) {
    try {
      const enrollments = enrollmentService.getByStudent(req.params.id);
      return ApiResponse.success(res, enrollments);
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  create(req, res) {
    try {
      const enrollment = enrollmentService.create(req.body);
      return ApiResponse.created(res, enrollment);
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },

  update(req, res) {
    try {
      const enrollment = enrollmentService.update(req.params.id, req.body);
      return ApiResponse.success(res, enrollment, "Enrollment updated");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  remove(req, res) {
    try {
      enrollmentService.remove(req.params.id);
      return ApiResponse.success(res, null, "Enrollment deleted");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },
});
