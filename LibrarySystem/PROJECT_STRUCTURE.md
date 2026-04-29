# 📁 Complete Project Structure & File Guide

## 📊 Project Overview

The Library Management System is organized into logical folders for easy maintenance and scalability.

---

## 🗂️ Full File Structure

```
LibrarySystem/
│
├── 📄 index.php                          # Main entry point (redirects to login)
├── 📄 login.html                         # Login page for all users
├── 📄 dashboard.html                     # Main dashboard (after login)
├── 📄 add_book.html                      # Add new books (Admin only)
├── 📄 view_books.html                    # View all books with search
├── 📄 issue_book.html                    # Issue and return books
│
├── 📚 README.md                          # Project documentation
├── 📚 QUICKSTART.md                      # Quick setup guide
├── 📚 SETUP.md                           # Detailed setup instructions
├── 📚 PROJECT_STRUCTURE.md               # This file
│
├── 📁 css/                               # Stylesheets folder
│   └── 🎨 styles.css                     # Main responsive CSS
│
├── 📁 js/                                # JavaScript folder
│   └── ⚙️ script.js                      # Main JavaScript file
│
├── 📁 php/                               # Backend PHP files
│   ├── config.php                        # Database configuration
│   ├── login.php                         # User authentication
│   ├── logout.php                        # Session destruction
│   ├── add_book.php                      # Add book API
│   ├── get_books.php                     # Get books API
│   ├── delete_book.php                   # Delete book API
│   ├── update_book.php                   # Update book API
│   ├── issue_book.php                    # Issue book API
│   ├── return_book.php                   # Return book API
│   ├── get_issued_books.php              # Get issued books API
│   └── get_students.php                  # Get students API
│
└── 📁 database/                          # Database files
    └── database.sql                      # SQL setup script
```

---

## 📋 File Descriptions

### 🌐 HTML Files (Frontend Pages)

#### **index.php**
- **Purpose**: Main entry point
- **Function**: Redirects to login if not logged in, or dashboard if logged in
- **Access**: `http://localhost/LibrarySystem/`
- **Requires**: Session data from PHP

#### **login.html** ⭐
- **Purpose**: User authentication page
- **Features**:
  - Email input field
  - Password input field
  - Login button
  - Demo credentials display
  - Alert messages
- **Access**: Everyone (no login required)
- **Uses**: JavaScript form validation + AJAX to `login.php`

#### **dashboard.html**
- **Purpose**: Main dashboard after login
- **Shows**: 
  - Statistics cards (Total books, Available, Issued, Returned)
  - Recent books table
  - Quick navigation menu
- **Access**: Logged-in users only
- **Requires**: Session to be active

#### **add_book.html** (Admin Only)
- **Purpose**: Add new books to library
- **Form Fields**:
  - Book Title
  - Author Name
  - Quantity
- **Buttons**: Add Book, Cancel
- **Access**: Admin users only
- **Uses**: `add_book.php` via AJAX

#### **view_books.html**
- **Purpose**: View all books with search functionality
- **Features**:
  - Search by title or author
  - Display books in table format
  - Show availability status
  - Edit/Delete buttons (admin only)
- **Access**: All logged-in users
- **Uses**: `get_books.php` for data

#### **issue_book.html**
- **Purpose**: Issue books to students and manage returns
- **Two Sections**:
  1. Issue Book form (Admin)
     - Select student
     - Select book
     - Set dates
  2. Issued Books table
     - View all transactions
     - Return button for issued books
- **Access**: Admin users only
- **Uses**: Multiple PHP APIs

---

### 🎨 CSS Files

#### **css/styles.css** (Main Stylesheet)
Contains:
- **Global Styles**: Colors, fonts, spacing
- **Header & Navigation**: Sticky header with menu
- **Login Page**: Centered login box with animation
- **Forms**: Input fields, labels, buttons
- **Buttons**: Primary, secondary, success, danger variants
- **Alerts**: Success, error, info messages
- **Tables**: Responsive table styling
- **Cards**: Dashboard stat cards
- **Modals**: Pop-up windows
- **Responsive Design**: Mobile, tablet, desktop breakpoints
- **Animations**: Smooth transitions and effects

**Key Features**:
- CSS Variables for easy customization
- Grid and Flexbox layouts
- Mobile-first responsive design
- Smooth animations
- Modern color scheme

---

### ⚙️ JavaScript Files

#### **js/script.js** (Main JavaScript)

**Major Functions**:

1. **Helper Functions**
   - `showAlert()` - Display notifications
   - `setButtonLoading()` - Show loading state
   - `makeRequest()` - AJAX wrapper function

