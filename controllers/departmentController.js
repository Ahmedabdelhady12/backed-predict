const ApiResponse = require("../utils/ApiResponse");

module.exports = (departmentService) => ({
  getAll(req, res) {
    const departments = departmentService.getAll();
    return ApiResponse.success(res, departments);
  },

  getById(req, res) {
    try {
      const dept = departmentService.getById(req.params.id);
      return ApiResponse.success(res, dept);
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  create(req, res) {
    try {
      const dept = departmentService.create(req.body);
      return ApiResponse.created(res, dept);
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },

  update(req, res) {
    try {
      const dept = departmentService.update(req.params.id, req.body);
      return ApiResponse.success(res, dept, "Department updated");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  remove(req, res) {
    try {
      departmentService.remove(req.params.id);
      return ApiResponse.success(res, null, "Department deleted");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },
});
