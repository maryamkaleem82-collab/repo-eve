# 🚀 Quick Start Guide - Library Management System

Follow these steps to get your Library Management System running!

## ⚡ Quick Setup (5 Minutes)

### Step 1: Place Files in Web Server
Copy the `LibrarySystem` folder to:
- **XAMPP**: `C:\xampp\htdocs\`
- **WAMP**: `C:\wamp64\www\`
- **LAMP**: `/var/www/html/`

### Step 2: Start Services
1. Start **Apache** (from XAMPP/WAMP Control Panel)
2. Start **MySQL** (from XAMPP/WAMP Control Panel)

### Step 3: Create Database
1. Open **phpMyAdmin**: `http://localhost/phpmyadmin`
2. Click "New" OR go to "SQL" tab
3. Copy all code from `database/database.sql`
4. Paste and click "Go/Execute"
5. ✅ Database created!

### Step 4: Access Application
Open browser and go to:
```
http://localhost/LibrarySystem/login.html
```

### Step 5: Login with Demo Credentials
- **Admin**: admin@library.com / admin123
- **Student**: student1@library.com / student123

---

## 🔧 Configuration

### Database Connection
Edit `php/config.php` if needed:

```php
define('DB_HOST', 'localhost');      // Usually localhost
define('DB_USER', 'root');           // Default MySQL user
define('DB_PASS', '');               // Leave empty if no password
define('DB_NAME', 'library_system'); // Database name
```

**Note**: If your MySQL has a password, add it in `DB_PASS`.

---

## 📚 Feature Overview

### 📌 Admin Dashboard
- View total books, available books, issued books
- Add new books to library
- Edit or delete books
- Issue books to students
- Track book returns
- View all transactions

### 👨‍🎓 Student Dashboard
- View available books
- Search books by title or author
- See book status
- View library dashboard

---

## 🎯 Common Tasks

### Add a Book (Admin Only)
1. Click "Add Book" in menu
2. Enter book details:
   - Title: "Book Name"
   - Author: "Author Name"
   - Quantity: "5"
3. Click "Add Book"
4. ✅ Book added!

### Issue a Book (Admin Only)
1. Click "Issue Book" in menu
2. Select student from dropdown
3. Select book from dropdown
4. Set issue date
5. (Optional) Set return date
6. Click "Issue Book"
7. ✅ Book issued! Quantity auto-updates

### Return a Book (Admin Only)
1. Go to "Issued Books Management" section
2. Find the book in the table
3. Click "Return" button
4. Enter return date
5. ✅ Book returned! Quantity updates

### Search Books (All Users)
1. Go to "View Books"
2. Enter search term in search box
3. Click "Search" button
4. Results filtered by title or author

---

## ⚙️ Troubleshooting

### ❌ "Cannot connect to database"
**Check**:
1. MySQL is running
2. Database credentials in `config.php` are correct
3. Database `library_system` exists

**Fix**: Run `database/database.sql` again

### ❌ "Page not found" or 404 error
**Check**:
1. Files are in correct folder
2. Web server (Apache) is running
3. URL is correct: `http://localhost/LibrarySystem/`

**Fix**: Verify folder structure

### ❌ "Login not working"
**Check**:
1. Email is correct
2. Password is correct (case-sensitive)
3. Session is enabled in PHP

**Demo credentials**:
- admin@library.com / admin123
- student1@library.com / student123

### ❌ "Book quantity not updating"
**Possible causes**:
1. Database transaction error
2. Permission issue

**Fix**: Check database/database.sql was run correctly

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `login.html` | Login page for all users |
| `dashboard.html` | Main dashboard with statistics |
| `add_book.html` | Add new books (Admin) |
| `view_books.html` | View all books with search |
| `issue_book.html` | Issue & return books |
| `php/config.php` | Database configuration |
| `php/*.php` | Backend API endpoints |
| `database/database.sql` | Database setup script |

---

## 💾 Database Overview

Three main tables:

**1. users** (Store login credentials)
- admin@library.com (Admin)
- student1@library.com (Student)
- student2@library.com (Student)

**2. books** (Store book information)
- 5 sample books included
- Add more via admin panel

**3. issued_books** (Track transactions)
- Records who borrowed which book
- Stores issue and return dates
- Shows status (issued/returned)

---

## 🎨 Customization

### Change Application Name
1. Edit `login.html` line 10: `<h1>Your Name - Library System</h1>`
2. Edit `dashboard.html` line 12: `<h1>Your Name - Library System</h1>`

### Change Colors
Edit `css/styles.css`:
```css
:root {
    --primary-color: #2563eb;      /* Blue */
    --success-color: #16a34a;      /* Green */
    --danger-color: #dc2626;       /* Red */
}
```

### Add More Students
1. Open phpMyAdmin
2. Go to `users` table
3. Insert new row with role='student'
4. Or run SQL:
```sql
INSERT INTO users (name, email, password, role) 
VALUES ('New Student', 'email@library.com', 'password123', 'student');
```

---

## ✨ Features Explained

### Authentication
- Secure login with email and password
- Separate admin and student roles
- Session-based authentication

### Book Management
- Add unlimited books
- Track quantity available
- Automatic quantity updates on issue/return

### Issue/Return System
- Record who borrowed what book
- Track issue and return dates
- See overdue books
- Automatic quantity management

### Search & Filter
- Search by book title
- Search by author name
- Real-time search results

---

## 📞 Need Help?

### Check These First:
1. ✅ Web server running? (Apache)
2. ✅ MySQL running?
3. ✅ Database created? (Run SQL)
4. ✅ Files in correct folder?
5. ✅ Using correct URL?

### Still stuck?
- Check browser console (F12) for errors
- Check PHP error logs
- Verify database credentials
- Read code comments for details

---

## 🎓 Learning Resources

This project covers:
- ✅ HTML5 semantic markup
- ✅ CSS3 responsive design
- ✅ JavaScript (async/await, DOM manipulation)
- ✅ PHP (OOP, sessions, prepared statements)
- ✅ MySQL (queries, relationships, transactions)
- ✅ AJAX (RESTful API calls)

---

## 🚀 Ready to Start?

1. ✅ Copy files to web folder
2. ✅ Start Apache & MySQL
3. ✅ Create database
4. ✅ Open login.html
5. ✅ Login with demo credentials
6. ✅ Explore and enjoy!

---

**Happy Learning! 📚**

**Version**: 1.0 | **Last Updated**: April 2024
