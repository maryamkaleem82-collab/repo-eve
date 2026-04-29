/*
 * Library Management System - Main JavaScript
 * Handles form validation, AJAX calls, and interactivity
 */

// ======================== HELPER FUNCTIONS ========================

/**
 * Show alert message
 * @param {string} message - Alert message
 * @param {string} type - Alert type (success, error, info)
 */
function showAlert(message, type = 'info') {
    const alertBox = document.getElementById('alertBox');
    if (!alertBox) return;

    alertBox.className = `alert alert-${type} show`;
    alertBox.innerHTML = message;

    // Auto-hide after 3 seconds
    setTimeout(() => {
        alertBox.classList.remove('show');
    }, 3000);
}

/**
 * Show loading state on button
 * @param {element} button - Button element
 * @param {boolean} isLoading - Loading state
 */
function setButtonLoading(button, isLoading) {
    if (isLoading) {
        button.disabled = true;
        button.innerHTML = '<span>Loading...</span>';
    } else {
        button.disabled = false;
        button.innerHTML = button.dataset.originalText || 'Submit';
    }
}

/**
 * Make AJAX request
 * @param {string} url - URL to send request
 * @param {string} method - HTTP method (GET, POST, etc.)
 * @param {object} data - Data to send
 * @returns {Promise} - Promise object
 */
async function makeRequest(url, method = 'GET', data = null) {
    try {
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        if (data && method !== 'GET') {
            options.body = JSON.stringify(data);
        }

        const response = await fetch(url, options);
        const result = await response.json();

        return result;
    } catch (error) {
        console.error('AJAX Error:', error);
        showAlert('An error occurred. Please try again.', 'error');
        return { success: false, message: error.message };
    }
}

// ======================== LOGIN & SIGNUP PAGE ========================

/**
 * Switch between login and signup tabs
 */
function switchTab(tab) {
    // Hide all tabs
    document.getElementById('loginTab').classList.remove('active');
    document.getElementById('signupTab').classList.remove('active');
    
    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tab + 'Tab').classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    // Clear alert
    document.getElementById('alertBox').innerHTML = '';
}

/**
 * Handle login form submission
 */
async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const loginBtn = event.target.querySelector('button');

    // Validation
    if (!email || !password) {
        showAlert('براہ کرم تمام معلومات بھریں! (Please fill all fields!)', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showAlert('براہ کرم درست ای میل درج کریں! (Please enter a valid email!)', 'error');
        return;
    }

    if (password.length < 6) {
        showAlert('پاس ورڈ کم از کم 6 حروف ہونا چاہیے! (Password must be at least 6 characters!)', 'error');
        return;
    }

    // Save original button text
    loginBtn.dataset.originalText = loginBtn.innerHTML;
    setButtonLoading(loginBtn, true);

    // Send login request
    const response = await makeRequest('php/login.php', 'POST', {
        email: email,
        password: password
    });

    setButtonLoading(loginBtn, false);

    if (response.success) {
        showAlert('لاگ ان کامیاب! (Login successful! Redirecting...)', 'success');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        showAlert(response.message || 'لاگ ان ناکام! (Login failed!)', 'error');
    }
}

/**
 * Handle signup form submission
 */
