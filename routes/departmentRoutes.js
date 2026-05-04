const express = require("express");

module.exports = (db, middleware) => {
  const router = express.Router();
  const { verifyToken, requireRole } = middleware;

  const DepartmentRepo = require("../repositories/departmentRepository")(db);
  const departmentService = require("../services/departmentService")(DepartmentRepo);
  const controller = require("../controllers/departmentController")(departmentService);

  router.get("/", verifyToken, controller.getAll);
  router.get("/:id", verifyToken, controller.getById);
  router.post("/", verifyToken, requireRole("doctor"), controller.create);
  router.put("/:id", verifyToken, requireRole("doctor"), controller.update);
  router.delete("/:id", verifyToken, requireRole("doctor"), controller.remove);

  return router;
};
