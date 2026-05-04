const Database = require("better-sqlite3");
const path = require("path");
const config = require("./index");

const db = new Database(path.join(__dirname, "..", config.dbPath));

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

console.log("SQLite connected (" + config.dbPath + ")");

console.log("Running migrations...");
const runMigrations = require("../migrations/run");
runMigrations(db);

console.log("Running seeds...");
const runSeeds = require("../seeds/run");
runSeeds(db);

module.exports = db;
