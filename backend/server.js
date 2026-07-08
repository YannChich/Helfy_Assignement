// backend/server.js
// Application entry point: configures Express and starts the server.
const express = require("express");
const cors = require("cors");
const logger = require("./logger");
const init = require("./init");
const authRoutes = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 3000;

// Global middlewares
app.use(cors());              // allow calls from the frontend
app.use(express.json());      // parse JSON request bodies

// Log every incoming request
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.url}`);
  next();
});

// Mount the authentication routes under /api
app.use("/api", authRoutes);

// Health check route (useful to verify the API is running)
app.get("/health", (req, res) => res.json({ status: "ok" }));

// Startup: run init() first (waits for DB), then start the server
init()
  .then(() => {
    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    logger.error(`Startup failed: ${err.message}`);
    process.exit(1); // stop the process if the DB is unreachable
  });