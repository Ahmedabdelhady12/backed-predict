const ApiResponse = require("../utils/ApiResponse");

module.exports = (authService) => ({
  async register(req, res) {
    try {
      const result = await authService.register(req.body);
      return ApiResponse.created(res, result);
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },

  async login(req, res) {
    try {
      const result = await authService.login(req.body);
      return ApiResponse.success(res, result, "Login successful");
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },

  getProfile(req, res) {
    try {
      const profile = authService.getProfile(req.user.id);
      return ApiResponse.success(res, profile);
    } catch (err) {
      return ApiResponse.notFound(res, err.message);
    }
  },

  updateProfile(req, res) {
    try {
      const user = authService.updateProfile(req.user.id, req.body);
      return ApiResponse.success(res, user, "Profile updated");
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },

  async changePassword(req, res) {
    try {
      await authService.changePassword(req.user.id, req.body);
      return ApiResponse.success(res, null, "Password changed");
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },

  uploadImage(req, res) {
    try {
      const { image } = req.body;
      if (!image) return ApiResponse.badRequest(res, "Image data is required");
      const user = authService.updateImage(req.user.id, image);
      return ApiResponse.success(res, user, "Image updated");
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },
});