async function handleSignup(event) {
    event.preventDefault();

    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value.trim();
    const confirmPassword = document.getElementById('regConfirmPassword').value.trim();
    const signupBtn = event.target.querySelector('button');

    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showAlert('براہ کرم تمام خانے بھریں! (Please fill all fields!)', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showAlert('براہ کرم درست ای میل درج کریں! (Please enter a valid email!)', 'error');
        return;
    }

    if (password.length < 6) {
        showAlert('پاس ورڈ کم از کم 6 حروف ہونا چاہیے! (Password must be at least 6 characters!)', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showAlert('پاس ورڈ مماثل نہیں! (Passwords do not match!)', 'error');
        return;
    }

    // Save original button text
    signupBtn.dataset.originalText = signupBtn.innerHTML;
    setButtonLoading(signupBtn, true);

    // Send signup request
    const response = await makeRequest('php/register.php', 'POST', {
        name: name,
        email: email,
        password: password,
        confirmPassword: confirmPassword
    });

    setButtonLoading(signupBtn, false);

    if (response.success) {
        showAlert(response.message || 'رجسٹریشن کامیاب! (Registration successful!)', 'success');
        
        // Clear form
        document.getElementById('signupForm').reset();
        
        // Switch to login tab after 2 seconds
        setTimeout(() => {
            switchTab('login');
            
            // Pre-fill email for convenience
            document.getElementById('email').value = email;
            document.getElementById('email').focus();
        }, 2000);
    } else {
        showAlert(response.message || 'رجسٹریشن ناکام! (Registration failed!)', 'error');
    }
}

// ======================== EMAIL VALIDATION ========================

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ======================== BOOK MANAGEMENT ========================

/**
 * Load and display all books
 */
async function loadBooks(searchTerm = '') {
    const tableBody = document.getElementById('booksTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = '<tr><td colspan="6" class="text-center">Loading...</td></tr>';

    let url = 'php/get_books.php';
    if (searchTerm) {
        url += '?search=' + encodeURIComponent(searchTerm);
    }

    const response = await makeRequest(url, 'GET');

    if (response.success && response.books.length > 0) {
        let html = '';
        response.books.forEach(book => {
            const available = book.available_quantity > 0;
            const badgeClass = available ? 'badge-available' : 'badge-unavailable';
            const badgeText = available ? 'Available' : 'Unavailable';

            html += `
                <tr>
                    <td>${book.id}</td>
                    <td>${book.title}</td>
                    <td>${book.author}</td>
                    <td>${book.quantity}</td>
                    <td><span class="badge ${badgeClass}">${badgeText}</span></td>
                    <td class="text-right">
                        ${isAdmin() ? `
                            <button class="btn-warning" onclick="editBook(${book.id})">Edit</button>
                            <button class="btn-danger" onclick="deleteBook(${book.id})">Delete</button>
                        ` : ''}
                    </td>
                </tr>
            `;
        });
        tableBody.innerHTML = html;
    } else {
        tableBody.innerHTML = '<tr><td colspan="6" class="text-center">No books found</td></tr>';
    }
}

/**
 * Add new book
 */
async function handleAddBook(event) {
    event.preventDefault();

    const title = document.getElementById('title').value.trim();
    const author = document.getElementById('author').value.trim();
    const quantity = document.getElementById('quantity').value.trim();
    const btn = event.target.querySelector('button');

    // Validation
    if (!title || !author || !quantity) {
        showAlert('Please fill all fields!', 'error');
        return;
    }

    if (parseInt(quantity) <= 0) {
        showAlert('Quantity must be greater than 0!', 'error');
        return;
    }

    btn.dataset.originalText = btn.innerHTML;
    setButtonLoading(btn, true);

    const response = await makeRequest('php/add_book.php', 'POST', {
        title: title,
        author: author,
        quantity: parseInt(quantity)
    });

    setButtonLoading(btn, false);

    if (response.success) {
        showAlert(response.message, 'success');
        event.target.reset();
        loadBooks();
    } else {
        showAlert(response.message || 'Error adding book!', 'error');
    }
}

/**
 * Delete book
 */
async function deleteBook(bookId) {
    if (!confirm('Are you sure you want to delete this book?')) return;

    const response = await makeRequest('php/delete_book.php', 'POST', {
        book_id: bookId
    });

    if (response.success) {
        showAlert(response.message, 'success');
        loadBooks();
    } else {
        showAlert(response.message || 'Error deleting book!', 'error');
    }
}

/**
 * Edit book (Open modal with book details)
 */
async function editBook(bookId) {
    // In a complete implementation, you would fetch book details and populate a form
    showAlert('Edit functionality - Fetch and update book details', 'info');
}

// ======================== SEARCH FUNCTIONALITY ========================

/**
 * Search books by title or author
 */
function handleSearch(event) {
    event.preventDefault();
    const searchTerm = document.getElementById('searchInput')?.value || '';
    loadBooks(searchTerm);
}

// ======================== ISSUE/RETURN BOOKS ========================

/**
 * Load all issued books
 */
async function loadIssuedBooks() {
    const tableBody = document.getElementById('issuedBooksTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = '<tr><td colspan="8" class="text-center">Loading...</td></tr>';

    const response = await makeRequest('php/get_issued_books.php', 'GET');

    if (response.success && response.issued_books.length > 0) {
        let html = '';
        response.issued_books.forEach(record => {
            const badgeClass = record.status === 'issued' ? 'badge-issued' : 'badge-returned';
            const statusText = record.status.charAt(0).toUpperCase() + record.status.slice(1);

            html += `
                <tr>
                    <td>${record.id}</td>
                    <td>${record.student_name}</td>
                    <td>${record.book_title}</td>
                    <td>${record.issue_date}</td>
                    <td>${record.return_date || 'Not returned'}</td>
                    <td><span class="badge ${badgeClass}">${statusText}</span></td>
                    <td class="text-right">
                        ${record.status === 'issued' ? `
                            <button class="btn-success" onclick="returnBook(${record.id})">Return</button>
                        ` : 'N/A'}
                    </td>
                </tr>
            `;
        });
        tableBody.innerHTML = html;
    } else {
        tableBody.innerHTML = '<tr><td colspan="8" class="text-center">No issued books found</td></tr>';
    }
}

/**
 * Load students for issue book form
 */
async function loadStudents() {
    const select = document.getElementById('studentSelect');
    if (!select) return;

    const response = await makeRequest('php/get_students.php', 'GET');

    if (response.success && response.students.length > 0) {
        select.innerHTML = '<option value="">Select a student</option>';
        response.students.forEach(student => {
            select.innerHTML += `<option value="${student.id}">${student.name} (${student.email})</option>`;
        });
    } else {
        select.innerHTML = '<option value="">No students found</option>';
    }
}

/**
 * Handle issue book form
 */
async function handleIssueBook(event) {
    event.preventDefault();

    const studentId = document.getElementById('studentSelect').value;
    const bookId = document.getElementById('bookSelect').value;
    const issueDate = document.getElementById('issueDate').value;
    const returnDate = document.getElementById('returnDate').value;
    const btn = event.target.querySelector('button');

    // Validation
    if (!studentId || !bookId || !issueDate) {
        showAlert('Please fill all required fields!', 'error');
        return;
    }

    btn.dataset.originalText = btn.innerHTML;
    setButtonLoading(btn, true);

    const response = await makeRequest('php/issue_book.php', 'POST', {
        user_id: parseInt(studentId),
        book_id: parseInt(bookId),
        issue_date: issueDate,
        return_date: returnDate || null
    });

    setButtonLoading(btn, false);

    if (response.success) {
        showAlert(response.message, 'success');
        event.target.reset();
        loadIssuedBooks();
        loadBooks();
    } else {
        showAlert(response.message || 'Error issuing book!', 'error');
    }
}

/**
 * Handle book return
 */
async function returnBook(issueId) {
    const returnDate = prompt('Enter return date (YYYY-MM-DD):', new Date().toISOString().split('T')[0]);

    if (!returnDate) return;

    const response = await makeRequest('php/return_book.php', 'POST', {
        issue_id: issueId,
        return_date: returnDate
    });

    if (response.success) {
        showAlert(response.message, 'success');
        loadIssuedBooks();
        loadBooks();
    } else {
        showAlert(response.message || 'Error returning book!', 'error');
    }
}

// ======================== USER AUTHENTICATION CHECK ========================

/**
 * Check if current user is admin
 * @returns {boolean}
 */
function isAdmin() {
    // This would normally be fetched from session via AJAX
    // For now, we'll check if we're on admin pages
    return window.location.href.includes('admin');
}

/**
 * Logout user
 */
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        window.location.href = 'php/logout.php';
    }
}

// ======================== PAGE INITIALIZATION ========================

/**
 * Initialize page based on current URL
 */
document.addEventListener('DOMContentLoaded', function() {
    const page = window.location.pathname;

    // Initialize based on current page
    if (page.includes('view_books')) {
        loadBooks();
    } else if (page.includes('issue_book')) {
        loadStudents();
        loadBooks();
        loadIssuedBooks();
    } else if (page.includes('return_book')) {
        loadIssuedBooks();
    } else if (page.includes('dashboard')) {
        loadBooks();
        loadIssuedBooks();
    }
});

// ======================== MODAL FUNCTIONS ========================

/**
 * Open modal
 * @param {string} modalId - Modal element ID
 */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
    }
}

/**
 * Close modal
 * @param {string} modalId - Modal element ID
 */
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.classList.remove('show');
        }
    });
};
