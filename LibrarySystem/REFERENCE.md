# 💡 Developer Reference Guide

A quick reference for common code patterns and snippets used in the Library Management System.

---

## 🔍 How to Find Things

### Need to modify login functionality?
- Edit: `login.html` - Form HTML
- Edit: `js/script.js` - Function `handleLogin()`
- Edit: `php/login.php` - Database query

### Need to add a new database field?
- Edit: `database/database.sql` - ALTER TABLE
- Edit: `php/config.php` - Connection
- Update relevant PHP file - Add field to query

### Need to style something?
- Edit: `css/styles.css` - Find the class/selector
- Use CSS variables: `--primary-color`, `--success-color`, etc.

### Need to change HTML structure?
- Edit the `.html` file directly
- Keep the IDs same so JavaScript still works
- Test before deploying

---

## 🛠️ Common Code Snippets

### JavaScript - Make AJAX Request

```javascript
// Simple GET request
const response = await makeRequest('php/get_books.php', 'GET');

// POST request with data
const response = await makeRequest('php/add_book.php', 'POST', {
    title: 'Book Name',
    author: 'Author Name',
    quantity: 5
});

// Handle response
if (response.success) {
    showAlert('Success!', 'success');
} else {
    showAlert(response.message, 'error');
}
```

### JavaScript - Form Validation

```javascript
// Check if value is empty
if (!variable || variable.trim() === '') {
    showAlert('Field cannot be empty!', 'error');
    return;
}

// Check if number is valid
if (parseInt(quantity) <= 0) {
    showAlert('Must be greater than 0!', 'error');
    return;
}

// Check email format
if (!validateEmail(email)) {
    showAlert('Invalid email!', 'error');
    return;
}
```

### PHP - Check User Authentication

```php
// At start of any PHP file
require_once 'config.php';

// Check if logged in
if (!isset($_SESSION['logged_in'])) {
    echo json_encode(['success' => false, 'message' => 'Not logged in!']);
    exit();
}

// Check if admin
if ($_SESSION['role'] != 'admin') {
    echo json_encode(['success' => false, 'message' => 'Admin only!']);
    exit();
}
```

### PHP - Database Query

```php
// Prepare statement (safe from SQL injection)
$query = "SELECT * FROM books WHERE title LIKE ?";
$stmt = $conn->prepare($query);

// Bind parameters
$search = "%{$searchTerm}%";
$stmt->bind_param("s", $search);

// Execute and get results
$stmt->execute();
$result = $stmt->get_result();

// Fetch results
while ($row = $result->fetch_assoc()) {
    // Do something with $row
}

// Close statement
$stmt->close();
```

### PHP - Insert Data

```php
// Insert into database
$query = "INSERT INTO books (title, author, quantity, available_quantity) VALUES (?, ?, ?, ?)";
$stmt = $conn->prepare($query);

// Bind parameters: "ssii" = string, string, int, int
$stmt->bind_param("ssii", $title, $author, $quantity, $quantity);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Added!']);
} else {
    echo json_encode(['success' => false, 'message' => $stmt->error]);
}

$stmt->close();
```

### PHP - Database Transaction

```php
// For complex operations, use transactions
$conn->begin_transaction();

try {
    // Operation 1
    $stmt1->execute();
    
    // Operation 2
    $stmt2->execute();
    
    // If all success
    $conn->commit();
    echo json_encode(['success' => true]);
} catch (Exception $e) {
    // If any error, rollback all
    $conn->rollback();
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
```

### HTML - Form Element

```html
<!-- Text input -->
<input type="text" id="title" placeholder="Book Title" required>

<!-- Email input -->
<input type="email" id="email" placeholder="Email" required>

<!-- Password input -->
<input type="password" id="password" placeholder="Password" required>

<!-- Date input -->
<input type="date" id="issueDate" required>

<!-- Number input -->
<input type="number" id="quantity" min="1" required>

<!-- Select dropdown -->
<select id="studentSelect" required>
    <option value="">Select Student</option>
    <option value="1">Student 1</option>
    <option value="2">Student 2</option>
</select>

<!-- Button -->
<button type="submit" class="btn-primary">Submit</button>
```

