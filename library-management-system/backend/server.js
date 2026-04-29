// ==========================================
// LIBRARY MANAGEMENT SYSTEM - BACKEND SERVER
// ==========================================

const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ==========================================
// DATABASE SETUP
// ==========================================

const db = new sqlite3.Database('./database/library.db', (err) => {
    if (err) console.error('Database error:', err);
    else console.log('Connected to SQLite database');
});

// Initialize database tables
function initializeDatabase() {
    db.serialize(() => {
        // Users table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            firstName TEXT NOT NULL,
            lastName TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            phone TEXT NOT NULL,
            address TEXT NOT NULL,
            password TEXT NOT NULL,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Books table
        db.run(`CREATE TABLE IF NOT EXISTS books (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            author TEXT NOT NULL,
            category TEXT NOT NULL,
            isbn TEXT UNIQUE NOT NULL,
            year INTEGER,
            available BOOLEAN DEFAULT 1,
            rating REAL DEFAULT 0,
            description TEXT,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Borrowing records table
        db.run(`CREATE TABLE IF NOT EXISTS borrowings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            userId INTEGER NOT NULL,
            bookId INTEGER NOT NULL,
            borrowDate DATETIME DEFAULT CURRENT_TIMESTAMP,
            dueDate DATETIME NOT NULL,
            returnDate DATETIME,
            FOREIGN KEY(userId) REFERENCES users(id),
            FOREIGN KEY(bookId) REFERENCES books(id)
        )`);

        console.log('Database tables initialized');
    });
}

initializeDatabase();

// ==========================================
// AUTHENTICATION MIDDLEWARE
// ==========================================

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ message: 'No token provided' });

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ message: 'Invalid token' });
        req.user = user;
        next();
    });
};

// ==========================================
// AUTHENTICATION ROUTES
// ==========================================

// Register
app.post('/api/auth/register', (req, res) => {
    const { firstName, lastName, email, phone, address, password } = req.body;

    // Validation
    if (!firstName || !lastName || !email || !phone || !address || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    if (password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    // Hash password
    bcryptjs.hash(password, 10, (err, hashedPassword) => {
        if (err) return res.status(500).json({ message: 'Error hashing password' });

        db.run(
            'INSERT INTO users (firstName, lastName, email, phone, address, password) VALUES (?, ?, ?, ?, ?, ?)',
            [firstName, lastName, email, phone, address, hashedPassword],
            function(err) {
                if (err) {
                    if (err.message.includes('UNIQUE constraint failed')) {
                        return res.status(400).json({ message: 'Email already registered' });
                    }
                    return res.status(500).json({ message: 'Database error' });
                }

                res.status(201).json({
                    message: 'User registered successfully',
                    userId: this.lastID
                });
            }
        );
    });
});

// Login
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        if (!user) return res.status(401).json({ message: 'Invalid email or password' });

        bcryptjs.compare(password, user.password, (err, isMatch) => {
            if (err) return res.status(500).json({ message: 'Error comparing passwords' });
            if (!isMatch) return res.status(401).json({ message: 'Invalid email or password' });

            const token = jwt.sign(
                { id: user.id, email: user.email },
                JWT_SECRET,
                { expiresIn: '24h' }
            );

            res.json({
                message: 'Login successful',
                token,
                user: {
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email
                }
            });
        });
    });
});

// ==========================================
// USER ROUTES
// ==========================================

// Get user profile
app.get('/api/users/profile', authenticateToken, (req, res) => {
    db.get('SELECT id, firstName, lastName, email, phone, address, createdAt FROM users WHERE id = ?', 
        [req.user.id], 
        (err, user) => {
            if (err) return res.status(500).json({ message: 'Database error' });
            if (!user) return res.status(404).json({ message: 'User not found' });
            res.json(user);
        }
    );
});

// Update user profile
app.put('/api/users/profile', authenticateToken, (req, res) => {
    const { firstName, lastName, phone, address } = req.body;

    if (!firstName || !lastName || !phone || !address) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    db.run(
        'UPDATE users SET firstName = ?, lastName = ?, phone = ?, address = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
        [firstName, lastName, phone, address, req.user.id],
        function(err) {
            if (err) return res.status(500).json({ message: 'Database error' });
            res.json({ message: 'Profile updated successfully' });
        }
    );
});

// Change password
app.post('/api/users/change-password', authenticateToken, (req, res) => {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
        return res.status(400).json({ message: 'Current and new passwords are required' });
    }

    if (newPassword.length < 6) {
        return res.status(400).json({ message: 'New password must be at least 6 characters' });
    }

    db.get('SELECT password FROM users WHERE id = ?', [req.user.id], (err, user) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        if (!user) return res.status(404).json({ message: 'User not found' });

        bcryptjs.compare(currentPassword, user.password, (err, isMatch) => {
            if (err) return res.status(500).json({ message: 'Error comparing passwords' });
            if (!isMatch) return res.status(401).json({ message: 'Current password is incorrect' });

            bcryptjs.hash(newPassword, 10, (err, hashedPassword) => {
                if (err) return res.status(500).json({ message: 'Error hashing password' });

                db.run(
                    'UPDATE users SET password = ? WHERE id = ?',
                    [hashedPassword, req.user.id],
                    (err) => {
                        if (err) return res.status(500).json({ message: 'Database error' });
                        res.json({ message: 'Password changed successfully' });
                    }
                );
            });
        });
    });
});

// ==========================================
// BOOKS ROUTES
// ==========================================

// Get all books
app.get('/api/books', (req, res) => {
    db.all('SELECT * FROM books', (err, books) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        res.json(books);
    });
});

// Get single book
app.get('/api/books/:id', (req, res) => {
    db.get('SELECT * FROM books WHERE id = ?', [req.params.id], (err, book) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        if (!book) return res.status(404).json({ message: 'Book not found' });
        res.json(book);
    });
});

// Search books
app.get('/api/books/search/:query', (req, res) => {
    const query = `%${req.params.query}%`;
    db.all(
        'SELECT * FROM books WHERE title LIKE ? OR author LIKE ? OR category LIKE ?',
        [query, query, query],
        (err, books) => {
            if (err) return res.status(500).json({ message: 'Database error' });
            res.json(books);
        }
    );
});

// ==========================================
// BORROWING ROUTES
// ==========================================

// Borrow a book
app.post('/api/borrowings', authenticateToken, (req, res) => {
    const { bookId } = req.body;

    if (!bookId) {
        return res.status(400).json({ message: 'Book ID is required' });
    }

    // Check if book is available
    db.get('SELECT available FROM books WHERE id = ?', [bookId], (err, book) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        if (!book) return res.status(404).json({ message: 'Book not found' });
        if (!book.available) return res.status(400).json({ message: 'Book is not available' });

        // Create borrowing record
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 14); // 14 days borrowing period

        db.run(
            'INSERT INTO borrowings (userId, bookId, dueDate) VALUES (?, ?, ?)',
            [req.user.id, bookId, dueDate.toISOString()],
            function(err) {
                if (err) return res.status(500).json({ message: 'Database error' });

                // Update book availability
                db.run('UPDATE books SET available = 0 WHERE id = ?', [bookId], (err) => {
                    if (err) return res.status(500).json({ message: 'Error updating book status' });
                    res.status(201).json({
                        message: 'Book borrowed successfully',
                        borrowingId: this.lastID
                    });
                });
            }
        );
    });
});

// Return a book
app.post('/api/borrowings/:id/return', authenticateToken, (req, res) => {
    const borrowingId = req.params.id;

    db.get('SELECT bookId FROM borrowings WHERE id = ? AND userId = ?', 
        [borrowingId, req.user.id], 
        (err, borrowing) => {
            if (err) return res.status(500).json({ message: 'Database error' });
            if (!borrowing) return res.status(404).json({ message: 'Borrowing record not found' });

            db.run(
                'UPDATE borrowings SET returnDate = CURRENT_TIMESTAMP WHERE id = ?',
                [borrowingId],
                (err) => {
                    if (err) return res.status(500).json({ message: 'Database error' });

                    // Update book availability
                    db.run('UPDATE books SET available = 1 WHERE id = ?', [borrowing.bookId], (err) => {
                        if (err) return res.status(500).json({ message: 'Error updating book status' });
                        res.json({ message: 'Book returned successfully' });
                    });
                }
            );
        }
    );
});

// Get user's borrowings
app.get('/api/borrowings', authenticateToken, (req, res) => {
    db.all(
        `SELECT b.*, books.title, books.author 
         FROM borrowings b 
         JOIN books ON b.bookId = books.id 
         WHERE b.userId = ? 
         ORDER BY b.borrowDate DESC`,
        [req.user.id],
        (err, borrowings) => {
            if (err) return res.status(500).json({ message: 'Database error' });
            res.json(borrowings);
        }
    );
});

// ==========================================
// ERROR HANDLING
// ==========================================

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal server error' });
});

// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => {
    console.log(`Library Management System backend running on http://localhost:${PORT}`);
    console.log('API Documentation:');
    console.log('POST   /api/auth/register');
    console.log('POST   /api/auth/login');
    console.log('GET    /api/books');
    console.log('POST   /api/borrowings');
    console.log('GET    /api/borrowings');
});

// Graceful shutdown
process.on('SIGINT', () => {
    db.close();
    process.exit();
});
