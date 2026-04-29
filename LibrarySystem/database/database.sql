-- Library Management System Database
-- Create Database
CREATE DATABASE IF NOT EXISTS library_system;
USE library_system;

-- Create Users Table (for Admin and Students)
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'student') NOT NULL DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Create Books Table
CREATE TABLE books (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(150) NOT NULL,
    author VARCHAR(100) NOT NULL,
    quantity INT NOT NULL,
    available_quantity INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Create Issued Books Table (Track book issues)
CREATE TABLE issued_books (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    book_id INT NOT NULL,
    issue_date DATE NOT NULL,
    return_date DATE,
    status ENUM('issued', 'returned') DEFAULT 'issued',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Insert Sample Admin User (Password: admin123)
INSERT INTO users (name, email, password, role) VALUES 
('Admin User', 'admin@library.com', 'admin123', 'admin');

-- Insert Sample Student Users
INSERT INTO users (name, email, password, role) VALUES 
('Student One', 'student1@library.com', 'student123', 'student'),
('Student Two', 'student2@library.com', 'student123', 'student');

-- Insert Sample Books
INSERT INTO books (title, author, quantity, available_quantity) VALUES 
('The Great Gatsby', 'F. Scott Fitzgerald', 5, 5),
('To Kill a Mockingbird', 'Harper Lee', 3, 3),
('1984', 'George Orwell', 4, 4),
('Pride and Prejudice', 'Jane Austen', 2, 2),
('The Hobbit', 'J.R.R. Tolkien', 6, 6);
