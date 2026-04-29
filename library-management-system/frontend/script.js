// ==========================================
// LIBRARY MANAGEMENT SYSTEM - MAIN SCRIPT
// ==========================================

// API Base URL - Change this when deploying
const API_BASE_URL = 'http://localhost:5000/api';

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Check if user is logged in
function isUserLoggedIn() {
    return localStorage.getItem('userToken') !== null;
}

// Get current user data
function getCurrentUser() {
    const userData = localStorage.getItem('currentUser');
    return userData ? JSON.parse(userData) : null;
}

// Set user data
function setUserData(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('userToken', user.id); // Simplified token
}

// Remove user data
function clearUserData() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userToken');
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        z-index: 2000;
        animation: slideInUp 0.3s ease;
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Validate email
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Validate password strength
function validatePassword(password) {
    return password.length >= 6;
}

// ==========================================
// NAVIGATION & MENU MANAGEMENT
// ==========================================

function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when clicking on a link
    if (navMenu) {
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    updateNavigation();
}

function updateNavigation() {
    const isLoggedIn = isUserLoggedIn();
    const user = getCurrentUser();

    // Toggle visibility based on login status
    const loginLink = document.getElementById('navLogin');
    const registerLink = document.getElementById('navRegister');
    const logoutLink = document.getElementById('navLogout');
    const profileLink = document.getElementById('navProfile');
    const myBooksLink = document.getElementById('navMyBooks');

    if (loginLink) loginLink.style.display = isLoggedIn ? 'none' : 'block';
    if (registerLink) registerLink.style.display = isLoggedIn ? 'none' : 'block';
    if (logoutLink) logoutLink.style.display = isLoggedIn ? 'block' : 'none';
    if (profileLink) profileLink.style.display = isLoggedIn ? 'block' : 'none';
    if (profileLink && isLoggedIn) {
        profileLink.href = 'profile.html';
    }
    if (myBooksLink) myBooksLink.style.display = isLoggedIn ? 'block' : 'none';
    if (myBooksLink && isLoggedIn) {
        myBooksLink.href = 'mybooks.html';
    }

    // Logout functionality
    if (logoutLink) {
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
}

function logout() {
    clearUserData();
    showNotification('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// ==========================================
// REGISTRATION
// ==========================================

function initializeRegistration() {
    const registerForm = document.getElementById('registerForm');
    if (!registerForm) return;

    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form values
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim().toLowerCase();
        const phone = document.getElementById('phone').value.trim();
        const address = document.getElementById('address').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Clear previous errors
        clearErrors();

        // Validate inputs
        let hasError = false;

        if (!firstName || firstName.length < 2) {
            showError('firstNameError', 'First name must be at least 2 characters');
            hasError = true;
        }

        if (!lastName || lastName.length < 2) {
            showError('lastNameError', 'Last name must be at least 2 characters');
            hasError = true;
        }

        if (!validateEmail(email)) {
            showError('emailError', 'Please enter a valid email address');
            hasError = true;
        }

        if (!phone || phone.length < 10) {
            showError('phoneError', 'Please enter a valid phone number');
            hasError = true;
        }

        if (!address || address.length < 5) {
            showError('addressError', 'Please enter a valid address');
            hasError = true;
        }

        if (!validatePassword(password)) {
            showError('passwordError', 'Password must be at least 6 characters');
            hasError = true;
        }

        if (password !== confirmPassword) {
            showError('confirmPasswordError', 'Passwords do not match');
            hasError = true;
        }

        if (hasError) return;

        // Check if user already exists
        const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
        if (existingUsers.some(u => u.email === email)) {
            showError('emailError', 'Email already registered');
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now().toString(),
            firstName,
            lastName,
            email,
            phone,
            address,
            password: hashPassword(password), // In production, hash on backend
            createdAt: new Date().toISOString(),
            borrowedBooks: [],
            bookHistory: []
        };

        // Save to localStorage (in production, save to database)
        existingUsers.push(newUser);
        localStorage.setItem('users', JSON.stringify(existingUsers));

        showNotification('Account created successfully! Redirecting to login...', 'success');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    });
}

// ==========================================
// LOGIN
// ==========================================

function initializeLogin() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('loginEmail').value.trim().toLowerCase();
        const password = document.getElementById('loginPassword').value;

        clearErrors();

        if (!validateEmail(email)) {
            showError('loginEmailError', 'Please enter a valid email');
            return;
        }

        if (!password) {
            showError('loginPasswordError', 'Password is required');
            return;
        }

        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email);

        if (!user || user.password !== hashPassword(password)) {
            showNotification('Invalid email or password', 'error');
            return;
        }

        // Login successful
        const userData = {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone,
            address: user.address
        };

        setUserData(userData);
        showNotification('Login successful!', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
}

