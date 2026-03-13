CREATE DATABASE IF NOT EXISTS smartgoal_db;
USE smartgoal_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS goals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  goal_name VARCHAR(255) NOT NULL,
  current_cost DECIMAL(15, 2) NOT NULL,
  years INT NOT NULL,
  inflation_rate DECIMAL(5, 2) NOT NULL,
  expected_return DECIMAL(5, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS calculations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  goal_id INT,
  future_goal_value DECIMAL(15, 2) NOT NULL,
  required_sip DECIMAL(15, 2) NOT NULL,
  total_investment DECIMAL(15, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (goal_id) REFERENCES goals(id)
);

CREATE TABLE IF NOT EXISTS scenarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  calculation_id INT,
  return_rate DECIMAL(5, 2) NOT NULL,
  sip_amount DECIMAL(15, 2) NOT NULL,
  FOREIGN KEY (calculation_id) REFERENCES calculations(id)
);
