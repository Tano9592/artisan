
CREATE DATABASE IF NOT EXISTS artisans_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE artisans_db;

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE artisans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  job VARCHAR(255),
  rating DECIMAL(2,1),
  city VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  about TEXT,
  imageUrl VARCHAR(255),
  category_id INT,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