// ==========================================
// BOOKS MANAGEMENT
// ==========================================

// Sample books data
const sampleBooks = [
    {
        id: 1,
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        category: 'fiction',
        available: true,
        isbn: '978-0-7432-7356-5',
        year: 2023,
        rating: 4.5,
        description: 'A classic American novel set in the Jazz Age.',
        icon: '📖'
    },
    {
        id: 2,
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        category: 'fiction',
        available: true,
        isbn: '978-0-06-112008-4',
        year: 2023,
        rating: 4.8,
        description: 'An influential novel about racial injustice and childhood innocence.',
        icon: '📕'
    },
    {
        id: 3,
        title: '1984',
        author: 'George Orwell',
        category: 'fiction',
        available: false,
        isbn: '978-0-452-28423-4',
        year: 2023,
        rating: 4.7,
        description: 'A dystopian social science fiction novel.',
        icon: '📗'
    },
    {
        id: 4,
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        category: 'non-fiction',
        available: true,
        isbn: '978-0-06-231609-7',
        year: 2023,
        rating: 4.6,
        description: 'A brief history of humankind.',
        icon: '📘'
    },
    {
        id: 5,
        title: 'A Brief History of Time',
        author: 'Stephen Hawking',
        category: 'science',
        available: true,
        isbn: '978-0-553-38016-3',
        year: 2023,
        rating: 4.4,
        description: 'From the Big Bang to Black Holes.',
        icon: '📙'
    },
    {
        id: 6,
        title: 'The Art of Computer Programming',
        author: 'Donald E. Knuth',
        category: 'technology',
        available: true,
        isbn: '978-0-201-89683-1',
        year: 2023,
        rating: 4.5,
        description: 'Fundamental algorithms and data structures.',
        icon: '💻'
    },
    {
        id: 7,
        title: 'Thinking, Fast and Slow',
        author: 'Daniel Kahneman',
        category: 'selfhelp',
        available: true,
        isbn: '978-0-374-27563-1',
        year: 2023,
        rating: 4.5,
        description: 'Insights into the two systems of thought.',
        icon: '🧠'
    },
    {
        id: 8,
        title: 'Educated',
        author: 'Tara Westover',
        category: 'biography',
        available: true,
        isbn: '978-0-399-59018-6',
        year: 2023,
        rating: 4.7,
        description: 'A memoir about a young woman who leaves her survivalist family.',
        icon: '📚'
    }
];

function initializeBooks() {
    const booksGrid = document.getElementById('booksGrid');
    if (!booksGrid) return;

    displayBooks(sampleBooks);
    setupSearchAndFilter();
}