2. **Authentication**
   - `handleLogin()` - Process login form
   - `validateEmail()` - Validate email format
   - `logout()` - Logout user

3. **Book Management**
   - `loadBooks()` - Fetch and display books
   - `handleAddBook()` - Add new book
   - `deleteBook()` - Delete book
   - `editBook()` - Edit book details
   - `handleSearch()` - Search books

4. **Issue/Return System**
   - `loadIssuedBooks()` - Get all issued books
   - `loadStudents()` - Load students dropdown
   - `handleIssueBook()` - Issue book to student
   - `returnBook()` - Return book

5. **Modal Functions**
   - `openModal()` - Show modal
   - `closeModal()` - Hide modal

6. **Utilities**
   - `isAdmin()` - Check admin role
   - `DOMContentLoaded` - Page initialization

**Key Features**:
- Async/await for AJAX
- Form validation (client-side)
- Real-time user feedback
- Error handling
- Session management

---

### 🔧 PHP Files (Backend API)

#### **php/config.php** (Database Configuration)
- **Purpose**: Single database connection file
- **Contains**: Database credentials and connection
- **Usage**: Included in all other PHP files
- **Important**: Update DB credentials here
- **Functions**: 
  - Establishes MySQL connection
  - Sets character set
  - Starts session
  - Enables error reporting

#### **php/login.php** (Authentication)
- **Endpoint**: `POST /php/login.php`
- **Receives**: JSON with email and password
- **Validates**:
  - Email format
  - Password length
  - Email exists in database
  - Password matches
- **Returns**: JSON with success status and user role
- **Sets**: Session variables if successful

#### **php/logout.php**
- **Endpoint**: `GET /php/logout.php`
- **Function**: Destroys session and redirects to login
- **No parameters needed**

#### **php/add_book.php** (Add Book)
- **Endpoint**: `POST /php/add_book.php`
- **Requires**: Admin role
- **Receives**: JSON with title, author, quantity
- **Validates**: All fields filled, quantity > 0
- **Inserts**: New book into database
- **Returns**: Success/error message

#### **php/get_books.php** (Get Books)
- **Endpoint**: `GET /php/get_books.php?search=term`
- **Optional**: Search parameter for filtering
- **Queries**: All books or filtered by title/author
- **Returns**: JSON array of books with:
  - ID, Title, Author, Quantity, Available Quantity

#### **php/delete_book.php** (Delete Book)
- **Endpoint**: `POST /php/delete_book.php`
- **Requires**: Admin role
- **Receives**: JSON with book_id
- **Validates**: Book exists
- **Deletes**: Book from database
- **Returns**: Success/error message

#### **php/update_book.php** (Update Book)
- **Endpoint**: `POST /php/update_book.php`
- **Requires**: Admin role
- **Receives**: JSON with book_id, title, author, quantity
- **Validates**: All fields present and valid
- **Updates**: Book details in database
- **Returns**: Success/error message

#### **php/issue_book.php** (Issue Book)
- **Endpoint**: `POST /php/issue_book.php`
- **Requires**: Admin role
- **Receives**: JSON with user_id, book_id, dates
- **Validates**: Book available, student exists
- **Operations**:
  1. Check availability
  2. Insert issue record
  3. Decrease available quantity (Transaction)
- **Returns**: Success/error message

#### **php/return_book.php** (Return Book)
- **Endpoint**: `POST /php/return_book.php`
- **Requires**: Admin role
- **Receives**: JSON with issue_id, return_date
- **Validates**: Issue record exists and is issued
- **Operations**:
  1. Mark as returned
  2. Update available quantity (Transaction)
- **Returns**: Success/error message

#### **php/get_issued_books.php** (Get Issued Books)
- **Endpoint**: `GET /php/get_issued_books.php`
- **Requires**: Logged in user
- **Queries**: All issued books with joins
- **Returns**: JSON array with:
  - Issue info, student name, book title, dates, status

#### **php/get_students.php** (Get Students)
- **Endpoint**: `GET /php/get_students.php`
- **Requires**: Admin role
- **Queries**: All students from users table
- **Returns**: JSON array with:
  - Student ID, Name, Email

---

### 🗄️ Database Files

#### **database/database.sql**
Contains:
- CREATE DATABASE statement
- CREATE TABLE statements:
  - `users` table with 3 sample users
  - `books` table with 5 sample books
  - `issued_books` table (empty)
- Sample data INSERT statements
- Foreign key relationships

**Run this file first** to set up database!

---

### 📚 Documentation Files

#### **README.md**
- Complete project overview
- Features list
- Installation guide
- Usage instructions
- Folder structure
- Database schema
- Troubleshooting
- API endpoints

