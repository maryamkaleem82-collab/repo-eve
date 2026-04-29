# 📚 Library Management System

A complete web-based Library Management System built with HTML, CSS, JavaScript, PHP, and MySQL. Perfect for a semester project!

## 🎯 Features

### User Authentication
- ✅ Login system for Admin and Student
- ✅ Email and password validation
- ✅ Error messages for invalid login
- ✅ Session management

### Admin Features
- ✅ Add new books (title, author, quantity)
- ✅ Update book details
- ✅ Delete books
- ✅ View all books in table format
- ✅ Issue books to students
- ✅ Track issued and returned books

### Student Features
- ✅ View available books
- ✅ Search books by title or author
- ✅ See book availability status

### Book Management
- ✅ Issue book system with issue and return dates
- ✅ Track issued books with student details
- ✅ Mark books as returned
- ✅ Automatic quantity updates

## 📁 Folder Structure

```
LibrarySystem/
├── css/
│   └── styles.css           # Modern responsive styling
├── js/
│   └── script.js            # JavaScript for validation & AJAX
├── php/
│   ├── config.php           # Database connection
│   ├── login.php            # User authentication
│   ├── logout.php           # Session destroy
│   ├── add_book.php         # Add new book
│   ├── get_books.php        # Retrieve books
│   ├── delete_book.php      # Delete book
│   ├── update_book.php      # Update book details
│   ├── issue_book.php       # Issue book to student
│   ├── return_book.php      # Mark book as returned
│   ├── get_issued_books.php # Get all issued books
│   └── get_students.php     # Get all students
├── database/
│   └── database.sql         # SQL database setup
├── login.html               # Login page
├── dashboard.html           # Dashboard/home page
├── add_book.html            # Add book page (Admin)
├── view_books.html          # View books page
├── issue_book.html          # Issue/Return book page
└── README.md                # This file
```

## 🚀 Installation & Setup

### Prerequisites
- PHP 7.0 or higher
- MySQL 5.6 or higher
- Web Server (Apache, NGINX, etc.)
- Any modern web browser

### Step 1: Download/Extract Files
Extract the `LibrarySystem` folder to your web server directory:
- **XAMPP**: `C:\xampp\htdocs\LibrarySystem`
- **WAMP**: `C:\wamp64\www\LibrarySystem`
- **LAMP**: `/var/www/html/LibrarySystem`

### Step 2: Create Database

1. Open MySQL/PhpMyAdmin
2. Open the file `database/database.sql`
3. Run all SQL queries to create database and tables
4. Sample data will be automatically inserted

Alternatively, manually run:
```sql
CREATE DATABASE library_system;
USE library_system;
-- Then paste contents of database/database.sql
```

### Step 3: Configure PHP Connection

Edit `php/config.php` and update database credentials:

```php
define('DB_HOST', 'localhost');  // Your database host
define('DB_USER', 'root');       // Your MySQL username
define('DB_PASS', '');           // Your MySQL password
define('DB_NAME', 'library_system'); // Database name
```

### Step 4: Access the System

Open your browser and go to:
```
http://localhost/LibrarySystem/login.html
```

## 👤 Demo Credentials

### Admin Login
- **Email**: admin@library.com
- **Password**: admin123

### Student Login
- **Email**: student1@library.com
- **Password**: student123

## 📖 How to Use

### For Admin Users

1. **Login**: Use admin credentials
2. **Add Books**: 
   - Click "Add Book" from navigation
   - Fill title, author, and quantity
   - Click "Add Book"
3. **View Books**: 
   - Click "View Books" to see all books
   - Can edit or delete books
4. **Issue Book**:
   - Click "Issue Book"
   - Select student and book
   - Set issue and return dates
   - Click "Issue Book"
5. **Return Book**:
   - Go to "Return Book" section
   - Find the issued book
   - Click "Return" button
   - Confirm return date

### For Student Users

1. **Login**: Use student credentials
2. **View Books**:
   - See all available books
   - Search by title or author
   - Check book availability

## 🎨 User Interface

- **Modern Design**: Clean, professional interface
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Color Scheme**: Blue primary color with green (success) and red (danger)
- **Easy Navigation**: Intuitive menu and buttons
- **Form Validation**: Client-side and server-side validation
- **Alert Messages**: Real-time feedback for user actions

## 🔐 Security Features

- ✅ Session management
- ✅ Input validation (client & server)
- ✅ Prepared statements to prevent SQL injection
- ✅ Role-based access control
- ✅ Error handling and logging
- ✅ CORS-friendly AJAX requests

## 📊 Database Tables

### users
- id (Primary Key)
- name
- email (Unique)
- password
- role (admin/student)
- created_at

### books
- id (Primary Key)
- title
- author
- quantity
- available_quantity
- created_at

### issued_books
- id (Primary Key)
- user_id (Foreign Key)
- book_id (Foreign Key)
- issue_date
- return_date
- status (issued/returned)
- created_at

## 🛠️ Technical Details

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with flexbox and grid
- **JavaScript**: Vanilla JS with async/await for AJAX

### Backend
- **PHP**: Server-side logic and database operations
- **MySQL**: Data persistence
- **JSON**: Data exchange format

### API Endpoints (PHP)

```
POST   /php/login.php              - User authentication
POST   /php/logout.php             - Destroy session
POST   /php/add_book.php           - Add new book (Admin)
GET    /php/get_books.php          - Get all books with search
POST   /php/delete_book.php        - Delete book (Admin)
POST   /php/update_book.php        - Update book (Admin)
POST   /php/issue_book.php         - Issue book to student (Admin)
POST   /php/return_book.php        - Mark book as returned (Admin)
GET    /php/get_issued_books.php   - Get all issued books
GET    /php/get_students.php       - Get all students (Admin)
```

## 💡 Code Features

- **Comments**: All code is well-commented for easy understanding
- **Error Handling**: Comprehensive error messages
- **Responsive**: Mobile-friendly design
- **Modular**: Separate files for different concerns
- **DRY Principle**: Reusable functions and components
- **Best Practices**: Follows web development standards

## 🐛 Troubleshooting

### Issue: "Connection failed" error
**Solution**: 
- Check database credentials in `php/config.php`
- Ensure MySQL server is running
- Verify database name is correct

### Issue: File uploads not working
**Solution**: 
- Check file permissions on server
- Ensure directory is writable

### Issue: Session not working
**Solution**: 
- Confirm PHP session settings in `php.ini`
- Check browser cookies are enabled
- Verify `session_start()` is called

### Issue: Pages not loading
**Solution**: 
- Clear browser cache
- Check file paths are correct
- Verify web server is running

## 📝 Notes for Improvement

For production, consider:
1. Use password hashing (password_hash, password_verify)
2. Implement CSRF token protection
3. Add email verification
4. Use prepared statements (already done)
5. Implement rate limiting
6. Add logging system
7. Use HTTPS
8. Add API authentication

## 📄 License

This project is free to use for educational purposes. Modify as needed for your semester project!

## 👨‍💻 Credits

Created as a semester project for learning web development with full-stack technologies (HTML, CSS, JavaScript, PHP, MySQL).

## 📧 Support

For any issues or questions, refer to the code comments or reach out to your instructor.

---

**Happy Learning! 📚**

Last Updated: April 2024
Version: 1.0
