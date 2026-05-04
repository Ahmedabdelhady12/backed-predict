const ApiResponse = require("../utils/ApiResponse");

module.exports = (resetService) => ({
  forgotPassword(req, res) {
    try {
      const result = resetService.forgotPassword(req.body.email);
      return ApiResponse.success(res, result, "Reset instructions sent");
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },

  resetPassword(req, res) {
    try {
      const result = resetService.resetPassword(req.body.token, req.body.newPassword);
      return ApiResponse.success(res, result, "Password reset successfully");
    } catch (err) {
      return ApiResponse.badRequest(res, err.message);
    }
  },
});