#### **QUICKSTART.md**
- 5-minute quick start
- Essential setup steps
- Demo credentials
- Common tasks
- Quick troubleshooting

#### **SETUP.md**
- Step-by-step setup
- Detailed instructions
- Configuration guide
- Verification tests
- Comprehensive troubleshooting
- Sample data info

#### **PROJECT_STRUCTURE.md** (This file)
- Complete file descriptions
- Function documentation
- Database schema details
- API endpoints reference

---

## 🔄 Data Flow

### User Login Flow:
```
login.html
    ↓
User enters email & password
    ↓
JavaScript validation (script.js)
    ↓
AJAX POST to login.php
    ↓
PHP validates credentials
    ↓
Query database (users table)
    ↓
Set session variables
    ↓
Return JSON response
    ↓
JavaScript redirects to dashboard.html
```

### Book Issue Flow:
```
issue_book.html
    ↓
Admin selects student & book
    ↓
JavaScript validation (script.js)
    ↓
AJAX POST to issue_book.php
    ↓
PHP validates availability
    ↓
Start database transaction
    ↓
Insert into issued_books table
    ↓
Update books table (quantity)
    ↓
Commit transaction
    ↓
Return success/error JSON
    ↓
JavaScript refreshes tables
```

---

## 🔐 Security Features

1. **Session Management**: Checks logged-in status
2. **Role-Based Access**: Admin vs Student checks
3. **Input Validation**: Client + Server side
4. **Prepared Statements**: Prevents SQL injection
5. **Error Handling**: Try-catch blocks
6. **CORS**: JSON responses for AJAX
7. **Database Transactions**: For data consistency

---

## 📊 Database Schema

### users Table
```sql
id (PK)          - Auto increment
name             - varchar(100)
email (Unique)   - varchar(100)
password         - varchar(255)
role             - ENUM('admin', 'student')
created_at       - TIMESTAMP
```

### books Table
```sql
id (PK)                  - Auto increment
title                    - varchar(150)
author                   - varchar(100)
quantity                 - int
available_quantity       - int
created_at               - TIMESTAMP
```

### issued_books Table
```sql
id (PK)           - Auto increment
user_id (FK)      - References users.id
book_id (FK)      - References books.id
issue_date        - DATE
return_date       - DATE (nullable)
status            - ENUM('issued', 'returned')
created_at        - TIMESTAMP
```

---

## 🎯 API Endpoints Reference

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | login.php | No | User login |
| GET | logout.php | Yes | User logout |
| POST | add_book.php | Admin | Add book |
| GET | get_books.php | Yes | Get books |
| POST | delete_book.php | Admin | Delete book |
| POST | update_book.php | Admin | Update book |
| POST | issue_book.php | Admin | Issue book |
| POST | return_book.php | Admin | Return book |
| GET | get_issued_books.php | Yes | Get issued books |
| GET | get_students.php | Admin | Get students |

---

## 🚀 Performance & Optimization

### Already Implemented:
- ✅ Minimized database queries
- ✅ Prepared statements (safe & fast)
- ✅ Session-based authentication
- ✅ Responsive CSS (no unused styles)
- ✅ Efficient JavaScript (ES6+)

### Possible Improvements:
- Add pagination for large tables
- Implement caching
- Add API rate limiting
- Optimize images
- Use CDN for assets

---

## 📝 Code Quality

### Features:
- ✅ Well-commented code
- ✅ Consistent naming conventions
- ✅ Modular functions
- ✅ Error handling
- ✅ Input validation
- ✅ Security best practices
- ✅ Beginner-friendly

---

## 🎓 Learning Path

Recommended order to learn this project:

1. **Read Files**: README.md → QUICKSTART.md
2. **Setup Database**: Run database.sql
3. **Test Login**: Try admin & student login
4. **Explore HTML**: View all page structure
5. **Check CSS**: Understand responsive design
6. **Study JavaScript**: How AJAX calls work
7. **Review PHP**: Back-end logic
8. **Database**: Query structure
9. **Customize**: Make it your own!

---

## 📞 Quick Reference

### Important Credentials:
- Admin: admin@library.com / admin123
- Student: student1@library.com / student123

### Key URLs:
- Login: `http://localhost/LibrarySystem/login.html`
- Dashboard: `http://localhost/LibrarySystem/dashboard.html`
- phpMyAdmin: `http://localhost/phpmyadmin`

### Critical Files to Check:
1. `php/config.php` - Database settings
2. `database/database.sql` - Database setup
3. `js/script.js` - Front-end logic
4. `css/styles.css` - Styling

---

**Complete Project Guide**

Version: 1.0 | Created: April 2024

Ready to use for semester projects and learning! 📚
