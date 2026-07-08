CREATE DATABASE IF NOT EXISTS matala;
USE matala;

CREATE TABLE IF NOT EXISTS users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(100) NOT NULL UNIQUE,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS tokens (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT NOT NULL,
  token      VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Seed: one test user.
-- The hash below corresponds to the password "password27".
-- https://bcrypt-generator.com/
INSERT INTO users (username, email, password_hash) VALUES
('yann', 'yann@example.com', '$2b$10$m6CzSFSxl5FwW2VIHN9rbOUUXmVaCQciupSuzh/1XEgKWebQduFd6');