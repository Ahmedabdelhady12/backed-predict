const ApiResponse = require("../utils/ApiResponse");

function notFound(req, res) {
  ApiResponse.notFound(res, "Route not found");
}

function globalErrorHandler(err, req, res, next) {
  console.error("Unhandled error:", err.message);
  ApiResponse.error(res, "Internal server error", 500);
}

module.exports = { notFound, globalErrorHandler };
