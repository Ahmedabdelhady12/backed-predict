module.exports = (app, db) => {
  const BlacklistRepo = require("../repositories/blacklistRepository")(db);
  const auth = require("../middleware/auth");
  const verifyToken = auth.verifyToken(BlacklistRepo);
  const middleware = { verifyToken, requireRole: auth.requireRole };

  app.use("/", require("./authRoutes")(db, middleware));
  app.use("/students", require("./studentRoutes")(db, middleware));
  app.use("/doctors", require("./doctorRoutes")(db, middleware));
  app.use("/instructors", require("./instructorRoutes")(db, middleware));
  app.use("/courses", require("./courseRoutes")(db, middleware));
  app.use("/departments", require("./departmentRoutes")(db, middleware));
  app.use("/programs", require("./programRoutes")(db, middleware));
  app.use("/enrollments", require("./enrollmentRoutes")(db, middleware));
  app.use("/", require("./predictionRoutes")(db, middleware));
  app.use("/settings", require("./settingsRoutes")(db, middleware));
};