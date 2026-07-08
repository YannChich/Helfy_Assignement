// backend/routes/auth.js
const express = require("express");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const pool = require("../db");
const logger = require("../logger");

const router = express.Router();

// -------------------------------------------------------------------
// POST /api/login
// Receives { username, password }, verifies it, creates a token, returns it.
// -------------------------------------------------------------------
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  // Server-side validation (never trust the client)
  if (!username || !password) {
    logger.warn("Login attempt with missing fields");
    return res.status(400).json({ error: "Username and password are required" });
  }

  try {
    // Look up the user by username OR email
    const [rows] = await pool.query(
      "SELECT * FROM users WHERE username = ? OR email = ?",
      [username, username]
    );

    if (rows.length === 0) {
      logger.warn(`Login failed: user '${username}' not found`);
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const user = rows[0];

    // Compare the provided password with the stored hash
    const passwordMatch = await bcrypt.compare(password, user.password_hash);
    if (!passwordMatch) {
      logger.warn(`Login failed: wrong password for '${username}'`);
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Generate a random token and store it in the database
    const token = crypto.randomBytes(32).toString("hex");
    await pool.query(
      "INSERT INTO tokens (user_id, token) VALUES (?, ?)",
      [user.id, token]
    );

    logger.info(`User '${username}' logged in successfully`);
    // Send the token back to the client
    return res.json({ token, username: user.username });
  } catch (err) {
    logger.error(`Login error: ${err.message}`);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// -------------------------------------------------------------------
// Authentication middleware: checks the token sent in the header.
// -------------------------------------------------------------------
async function authenticate(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) {
    return res.status(401).json({ error: "No token provided" });
  }
  try {
    const [rows] = await pool.query(
      "SELECT u.id, u.username, u.email FROM tokens t " +
      "JOIN users u ON t.user_id = u.id WHERE t.token = ?",
      [token]
    );
    if (rows.length === 0) {
      return res.status(401).json({ error: "Invalid token" });
    }
    req.user = rows[0]; // attach the user to the request
    next();             // proceed to the protected route
  } catch (err) {
    logger.error(`Auth error: ${err.message}`);
    return res.status(500).json({ error: "Internal server error" });
  }
}

// -------------------------------------------------------------------
// GET /api/me  (protected route: requires a valid token)
// -------------------------------------------------------------------
router.get("/me", authenticate, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;