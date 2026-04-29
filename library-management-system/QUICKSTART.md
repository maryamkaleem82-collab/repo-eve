# Quick Start Guide

Get the Library Management System up and running in 5 minutes!

## ⚡ Fastest Way to Start

### Option 1: Frontend Only (Recommended for Testing)

```bash
# 1. Navigate to frontend folder
cd library-management-system/frontend

# 2. Open in browser
# On Windows:
start index.html

# On Mac:
open index.html

# On Linux:
xdg-open index.html
```

✅ The frontend will work immediately with sample data stored locally!

### Option 2: Full Stack (Backend + Frontend)

#### Step 1: Start Backend

```bash
# Navigate to backend
cd library-management-system/backend

# Install dependencies (first time only)
npm install

# Start server
npm run dev
```

Server runs at: `http://localhost:5000`

#### Step 2: Start Frontend

```bash
# In another terminal
cd library-management-system/frontend

# Start local server
npx http-server
```

Frontend runs at: `http://localhost:8080`

## 🎯 Test the Application

### Create Account
1. Click "Register" button
2. Fill in these details:
   - Name: Your Name
   - Email: yourmail@test.com
   - Phone: +92 3001234567
   - Address: Any Address
   - Password: test123456

3. Click "Create Account"

### Login
1. Use email: `yourmail@test.com`
2. Password: `test123456`

### Browse Books
1. Click "Browse Books"
2. Try search, filter, or sorting
3. Click on any book to see details

### Borrow Books
1. On any available book, click "Borrow"
2. Check "My Books" to see borrowed books

### View Profile
1. Click "Profile" in navigation
2. See your account information
3. Update profile or change password

## 📁 Project Structure Explanation

```
frontend/           → All UI files (HTML, CSS, JS)
├── index.html      → Homepage
├── books.html      → Book browsing
├── login.html      → Authentication
└── script.js       → All JavaScript logic

backend/            → Server code
├── server.js       → Express server
└── package.json    → Dependencies

database/           → Database files
└── schema.sql      → Database structure
```

## 🔑 Key Features Explained

| Feature | How to Access |
|---------|---------------|
| **Search Books** | Browse Books → Use search box |
| **Filter** | Browse Books → Select category |
| **Sort** | Browse Books → Select sort option |
| **Borrow Book** | Click "Borrow" on any book |
| **Check Due Date** | My Books → See due date column |
| **Return Book** | My Books → Click "Return" button |
| **Edit Profile** | Profile → Click "Edit Profile" |
| **Change Password** | Profile → Account Settings |

## ⚙️ Configuration

### Frontend API URL
If backend runs on different port/server:
1. Open `frontend/script.js`
2. Change: `const API_BASE_URL = 'http://localhost:5000/api'`
3. Update with your backend URL

### Backend Port
If you want different port:
1. Open `backend/.env`
2. Change: `PORT=5000`
3. Restart server

## 🆘 Troubleshooting

### "Cannot find module"
```bash
cd backend
npm install
```

### Backend won't start
```bash
# Check if port 5000 is in use
# Change PORT in .env file to something else like 3000
```

### Frontend not loading
```bash
# Try different local server
python -m http.server 8000
# Or use http-server
npm install -g http-server
http-server
```

### Database errors
```bash
# Database auto-creates, but if needed:
rm database/library.db
# Restart backend to recreate
```

## 📊 Sample Data

The application comes with 8 sample books:
1. The Great Gatsby - Fiction
2. To Kill a Mockingbird - Fiction
3. 1984 - Fiction
4. Sapiens - Non-fiction
5. A Brief History of Time - Science
6. The Art of Computer Programming - Technology
7. Thinking, Fast and Slow - Self-help
8. Educated - Biography

## 🚀 Next Steps

1. **Customize**: Edit colors in `frontend/styles.css`
2. **Add Books**: Add to database/schema.sql
3. **Deploy**: Follow README.md deployment section
4. **Add Features**: Check future enhancements in README

## 📞 Quick Reference

| Action | File | Approx. Lines |
|--------|------|---------------|
| Edit UI | `frontend/*.html` | 1-500 |
| Edit Style | `frontend/styles.css` | 1-1000 |
| Edit Logic | `frontend/script.js` | 1-800 |
| Edit Routes | `backend/server.js` | 1-300 |

## 💡 Tips

- ✅ Data persists in localStorage (frontend)
- ✅ Backend data persists in SQLite database
- ✅ Use browser DevTools (F12) to debug
- ✅ Check Console tab for error messages
- ✅ Mobile version works on phones!

## 🎓 Learning Points

This project demonstrates:
- ✅ Full-stack development
- ✅ Frontend: HTML, CSS, JavaScript
- ✅ Backend: Node.js, Express
- ✅ Database: SQL operations
- ✅ Authentication: JWT tokens
- ✅ Security: Password hashing
- ✅ Responsive design
- ✅ CRUD operations

---

**Ready to Go!** Start with Option 1 to see it immediately working! 🚀