function displayBooks(books) {
    const booksGrid = document.getElementById('booksGrid');
    const noResults = document.getElementById('noResults');

    if (!books || books.length === 0) {
        booksGrid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';
    booksGrid.innerHTML = books.map(book => `
        <div class="book-card" onclick="openBookModal(${book.id})">
            <div class="book-image">${book.icon}</div>
            <div class="book-content">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <span class="book-category">${book.category}</span>
                <div class="book-availability">
                    <span class="availability-status ${book.available ? 'available' : 'unavailable'}">
                        ${book.available ? '✓ Available' : '✗ Unavailable'}
                    </span>
                </div>
                <div class="book-actions">
                    ${book.available && isUserLoggedIn() ? `<button class="btn btn-primary" onclick="borrowBook(${book.id}, event)">Borrow</button>` : ''}
                    <button class="btn btn-secondary" onclick="openBookModal(${book.id}, event)">Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

function setupSearchAndFilter() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');

    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
    }

    if (categoryFilter) {
        categoryFilter.addEventListener('change', performSearch);
    }

    if (sortFilter) {
        sortFilter.addEventListener('change', performSearch);
    }
}

function performSearch() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const category = document.getElementById('categoryFilter')?.value || '';
    const sortBy = document.getElementById('sortFilter')?.value || 'newest';

    let filtered = sampleBooks.filter(book => {
        const matchesSearch = !searchTerm || 
            book.title.toLowerCase().includes(searchTerm) || 
            book.author.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || book.category === category;
        return matchesSearch && matchesCategory;
    });

    // Sort
    switch(sortBy) {
        case 'popular':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        case 'title-asc':
            filtered.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'title-desc':
            filtered.sort((a, b) => b.title.localeCompare(a.title));
            break;
    }

    displayBooks(filtered);
}

function openBookModal(bookId, event) {
    if (event) {
        event.stopPropagation();
    }
    const book = sampleBooks.find(b => b.id === bookId);
    if (!book) return;

    const modal = document.getElementById('bookModal');
    if (!modal) return;

    const modalBody = modal.querySelector('.modal-body');
    modalBody.innerHTML = `
        <h2>${book.title}</h2>
        <p><strong>Author:</strong> ${book.author}</p>
        <p><strong>ISBN:</strong> ${book.isbn}</p>
        <p><strong>Category:</strong> <span class="book-category">${book.category}</span></p>
        <p><strong>Year Published:</strong> ${book.year}</p>
        <p><strong>Rating:</strong> ${'⭐'.repeat(Math.floor(book.rating))} (${book.rating}/5)</p>
        <p><strong>Description:</strong> ${book.description}</p>
        <p><strong>Status:</strong> <span class="availability-status ${book.available ? 'available' : 'unavailable'}">
            ${book.available ? '✓ Available' : '✗ Currently Unavailable'}
        </span></p>
        ${book.available && isUserLoggedIn() ? `
            <button class="btn btn-primary btn-full" onclick="borrowBook(${book.id})">Borrow This Book</button>
        ` : ''}
        ${!isUserLoggedIn() ? `
            <p style="text-align: center; margin-top: 1rem; color: #666;">
                <a href="login.html" style="color: var(--secondary-color);">Login</a> to borrow books
            </p>
        ` : ''}
    `;

    modal.style.display = 'block';
}

function borrowBook(bookId, event) {
    if (event) {
        event.stopPropagation();
    }

    if (!isUserLoggedIn()) {
        showNotification('Please login to borrow books', 'error');
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
    }

    const book = sampleBooks.find(b => b.id === bookId);
    if (!book || !book.available) {
        showNotification('This book is not available', 'error');
        return;
    }

    const user = getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);

    if (userIndex === -1) return;

    // Add to borrowed books
    const borrowDate = new Date();
    const dueDate = new Date(borrowDate.getTime() + 14 * 24 * 60 * 60 * 1000); // 14 days

    const borrowRecord = {
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
        borrowDate: borrowDate.toISOString(),
        dueDate: dueDate.toISOString(),
        returned: false
    };

    if (!users[userIndex].borrowedBooks) {
        users[userIndex].borrowedBooks = [];
    }

    users[userIndex].borrowedBooks.push(borrowRecord);
    localStorage.setItem('users', JSON.stringify(users));

    // Update book availability (in real app, would be in database)
    book.available = false;

    showNotification(`Successfully borrowed "${book.title}"!`, 'success');
    
    const modal = document.getElementById('bookModal');
    if (modal) modal.style.display = 'none';
}

// ==========================================
// MY BOOKS PAGE
// ==========================================

function initializeMyBooks() {
    if (!isUserLoggedIn()) {
        window.location.href = 'login.html';
        return;
    }

    loadBorrowedBooks();
    setupMyBooksTabs();
}

function loadBorrowedBooks() {
    const user = getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userData = users.find(u => u.id === user.id);

    const borrowedTable = document.getElementById('borrowedBooksTable');
    const historyTable = document.getElementById('historyBooksTable');

    // Check if user has no borrowed books
    if (!userData || !userData.borrowedBooks || userData.borrowedBooks.length === 0) {
        if (borrowedTable) {
            borrowedTable.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 2rem;">
                        <p style="color: #999; font-size: 1rem;">📚 آپ نے ابھی کوئی کتاب نہیں لی ہے</p>
                        <p style="color: #999; font-size: 0.9rem;">You haven't borrowed any books yet</p>
                        <a href="books.html" class="btn btn-secondary" style="margin-top: 1rem; display: inline-block;">Browse Books</a>
                    </td>
                </tr>
            `;
        }
        if (historyTable) {
            historyTable.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 2rem;">
                        <p style="color: #999;">No history yet</p>
                    </td>
                </tr>
            `;
        }
        return;
    }

    if (borrowedTable) {
        const activeBorrowed = userData.borrowedBooks.filter(b => !b.returned);
        
        if (activeBorrowed.length === 0) {
            borrowedTable.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 2rem;">
                        <p style="color: #999;">No active borrowed books</p>
                        <a href="books.html" class="btn btn-secondary" style="margin-top: 1rem; display: inline-block;">Borrow a Book</a>
                    </td>
                </tr>
            `;
        } else {
            borrowedTable.innerHTML = activeBorrowed.map(borrow => {
                const dueDate = new Date(borrow.dueDate);
                const today = new Date();
                const daysRemaining = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));

                return `
                    <tr>
                        <td>${borrow.bookTitle}</td>
                        <td>${borrow.bookAuthor}</td>
                        <td>${new Date(borrow.borrowDate).toLocaleDateString()}</td>
                        <td>${dueDate.toLocaleDateString()}</td>
                        <td>${daysRemaining > 0 ? daysRemaining : 'Overdue'}</td>
                        <td><button class="btn btn-primary" onclick="returnBook(${borrow.bookId})">Return</button></td>
                    </tr>
                `;
            }).join('');
        }
    }

    if (historyTable) {
        const returned = userData.borrowedBooks.filter(b => b.returned);
        
        if (returned.length === 0) {
            historyTable.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 2rem;">
                        <p style="color: #999;">No return history yet</p>
                    </td>
                </tr>
            `;
        } else {
            historyTable.innerHTML = returned.map(borrow => {
                const borrowDate = new Date(borrow.borrowDate);
                const returnDate = new Date(borrow.returnDate);
                const duration = Math.ceil((returnDate - borrowDate) / (1000 * 60 * 60 * 24));

                return `
                    <tr>
                        <td>${borrow.bookTitle}</td>
                        <td>${borrow.bookAuthor}</td>
                        <td>${borrowDate.toLocaleDateString()}</td>
                        <td>${returnDate.toLocaleDateString()}</td>
                        <td>${duration} days</td>
                    </tr>
                `;
            }).join('');
        }
    }
}

function returnBook(bookId) {
    const user = getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);

    if (userIndex === -1) return;

    const borrowIndex = users[userIndex].borrowedBooks.findIndex(b => b.bookId === bookId && !b.returned);

    if (borrowIndex !== -1) {
        users[userIndex].borrowedBooks[borrowIndex].returned = true;
        users[userIndex].borrowedBooks[borrowIndex].returnDate = new Date().toISOString();
    }

    localStorage.setItem('users', JSON.stringify(users));
    showNotification('Book returned successfully!', 'success');
    loadBorrowedBooks();
}

function setupMyBooksTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            button.classList.add('active');
            document.getElementById(button.dataset.tab).classList.add('active');
        });
    });
}

// ==========================================
// PROFILE PAGE
// ========================================== 

function initializeProfile() {
    if (!isUserLoggedIn()) {
        window.location.href = 'login.html';
        return;
    }

    loadProfileData();
    setupProfileTabs();
}

function loadProfileData() {
    const user = getCurrentUser();
    if (!user) return;

    const initials = (user.firstName[0] + user.lastName[0]).toUpperCase();
    
    document.getElementById('avatarInitials').textContent = initials;
    document.getElementById('profileName').textContent = `${user.firstName} ${user.lastName}`;
    document.getElementById('profileEmail').textContent = user.email;
    
    document.getElementById('infoName').textContent = `${user.firstName} ${user.lastName}`;
    document.getElementById('infoEmail').textContent = user.email;
    document.getElementById('infoPhone').textContent = user.phone;
    document.getElementById('infoAddress').textContent = user.address;

    // Setup edit profile
    const editBtn = document.getElementById('editProfileBtn');
    if (editBtn) {
        editBtn.addEventListener('click', openEditProfileModal);
    }

    // Setup password change
    const passwordForm = document.getElementById('changePasswordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', changePassword);
    }

    // Setup delete account
    const deleteBtn = document.getElementById('deleteAccountBtn');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', deleteAccount);
    }
}

function openEditProfileModal() {
    const user = getCurrentUser();
    document.getElementById('editFirstName').value = user.firstName;
    document.getElementById('editLastName').value = user.lastName;
    document.getElementById('editPhone').value = user.phone;
    document.getElementById('editAddress').value = user.address;

    const modal = document.getElementById('editProfileModal');
    modal.style.display = 'block';

    document.getElementById('editProfileForm').onsubmit = (e) => {
        e.preventDefault();
        updateProfile();
    };
}

function updateProfile() {
    const user = getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);

    if (userIndex !== -1) {
        users[userIndex].firstName = document.getElementById('editFirstName').value;
        users[userIndex].lastName = document.getElementById('editLastName').value;
        users[userIndex].phone = document.getElementById('editPhone').value;
        users[userIndex].address = document.getElementById('editAddress').value;

        localStorage.setItem('users', JSON.stringify(users));

        const updatedUser = {
            ...user,
            firstName: users[userIndex].firstName,
            lastName: users[userIndex].lastName,
            phone: users[userIndex].phone,
            address: users[userIndex].address
        };

        setUserData(updatedUser);
        document.getElementById('editProfileModal').style.display = 'none';
        showNotification('Profile updated successfully!', 'success');
        loadProfileData();
    }
}

function changePassword(e) {
    e.preventDefault();

    const user = getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userData = users.find(u => u.id === user.id);

    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;

    if (userData.password !== hashPassword(currentPassword)) {
        showNotification('Current password is incorrect', 'error');
        return;
    }

    if (newPassword !== confirmNewPassword) {
        showNotification('New passwords do not match', 'error');
        return;
    }

    if (!validatePassword(newPassword)) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }

    const userIndex = users.findIndex(u => u.id === user.id);
    users[userIndex].password = hashPassword(newPassword);
    localStorage.setItem('users', JSON.stringify(users));

    document.getElementById('changePasswordForm').reset();
    showNotification('Password changed successfully!', 'success');
}

function deleteAccount() {
    if (!confirm('Are you sure? This action cannot be undone.')) {
        return;
    }

    const user = getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const filtered = users.filter(u => u.id !== user.id);
    localStorage.setItem('users', JSON.stringify(filtered));

    clearUserData();
    showNotification('Account deleted successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

function setupProfileTabs() {
    const tabButtons = document.querySelectorAll('.profile-tab-button');
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.profile-tab-content').forEach(c => c.classList.remove('active'));
            
            button.classList.add('active');
            document.getElementById(button.dataset.tab).classList.add('active');
        });
    });
}

// ==========================================
// MODAL HANDLING
// ==========================================

function setupModals() {
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
        const closeBtn = modal.querySelector('.close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
}

// ==========================================
// PASSWORD TOGGLE FUNCTION
// ==========================================

function togglePassword() {
    const passwordInput = document.getElementById('loginPassword');
    const toggleBtn = document.getElementById('passwordToggle');
    
    if (!passwordInput || !toggleBtn) return;
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.innerHTML = '<span class="toggle-icon">🙈</span>';
    } else {
        passwordInput.type = 'password';
        toggleBtn.innerHTML = '<span class="toggle-icon">👁️</span>';
    }
}

// Generic password toggle for any field
function togglePasswordField(fieldId) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    
    if (field.type === 'password') {
        field.type = 'text';
    } else {
        field.type = 'password';
    }
}

// ==========================================
// HELPER FUNCTIONS
// ==========================================

function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
    }
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
}

// Simple hash function (NOT for production - use bcrypt/argon2 on backend)
function hashPassword(password) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return hash.toString();
}

// ==========================================
// INITIALIZE ON PAGE LOAD
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Universal initialization
    initializeNavigation();
    setupModals();

    // Page-specific initialization
    const path = window.location.pathname;

    if (path.includes('register.html')) {
        initializeRegistration();
    } else if (path.includes('login.html')) {
        initializeLogin();
    } else if (path.includes('books.html')) {
        initializeBooks();
    } else if (path.includes('mybooks.html')) {
        initializeMyBooks();
    } else if (path.includes('profile.html')) {
        initializeProfile();
    }
});
