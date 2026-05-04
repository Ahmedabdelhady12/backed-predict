const express = require("express");

module.exports = (db, middleware) => {
  const router = express.Router();
  const { verifyToken, requireRole } = middleware;

  const EnrollmentRepo = require("../repositories/enrollmentRepository")(db);
  const enrollmentService = require("../services/enrollmentService")(EnrollmentRepo);
  const controller = require("../controllers/enrollmentController")(enrollmentService);

  router.get("/", verifyToken, controller.getAll);
  router.get("/student/:id", verifyToken, controller.getByStudent);
  router.post("/", verifyToken, requireRole("doctor"), controller.create);
  router.put("/:id", verifyToken, requireRole("doctor"), controller.update);
  router.delete("/:id", verifyToken, requireRole("doctor"), controller.remove);

  return router;
};
