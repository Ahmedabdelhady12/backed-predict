const express = require("express");

module.exports = (db, middleware) => {
  const router = express.Router();
  const { verifyToken, requireRole } = middleware;

  const CourseRepo = require("../repositories/courseRepository")(db);
  const courseService = require("../services/courseService")(CourseRepo);
  const controller = require("../controllers/courseController")(courseService);

  router.get("/", verifyToken, controller.getAll);
  router.get("/:id", verifyToken, controller.getById);
  router.post("/", verifyToken, requireRole("doctor"), controller.create);
  router.put("/:id", verifyToken, requireRole("doctor"), controller.update);
  router.delete("/:id", verifyToken, requireRole("doctor"), controller.remove);

  return router;
};
