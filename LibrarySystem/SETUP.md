# 📋 Complete Setup Instructions

## 🎯 Overview
This guide will help you set up the Library Management System step-by-step. Follow all steps carefully!

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:
- [ ] XAMPP, WAMP, or LAMP installed
- [ ] Apache web server
- [ ] MySQL database server
- [ ] PHP 7.0 or higher
- [ ] Modern web browser (Chrome, Firefox, Edge, etc.)

---

## 🔧 Step 1: Prepare Your Environment

### For Windows (XAMPP):
1. Download XAMPP from https://www.apachefriends.org/
2. Install it to `C:\xampp` (default location)
3. Make sure these are installed:
   - Apache
   - MySQL
   - PHP

### For Windows (WAMP):
1. Download WAMP from https://www.wampserver.com/
2. Install to `C:\wamp64` (or your preferred location)
3. Start WAMP from system tray

### For Linux (LAMP):
Already built-in on Linux. Just verify:
```bash
sudo systemctl start apache2
sudo systemctl start mysql
```

---

## 📂 Step 2: Copy Project Files

### Option A: Manual Copy
1. Find the `LibrarySystem` folder
2. Copy the entire folder to:
   - **XAMPP**: `C:\xampp\htdocs\LibrarySystem`
   - **WAMP**: `C:\wamp64\www\LibrarySystem`
   - **LAMP**: `/var/www/html/LibrarySystem`

### Option B: Using Terminal/Command Prompt
```bash
# Windows XAMPP
copy "path\to\LibrarySystem" "C:\xampp\htdocs\"

# Windows WAMP
copy "path\to\LibrarySystem" "C:\wamp64\www\"

# Linux
sudo cp -r LibrarySystem /var/www/html/
```

---

## ✅ Step 3: Start Web Services

### Using XAMPP (Windows):
1. Open XAMPP Control Panel
2. Click "Start" next to Apache
3. Click "Start" next to MySQL
4. Look for ✅ green indicators

### Using WAMP (Windows):
1. Click WAMP icon in system tray
2. Check that icon is green (all running)
3. If not green, click on it and start services

### Using Linux:
```bash
sudo systemctl start apache2
sudo systemctl start mysql
```

---

## 🗄️ Step 4: Create Database

### Method 1: Using phpMyAdmin (Easiest)

1. Open browser and go to: `http://localhost/phpmyadmin`
2. You should see phpMyAdmin dashboard
3. Click "SQL" tab at top
4. Open file: `LibrarySystem/database/database.sql`
5. Copy all the code
6. Paste it in phpMyAdmin SQL tab
7. Click "Go" or "Execute" button
8. ✅ Database should be created with sample data

### Method 2: Using Command Line

**Windows:**
```bash
cd C:\xampp\mysql\bin
mysql -u root -p
# Press Enter (no password usually)
# Paste content of database/database.sql
```

**Linux:**
```bash
mysql -u root -p
# Enter password if you have one
# Paste content of database/database.sql
```

### Method 3: Verify Database Created
1. In phpMyAdmin, you should see `library_system` database
2. Click on it
3. You should see 3 tables:
   - users
   - books
   - issued_books

---

## 🔐 Step 5: Configure Database Connection

The default settings should work! But if not:

1. Open file: `LibrarySystem/php/config.php`
2. Check these settings:

```php
define('DB_HOST', 'localhost');      // Leave as is
define('DB_USER', 'root');           // MySQL username
define('DB_PASS', '');               // MySQL password (empty if none)
define('DB_NAME', 'library_system'); // Database name
```

**Common Issues:**
- If MySQL has password, add it to `DB_PASS`
- If MySQL is not on localhost, change `DB_HOST`
- Database name MUST be `library_system`

---

## 🌐 Step 6: Test Installation

### Test 1: Can you access the login page?
1. Open browser
2. Go to: `http://localhost/LibrarySystem/login.html`
3. You should see a beautiful login form
4. If not, check file paths

### Test 2: Can you login?
1. Try logging in with these credentials:
   - Email: `admin@library.com`
   - Password: `admin123`
2. If login fails, check:
   - Database is created
   - config.php has correct credentials
   - MySQL is running

### Test 3: Can you see books?
1. After login, click "View Books"
2. You should see 5 sample books
3. If empty, database wasn't created properly

---

## ✨ Step 7: First Use

### Create New Book (Admin):
1. Login as admin
2. Click "Add Book"
3. Enter:
   - Title: "My Test Book"
   - Author: "Test Author"
   - Quantity: 3
