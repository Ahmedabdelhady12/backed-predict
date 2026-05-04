module.exports = (db, middleware) => {
  const express = require("express");
  const router = express.Router();
  const { predictHandler } = require("../controllers/predictionController");

  router.post("/predict", predictHandler);

  return router;
};