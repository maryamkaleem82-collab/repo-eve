# Library Management System

A comprehensive, modern web application for managing library operations including book inventory, user management, borrowing system, and user authentication.

## 🎯 Project Overview

LibraryHub is a full-stack web application built to meet semester project requirements with emphasis on:
- **User Management**: Registration, login, authentication, profile management
- **CRUD Operations**: Complete book management with search, filter, and sort functionality
- **Interactive Interface**: Responsive design with modern UI/UX
- **Security**: Protected authentication, input validation, and error handling
- **Data Handling**: SQLite database with proper schema and relationships

## ✨ Features

### User Management
- ✅ User registration with validation
- ✅ Secure login with JWT authentication
- ✅ User profile management
- ✅ Password change functionality
- ✅ Account deletion

### Book Management
- ✅ Browse extensive book collection
- ✅ Search books by title, author, or category
- ✅ Filter by category (Fiction, Non-fiction, Science, Technology, History, Biography, Self-help)
- ✅ Sort by newest, popular, or alphabetically
- ✅ View detailed book information

### Borrowing System
- ✅ Borrow books with 14-day lending period
- ✅ View borrowed books with due dates
- ✅ Return books easily
- ✅ Track borrowing history
- ✅ Automatic availability updates

### User Interface
- ✅ Fully responsive design (desktop, tablet, mobile)
- ✅ Clean, modern, and intuitive interface
- ✅ Smooth animations and transitions
- ✅ Dark-themed navigation with gradient
- ✅ Mobile-friendly hamburger menu

### Security Features
- ✅ Password hashing (bcryptjs)
- ✅ JWT authentication tokens
- ✅ Input validation and sanitization
- ✅ Protected routes
- ✅ CORS enabled

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup and structure
- **CSS3** - Advanced styling with CSS Grid, Flexbox, and animations
- **Vanilla JavaScript** - No dependencies, lightweight frontend
- **LocalStorage** - Client-side data persistence

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **SQLite3** - Database
- **Bcryptjs** - Password hashing
- **JWT** - Authentication
- **CORS** - Cross-origin requests

### Development Tools
- **Nodemon** - Auto-reload during development
- **dotenv** - Environment variable management

## 📁 Project Structure

```
library-management-system/
├── frontend/
│   ├── index.html           # Home page
│   ├── register.html        # Registration page
│   ├── login.html           # Login page
│   ├── books.html           # Browse books page
│   ├── mybooks.html         # User's borrowed books
│   ├── profile.html         # User profile management
│   ├── styles.css           # All styling
│   └── script.js            # Frontend logic
├── backend/
│   ├── server.js            # Express server and routes
│   ├── package.json         # Dependencies
│   └── .env                 # Environment variables
└── database/
    └── schema.sql           # Database schema
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14+)
- npm (v6+)
- A modern web browser

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Open `index.html` in a web browser directly (no server needed for basic testing)
   OR start a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server package)
npx http-server
```

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Edit `.env` file with your settings
   - Default: `PORT=5000`

4. Initialize the database:
```bash
# Create database folder if needed
mkdir -p ../database

# The database will be auto-created on first run
```

5. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The backend will be available at `http://localhost:5000`

## 📖 How to Use

### As a New User

1. **Register**: Click "Register" → Fill in all details → Create account
2. **Login**: Use your email and password to log in
3. **Browse Books**: Navigate to "Browse Books" to see available books
4. **Search & Filter**: Use the search box, category filter, or sort options
5. **Borrow Books**: Click "Borrow" on any available book
6. **Check My Books**: View your borrowed books and due dates
7. **Return Books**: Click "Return" to return a borrowed book
8. **Manage Profile**: Update personal information and password

### Test Account (if using sample data)
- Email: `user@example.com`
- Password: `password123`

## 🔐 Security Implementation

### Password Security
- Passwords hashed using bcryptjs with salt rounds = 10
- Never stored in plain text
- Minimum 6 characters required

### Authentication
- JWT tokens issued on login
- Tokens expire after 24 hours
- Protected routes require valid token

### Input Validation
- Email format validation
- Phone number validation
- Address validation
- Password strength requirements

### Data Protection
- CORS enabled for API
- XSS prevention through proper DOM manipulation
- CSRF token support ready

## 🗄️ Database Schema

### Users Table
- id (Primary Key)
- firstName, lastName
- email (Unique)
- phone, address
- password (hashed)
- createdAt, updatedAt

