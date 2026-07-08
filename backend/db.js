// backend/db.js
// Creates a pool of reusable MySQL connections.
const mysql = require("mysql2/promise");

// Values come from environment variables (defined in docker-compose).
// Defaults are provided for local development outside Docker.
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "rootpassword",
  database: process.env.DB_NAME || "matala",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = pool;