4. Click "Add Book"
5. Success! Book appears in "View Books"

### Search Books:
1. Go to "View Books"
2. Type book title or author in search box
3. Click "Search"
4. Results appear instantly

### Issue Book (Admin):
1. Go to "Issue Book"
2. Select a student
3. Select a book
4. Set issue date
5. Click "Issue Book"
6. Check "Issued Books Management" to see transaction

---

## 🐛 Troubleshooting

### ❌ Problem: "Connection failed" error

**Cause**: Database or MySQL not running

**Solution**:
1. Start MySQL in XAMPP/WAMP
2. Check database credentials in `config.php`
3. Run database.sql again

---

### ❌ Problem: Login page loads but login fails

**Cause**: Database not created or wrong credentials

**Solution**:
1. Verify database was created (check phpMyAdmin)
2. Verify users table has data:
   ```sql
   SELECT * FROM users;
   ```
3. If empty, run database.sql again

---

### ❌ Problem: Books table is empty

**Cause**: Database not properly initialized

**Solution**:
1. Open phpMyAdmin
2. Delete `library_system` database
3. Run database.sql from scratch
4. Refresh page

---

### ❌ Problem: File upload is slow or not working

**Cause**: Large files or server issues

**Solution**:
1. Increase PHP limits in `php.ini`
2. Restart Apache
3. Try with smaller files

---

### ❌ Problem: "Fatal error: Call to undefined function"

**Cause**: PHP version too old or missing extension

**Solution**:
1. Check PHP version: `http://localhost/phpmyadmin` (should show version)
2. Must be PHP 7.0 or higher
3. Ensure MySQL extension is enabled

---

## 🔍 How to Check Configuration

### Check PHP Version:
1. Create file `info.php` in `htdocs/LibrarySystem/`
2. Add this code:
   ```php
   <?php phpinfo(); ?>
   ```
3. Open: `http://localhost/LibrarySystem/info.php`

### Check Database Connection:
1. Go to: `http://localhost/phpmyadmin`
2. Should connect without errors
3. If error, MySQL might not be running

### Check Files Uploaded:
1. Look in folder: check all files exist
2. Verify folder structure matches README
3. Don't modify file names!

---

## 📚 Sample Data

### Default Users:
| Email | Password | Role |
|-------|----------|------|
| admin@library.com | admin123 | Admin |
| student1@library.com | student123 | Student |
| student2@library.com | student123 | Student |

### Sample Books:
1. The Great Gatsby - F. Scott Fitzgerald
2. To Kill a Mockingbird - Harper Lee
3. 1984 - George Orwell
4. Pride and Prejudice - Jane Austen
5. The Hobbit - J.R.R. Tolkien

---

## 🎯 Next Steps

After successful setup:
1. ✅ Explore admin features
2. ✅ Add more books
3. ✅ Create more students
4. ✅ Issue and return books
5. ✅ Test search functionality
6. ✅ Review the code
7. ✅ Customize for your needs

---

## 🎓 What to Learn

This project covers:
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: PHP 7+ with OOP
- **Database**: MySQL with relationships
- **API**: RESTful AJAX calls
- **Best Practices**: MVC-like structure, validation, error handling

---

## 📞 Quick Support

**Can't access login page?**
- Check URL: `http://localhost/LibrarySystem/login.html`
- Check Apache is running
- Check files are copied to correct folder

**Login fails?**
- Try: admin@library.com / admin123
- Check database exists and has data
- Check config.php credentials

**Pages load but nothing happens?**
- Open browser console: F12 → Console tab
- See error messages
- Check PHP error logs

**Need more help?**
- Read README.md in project
- Check code comments
- Review QUICKSTART.md

---

## ✅ Checklist Before Starting

- [ ] Apache running (green indicator)
- [ ] MySQL running (green indicator)
- [ ] Database created (see in phpMyAdmin)
- [ ] Files copied to htdocs/www
- [ ] config.php has correct DB credentials
- [ ] Can access login page
- [ ] Can login with demo credentials
- [ ] Can see books on View Books page

---

## 🎉 You're All Set!

Congratulations! Your Library Management System is ready to use.

**Start here**: `http://localhost/LibrarySystem/login.html`

**Happy Coding! 📚**

---

**Version**: 1.0  
**Last Updated**: April 2024  
**Difficulty**: Beginner-Friendly ⭐⭐☆
