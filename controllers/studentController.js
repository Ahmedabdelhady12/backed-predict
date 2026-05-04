const ApiResponse = require("../utils/ApiResponse");

module.exports = (studentService) => ({
  getAll(req, res) {
    const students = studentService.getAll();
    return ApiResponse.success(res, students);
  },

  getById(req, res) {
    try {
      const student = studentService.getById(req.params.id);
      return ApiResponse.success(res, student);
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  create(req, res) {
    try {
      const student = studentService.create(req.body);
      return ApiResponse.created(res, student);
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },

  update(req, res) {
    try {
      const student = studentService.update(req.params.id, req.body);
      return ApiResponse.success(res, student, "Student updated");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  remove(req, res) {
    try {
      studentService.remove(req.params.id);
      return ApiResponse.success(res, null, "Student deleted");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },
});
