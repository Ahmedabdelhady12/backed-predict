const express = require("express");

module.exports = (db, middleware) => {
  const router = express.Router();

  const SettingsRepo = require("../repositories/settingsRepository")(db);
  const settingsService = require("../services/settingsService")(SettingsRepo);
  const settingsController = require("../controllers/settingsController")(settingsService);

  const { verifyToken } = middleware;

  router.get("/", verifyToken, settingsController.getSettings);
  router.put("/", verifyToken, settingsController.updateSettings);

  return router;
};
