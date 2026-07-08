// backend/init.js
// Application initialization function.
// make sure the database is reachable before starting the API.
const pool = require("./db");
const logger = require("./logger");

async function init() {
  const maxRetries = 10;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      // Simple ping to verify the connection
      await pool.query("SELECT 1");
      logger.info("Database connection established");
      return true;
    } catch (err) {
      logger.warn(
        `DB not ready (attempt ${attempt}/${maxRetries}): ${err.message}`
      );
      // Wait 3s before retrying (gives MySQL time to start up)
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
  throw new Error("Could not connect to the database after several attempts");
}

module.exports = init;