### CSS - Responsive Design

```css
/* Desktop first */
.container {
    width: 1200px;
}

/* Tablet */
@media (max-width: 768px) {
    .container {
        width: 100%;
        padding: 0 1rem;
    }
}

/* Mobile */
@media (max-width: 480px) {
    .container {
        width: 100%;
        padding: 0 0.5rem;
    }
}
```

---

## 🔧 How to Modify Features

### Add a New User Role

1. **Database**: Update `users` table
   ```sql
   ALTER TABLE users MODIFY COLUMN role ENUM('admin', 'student', 'librarian');
   ```

2. **PHP**: Check role in files
   ```php
   if ($_SESSION['role'] == 'librarian') {
       // Do something
   }
   ```

3. **HTML**: Show/hide elements based on role
   ```javascript
   if (userRole == 'librarian') {
       document.getElementById('librarianFeature').style.display = 'block';
   }
   ```

### Add a New Table Column (e.g., email to books)

1. **Database**: Add column
   ```sql
   ALTER TABLE books ADD COLUMN email VARCHAR(100);
   ```

2. **PHP Get Function**: Include new field
   ```php
   $query = "SELECT id, title, author, email FROM books";
   ```

3. **HTML Form**: Add input field
   ```html
   <input type="email" id="bookEmail" placeholder="Email">
   ```

4. **JavaScript**: Send in form data
   ```javascript
   email: document.getElementById('bookEmail').value
   ```

### Add Modal Popup

1. **HTML**: Add modal HTML
   ```html
   <div id="myModal" class="modal">
       <div class="modal-content">
           <span class="close" onclick="closeModal('myModal')">&times;</span>
           <h2>Modal Title</h2>
           <p>Modal content here</p>
       </div>
   </div>
   ```

2. **JavaScript**: Open/close modal
   ```javascript
   openModal('myModal');  // Show
   closeModal('myModal'); // Hide
   ```

3. **CSS**: Already styled in styles.css

---

## 📊 Database SQL Snippets

### View all books with their issues
```sql
SELECT b.title, u.name, ib.issue_date, ib.return_date
FROM books b
JOIN issued_books ib ON b.id = ib.book_id
JOIN users u ON ib.user_id = u.id;
```

### Find overdue books
```sql
SELECT b.title, u.name, ib.issue_date
FROM books b
JOIN issued_books ib ON b.id = ib.book_id
JOIN users u ON ib.user_id = u.id
WHERE ib.return_date IS NULL AND ib.issue_date < DATE_SUB(NOW(), INTERVAL 7 DAY);
```

### Count books by author
```sql
SELECT author, COUNT(*) as book_count
FROM books
GROUP BY author;
```

### Get student with most borrowed books
```sql
SELECT u.name, COUNT(ib.id) as borrowed_count
FROM users u
JOIN issued_books ib ON u.id = ib.user_id
GROUP BY u.id
ORDER BY borrowed_count DESC
LIMIT 1;
```

---

## 🎨 CSS Classes Reference

### Common Classes to Use:

```html
<!-- Buttons -->
<button class="btn-primary">Primary Button</button>
<button class="btn-success">Success Button</button>
<button class="btn-danger">Delete Button</button>
<button class="btn-warning">Edit Button</button>

<!-- Alerts -->
<div class="alert alert-success">Success message</div>
<div class="alert alert-error">Error message</div>
<div class="alert alert-info">Info message</div>

<!-- Badges (for status) -->
<span class="badge badge-available">Available</span>
<span class="badge badge-unavailable">Unavailable</span>
<span class="badge badge-issued">Issued</span>
<span class="badge badge-returned">Returned</span>

<!-- Layout -->
<div class="container">Content</div>
<div class="flex">Flexbox layout</div>
<div class="w-full">Full width</div>
<div class="text-center">Centered text</div>

<!-- Spacing -->
<div class="mt-2">Margin top</div>
<div class="mb-3">Margin bottom</div>
```

---

## 🔐 Security Best Practices Used

