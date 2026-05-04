const express = require("express");

module.exports = (db, middleware) => {
  const router = express.Router();
  const { verifyToken, requireRole } = middleware;

  const InstructorRepo = require("../repositories/instructorRepository")(db);
  const instructorService = require("../services/instructorService")(InstructorRepo);
  const controller = require("../controllers/instructorController")(instructorService);

  router.get("/", verifyToken, controller.getAll);
  router.get("/:id", verifyToken, controller.getById);
  router.post("/", verifyToken, requireRole("doctor"), controller.create);
  router.put("/:id", verifyToken, requireRole("doctor"), controller.update);
  router.delete("/:id", verifyToken, requireRole("doctor"), controller.remove);

  return router;
};