### Books Table
- id (Primary Key)
- title, author, category
- isbn (Unique)
- year, rating, description
- available (Boolean)
- createdAt

### Borrowings Table
- id (Primary Key)
- userId, bookId (Foreign Keys)
- borrowDate, dueDate, returnDate
- Timestamps for tracking

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update profile (Protected)
- `POST /api/users/change-password` - Change password (Protected)

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get single book
- `GET /api/books/search/:query` - Search books

### Borrowing
- `POST /api/borrowings` - Borrow a book (Protected)
- `POST /api/borrowings/:id/return` - Return a book (Protected)
- `GET /api/borrowings` - Get user's borrowings (Protected)

## 🎨 Design Features

### Color Scheme
- **Primary**: #2c3e50 (Dark Blue)
- **Secondary**: #3498db (Light Blue)
- **Accent**: #e74c3c (Red)
- **Success**: #27ae60 (Green)

### Responsive Breakpoints
- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: below 768px

### Animations
- Smooth page transitions
- Hover effects on buttons and cards
- Modal animations
- Navigation menu animations

## 🧪 Testing Scenarios

1. **User Registration**
   - Fill all fields correctly
   - Try duplicate email
   - Try weak password
   - Try mismatched passwords

2. **Book Borrowing**
   - Search for specific books
   - Filter by category
   - Sort by different options
   - Borrow and return books
   - Check borrowing history

3. **Profile Management**
   - Update personal information
   - Change password
   - View statistics
   - Check activity log

## 📱 Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Frontend Deployment (Static Hosting)
1. Upload the `frontend` folder to:
   - Netlify (drag and drop)
   - Vercel
   - GitHub Pages
   - AWS S3

### Backend Deployment
1. Deploy to:
   - Heroku (free tier available)
   - Railway
   - Render
   - AWS EC2
   - DigitalOcean

2. Update API_BASE_URL in script.js with production server URL

### Environment Variables for Production
```
PORT=5000
JWT_SECRET=your-very-secure-secret-key
NODE_ENV=production
DATABASE_URL=your-database-url
```

## 📝 File Descriptions

### Frontend Files
- **index.html**: Home page with features and call-to-action
- **register.html**: User registration form
- **login.html**: User login form
- **books.html**: Browse and search books
- **mybooks.html**: User's borrowed books management
- **profile.html**: User profile and settings
- **styles.css**: Complete styling with responsive design
- **script.js**: Frontend logic, validation, and API calls

### Backend Files
- **server.js**: Express server, routes, and database operations
- **package.json**: Dependencies and scripts
- **.env**: Environment configuration

### Database Files
- **schema.sql**: Database schema and sample data

## 🐛 Known Limitations

1. Frontend uses localStorage (limited storage)
2. Single database file (not distributed)
3. No email notifications
4. Simple password hashing in frontend (for demo only)
5. No payment integration
6. Limited book inventory

## 🔄 Future Enhancements

- [ ] Email notifications
- [ ] Advanced filtering (publication date, author list)
- [ ] Book reviews and ratings
- [ ] Reservation system
- [ ] Fine management
- [ ] Admin dashboard
- [ ] Book categories management
- [ ] User roles (Admin, Librarian, Member)
- [ ] Email verification
- [ ] Book covers/images
- [ ] Mobile app version

## 🤝 Contributing

To contribute to this project:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Commit and push
5. Create a pull request

## 📄 License

MIT License - feel free to use this project for personal and educational purposes

## 📞 Support & Contact

- Email: info@libraryhub.com
- Phone: +92 300 1234567
- GitHub: [Your GitHub Profile]

## ⚠️ Important Notes

### For Production Use
1. Change JWT_SECRET to a strong, random value
2. Implement proper database with PostgreSQL or MySQL
3. Use bcrypt on backend only (not frontend)
4. Set up proper error logging
5. Implement rate limiting
6. Add email verification
7. Use HTTPS only
8. Implement proper CSRF protection

### Performance Tips
1. Compress images
2. Minify CSS and JavaScript
3. Use CDN for static files
4. Implement caching strategies
5. Use database indexes

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [SQLite3 Documentation](https://www.sqlite.org/docs.html)
- [JWT.io](https://jwt.io/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

**Created for Semester Project** | **2024**

**Status**: ✅ Fully Functional | **Version**: 1.0.0
