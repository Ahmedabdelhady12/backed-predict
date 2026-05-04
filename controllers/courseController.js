const ApiResponse = require("../utils/ApiResponse");

module.exports = (courseService) => ({
  getAll(req, res) {
    const courses = courseService.getAll();
    return ApiResponse.success(res, courses);
  },

  getById(req, res) {
    try {
      const course = courseService.getById(req.params.id);
      return ApiResponse.success(res, course);
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  create(req, res) {
    try {
      const course = courseService.create(req.body);
      return ApiResponse.created(res, course);
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },

  update(req, res) {
    try {
      const course = courseService.update(req.params.id, req.body);
      return ApiResponse.success(res, course, "Course updated");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  remove(req, res) {
    try {
      courseService.remove(req.params.id);
      return ApiResponse.success(res, null, "Course deleted");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },
});
