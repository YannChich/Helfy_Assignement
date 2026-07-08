// backend/logger.js
// Centralizes the log4js configuration for the whole application.
const log4js = require("log4js");

log4js.configure({
  appenders: {
    // Writes logs to the console (visible via `docker-compose logs`)
    console: { type: "console" },
    // Also writes logs to a file for persistent traceability
    file: { type: "file", filename: "logs/app.log" },
  },
  categories: {
    default: { appenders: ["console", "file"], level: "info" },
  },
});


const logger = log4js.getLogger();
module.exports = logger;