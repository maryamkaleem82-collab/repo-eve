-- ==========================================
-- LIBRARY MANAGEMENT SYSTEM - DATABASE SCHEMA
-- ==========================================

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    firstName TEXT NOT NULL,
    lastName TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT NOT NULL,
    address TEXT NOT NULL,
    password TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Books Table
CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    category TEXT NOT NULL CHECK(category IN ('fiction', 'non-fiction', 'science', 'technology', 'history', 'biography', 'selfhelp')),
    isbn TEXT UNIQUE NOT NULL,
    year INTEGER,
    available BOOLEAN DEFAULT 1,
    rating REAL DEFAULT 0,
    description TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Borrowing Records Table
CREATE TABLE IF NOT EXISTS borrowings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER NOT NULL,
    bookId INTEGER NOT NULL,
    borrowDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    dueDate DATETIME NOT NULL,
    returnDate DATETIME,
    FOREIGN KEY(userId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY(bookId) REFERENCES books(id) ON DELETE CASCADE
);

-- Indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_books_category ON books(category);
CREATE INDEX IF NOT EXISTS idx_borrowings_userId ON borrowings(userId);
CREATE INDEX IF NOT EXISTS idx_borrowings_bookId ON borrowings(bookId);

-- ==========================================
-- SAMPLE DATA FOR TESTING
-- ==========================================

-- Insert sample books
INSERT OR IGNORE INTO books (title, author, category, isbn, year, available, rating, description) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', 'fiction', '978-0-7432-7356-5', 2023, 1, 4.5, 'A classic American novel set in the Jazz Age.'),
('To Kill a Mockingbird', 'Harper Lee', 'fiction', '978-0-06-112008-4', 2023, 1, 4.8, 'An influential novel about racial injustice and childhood innocence.'),
('1984', 'George Orwell', 'fiction', '978-0-452-28423-4', 2023, 1, 4.7, 'A dystopian social science fiction novel.'),
('Sapiens', 'Yuval Noah Harari', 'non-fiction', '978-0-06-231609-7', 2023, 1, 4.6, 'A brief history of humankind.'),
('A Brief History of Time', 'Stephen Hawking', 'science', '978-0-553-38016-3', 2023, 1, 4.4, 'From the Big Bang to Black Holes.'),
('The Art of Computer Programming', 'Donald E. Knuth', 'technology', '978-0-201-89683-1', 2023, 1, 4.5, 'Fundamental algorithms and data structures.'),
('Thinking, Fast and Slow', 'Daniel Kahneman', 'selfhelp', '978-0-374-27563-1', 2023, 1, 4.5, 'Insights into the two systems of thought.'),
('Educated', 'Tara Westover', 'biography', '978-0-399-59018-6', 2023, 1, 4.7, 'A memoir about a young woman who leaves her survivalist family.');
