-- Part 2: Relational Schema Mapping (MySQL DDL)
-- Derived from the User —(1:N Own)— Product ERD

CREATE DATABASE IF NOT EXISTS user_product_db;
USE user_product_db;

-- 1. User Table (Composite attribute `userName` mapped into `firstName` and `lastName`)
CREATE TABLE IF NOT EXISTS `User` (
  id INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(100) NOT NULL,
  lastName VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'user'
);

-- 2. User_Phone Table (Multivalued attribute `phone` mapped to a separate table)
CREATE TABLE IF NOT EXISTS `User_Phone` (
  userId INT NOT NULL,
  phone VARCHAR(20) NOT NULL,
  PRIMARY KEY (userId, phone),
  CONSTRAINT fk_user_phone_user
    FOREIGN KEY (userId) REFERENCES `User`(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

-- 3. Product Table (1:N relationship `Own` mapped by placing `userId` FK on the N-side)
CREATE TABLE IF NOT EXISTS `Product` (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  isDeleted BOOLEAN NOT NULL DEFAULT FALSE,
  userId INT NOT NULL,
  CONSTRAINT fk_product_user
    FOREIGN KEY (userId) REFERENCES `User`(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);
