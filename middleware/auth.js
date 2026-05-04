const jwt = require("jsonwebtoken");
const config = require("../config/index");
const ApiResponse = require("../utils/ApiResponse");

function verifyToken(blacklistRepo) {
  return (req, res, next) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return ApiResponse.forbidden(res, "No token provided");
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return ApiResponse.unauthorized(res, "Invalid token format");
    }

    if (blacklistRepo.isBlacklisted(token)) {
      return ApiResponse.unauthorized(res, "Token has been revoked");
    }

    jwt.verify(token, config.jwtSecret, (err, decoded) => {
      if (err) {
        return ApiResponse.unauthorized(res, "Invalid or expired token");
      }
      req.user = decoded;
      req.token = token;
      next();
    });
  };
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return ApiResponse.forbidden(res, "Insufficient permissions");
    }
    next();
  };
}

module.exports = { verifyToken, requireRole };
