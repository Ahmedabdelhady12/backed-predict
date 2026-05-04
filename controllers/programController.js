const ApiResponse = require("../utils/ApiResponse");

module.exports = (programService) => ({
  getAll(req, res) {
    const programs = programService.getAll();
    return ApiResponse.success(res, programs);
  },

  getById(req, res) {
    try {
      const program = programService.getById(req.params.id);
      return ApiResponse.success(res, program);
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  create(req, res) {
    try {
      const program = programService.create(req.body);
      return ApiResponse.created(res, program);
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },

  update(req, res) {
    try {
      const program = programService.update(req.params.id, req.body);
      return ApiResponse.success(res, program, "Program updated");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  remove(req, res) {
    try {
      programService.remove(req.params.id);
      return ApiResponse.success(res, null, "Program deleted");
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },
});
