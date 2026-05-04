const ApiResponse = require("../utils/ApiResponse");

module.exports = (settingsService) => ({
  getSettings(req, res) {
    try {
      const settings = settingsService.getAll();
      return ApiResponse.success(res, settings);
    } catch (err) {
      return ApiResponse.error(res, err.message);
    }
  },

  updateSettings(req, res) {
    try {
      const settings = settingsService.update(req.body);
      return ApiResponse.success(res, settings, "Settings updated");
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },
});
