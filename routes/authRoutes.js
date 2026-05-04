const express = require("express");
const jwt = require("jsonwebtoken");
const ApiResponse = require("../utils/ApiResponse");

module.exports = (db, middleware) => {
  const router = express.Router();

  const UserRepo = require("../repositories/userRepository")(db);
  const StudentRepo = require("../repositories/studentRepository")(db);
  const DoctorRepo = require("../repositories/doctorRepository")(db);
  const ResetRepo = require("../repositories/resetRepository")(db);
  const BlacklistRepo = require("../repositories/blacklistRepository")(db);
  const authService = require("../services/authService")(db, UserRepo, StudentRepo, DoctorRepo);
  const resetService = require("../services/resetService")(db, UserRepo, ResetRepo);
  const authController = require("../controllers/authController")(authService);
  const resetController = require("../controllers/resetController")(resetService);

  const { verifyToken } = middleware;

  // Public
  router.post("/register", authController.register);
  router.post("/login", authController.login);
  router.post("/forgot-password", resetController.forgotPassword);
  router.post("/reset-password", resetController.resetPassword);
  router.get("/test", (req, res) => ApiResponse.success(res, null, "Server is working"));

  // Protected
  router.get("/profile", verifyToken, authController.getProfile);
  router.put("/profile", verifyToken, authController.updateProfile);
  router.put("/profile/image", verifyToken, authController.uploadImage);
  router.put("/change-password", verifyToken, authController.changePassword);

  // Logout - blacklists the token
  router.post("/logout", verifyToken, (req, res) => {
    const decoded = jwt.decode(req.token);
    const expiresAt = decoded && decoded.exp ? new Date(decoded.exp * 1000).toISOString() : new Date(Date.now() + 3600000).toISOString();
    BlacklistRepo.add(req.token, expiresAt);
    return ApiResponse.success(res, null, "Logged out");
  });

  return router;
};
