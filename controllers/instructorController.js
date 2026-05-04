const ApiResponse = require("../utils/ApiResponse");

module.exports = (instructorService) => ({
  getAll(req, res) {
    const instructors = instructorService.getAll();
    return ApiResponse.success(res, instructors);
  },

  getById(req, res) {
    try {
      const instructor = instructorService.getById(req.params.id);
      return ApiResponse.success(res, instructor);
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  create(req, res) {
    try {
      const instructor = instructorService.create(req.body);
      return ApiResponse.created(res, instructor);
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },

  update(req, res) {
    try {
      const instructor = instructorService.update(req.params.id, req.body);
      return ApiResponse.success(res, instructor, "Instructor updated");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  remove(req, res) {
    try {
      instructorService.remove(req.params.id);
      return ApiResponse.success(res, null, "Instructor deleted");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },
});