### Input Validation
```php
// Always validate input
$email = isset($_POST['email']) ? trim($_POST['email']) : '';
if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    return error('Invalid email');
}
```

### Prevent SQL Injection
```php
// Use prepared statements
$stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
```

### Check Authorization
```php
// Always check user role
if ($_SESSION['role'] != 'admin') {
    http_response_code(403);
    exit();
}
```

---

## 🐛 Debugging Tips

### Enable Error Logging
```php
// In config.php, ensure error reporting is on
error_reporting(E_ALL);
ini_set('display_errors', 1);
```

### Check Browser Console
- Press F12
- Go to Console tab
- Look for JavaScript errors

### Check Network Tab
- Press F12
- Go to Network tab
- Click on API call
- Check request/response

### Check PHP Errors
- Look in web server error logs
- Or add logging to PHP files

### Test with Sample Data
- Use demo login credentials
- Add test book
- Test all functions

---

## 📚 Useful JavaScript Methods

```javascript
// Get element
document.getElementById('id');
document.querySelectorAll('.class');

// Show/hide element
element.style.display = 'block';     // Show
element.style.display = 'none';      // Hide
element.classList.add('hidden');     // Hide with class

// Add event listener
element.addEventListener('click', function() {});

// Get form values
document.getElementById('input').value;

// Set timeout
setTimeout(() => { /* code */ }, 3000);

// Format date
new Date().toISOString().split('T')[0];  // YYYY-MM-DD

// Parse JSON
JSON.parse(jsonString);
JSON.stringify(object);
```

---

## 📚 Useful PHP Methods

```php
// Check if value exists
isset($variable);      // Defined and not null
empty($variable);      // Empty string, 0, false, null, etc.

// String operations
trim($string);         // Remove whitespace
strlen($string);       // String length
strtolower($string);   // Lowercase
strtoupper($string);   // Uppercase
strpos($haystack, 'needle'); // Find in string

// Type casting
(int)$variable;        // Cast to integer
(string)$variable;     // Cast to string
(array)$variable;      // Cast to array

// Array operations
count($array);         // Array count
array_keys($array);    // Get keys
in_array('value', $array); // Check if exists

// Date/Time
date('Y-m-d');        // Current date
time();                // Current timestamp
strtotime('date');     // Parse date

// Database
$conn->prepare($sql);         // Prepare statement
$stmt->bind_param();          // Bind parameters
$stmt->execute();             // Execute
$result->fetch_assoc();       // Get row
$result->num_rows;            // Row count
```

---

## 🎯 Common Patterns

### Show Loading State
```javascript
// Show loading
button.disabled = true;
button.textContent = 'Loading...';

// Hide loading
button.disabled = false;
button.textContent = 'Submit';
```

### Handle Async Operations
```javascript
// Wait for response
const response = await makeRequest(url, 'POST', data);

// Check success
if (response.success) {
    showAlert('Success!', 'success');
    // Refresh data
    loadBooks();
} else {
    showAlert(response.message, 'error');
}
```

### Conditional Display
```html
<!-- Show for admin -->
<div id="adminFeature">
    Admin only feature
</div>

<script>
if (userRole === 'admin') {
    document.getElementById('adminFeature').style.display = 'block';
}
</script>
```

---

## 📋 Checklist Before Submitting

- [ ] All files created and organized
- [ ] Database.sql runs without errors
- [ ] Login works with demo credentials
- [ ] Admin can add books
- [ ] Admin can delete books
- [ ] Admin can issue books
- [ ] Admin can return books
- [ ] Student can view books
- [ ] Search functionality works
- [ ] Responsive design works on mobile
- [ ] No JavaScript errors in console
- [ ] All PHP files use prepared statements
- [ ] Session management works
- [ ] Code is well-commented
- [ ] README documentation complete

---

## 🎓 Final Notes

This project demonstrates:
- ✅ Full-stack web development
- ✅ Database design
- ✅ Frontend & Backend integration
- ✅ User authentication
- ✅ CRUD operations
- ✅ Responsive design
- ✅ Best practices

Keep learning and improve your skills! 📚

---

**Reference Guide v1.0** | April 2024
