require("dotenv").config();

module.exports = {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET || "dev_fallback_secret",
  dbPath: process.env.DB_PATH || "academic_sys.db",
};
