# JWT Authentication System - Backend

Express.js backend API for JWT-based authentication system with secure token generation, verification middleware, and user management.

## 🌐 Live Deployment

- **Backend API:**  https://nife-io-assignment.onrender.com
- **Frontend Application:** https://se-cur3.netlify.app/
- **Frontend Repository:** https://github.com/45-Siddharth/Nife.io_AssignmentF

## 🚀 Features

- User registration with validation
- JWT token generation on login
- Protected API routes with middleware
- Password hashing with bcrypt (12 rounds)
- SQLite database for user storage
- Input validation and error handling
- Secure authentication flow

## 🛠️ Tech Stack

- Node.js
- Express.js
- SQLite3 (Database)
- JWT (jsonwebtoken)
- Bcrypt (Password hashing)
- CORS enabled for frontend communication

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## ⚙️ Local Installation
```bash
# Clone repository
git clone <your-backend-repo-url>
cd backend

# Install dependencies
npm install

# Create .env file
touch .env
```

Add to `.env`:
```env
JWT_SECRET=your_super_secure_secret_key_here
PORT=5000
NODE_ENV=development
```
```bash
# Start server
npm start
# Server runs on http://localhost:5000
```

## 📁 Project Structure
```
backend/
├── database/
│   └── yourDatabaseName.db        # SQLite database file
├── src/
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── controllers/
│   │   └── userController.js  # Authentication & user logic
│   ├── middleware/
│   │   └── authenticator.js   # JWT verification middleware
│   ├── models/
│   │   └── User.js            # User model definition
│   └── routes/
│       └── userRoutes.js      # API route definitions
├── .env                       # Environment variables
├── .gitignore                 # Git ignore configuration
├── app.js                     # Main app setup and route mounting
├── package.json
├── package-lock.json
└── README.md

```

## 🔐 API Endpoints

**Base URL (Production):** `https://nife-io-assignment.onrender.com/users`  
**Base URL (Local):** `http://localhost:5000/users`

### Public Routes

#### 1. Register User
```http
POST /users/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password_hash": "SecurePass123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

#### 2. Login User
```http
POST /users/login
Content-Type: application/json

{
  "username": "john_doe",
  "password_hash": "SecurePass123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

### Protected Routes (Require JWT Token)

#### 3. Get User Profile
```http
GET /users/profile
Authorization: Bearer <JWT_TOKEN>
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

**Error Response (401):**
```json
{
  "error": "Please log in to access this resource"
}
```

## 🔒 Security Implementation

### Password Hashing
- Uses bcrypt with 12 salt rounds
- Passwords never stored in plain text
- Secure comparison during login

### JWT Token
- Generated on successful login
- Expires after 1 hour

### Input Validation
- Username: 3-30 characters, alphanumeric with _ and -
- Email: Valid email format
- Password: Min 8 chars, must include uppercase, lowercase, and number
- Duplicate email/username checking


## 👤 Author

[Siddardha Kinthada]
- GitHub: [45-Siddharth](https://github.com/45-Siddharth)
- Email: kinthadasiddardha7@gmail.com

## 📄 Assignment Details

**Project:** JWT Token Implementation and Verification (Full Stack)  
**Company:** [Nife.io]  
**Submission Date:** November 7, 2025  
**Role:** Full Stack Developer

## 📝 License

This project is created for educational purposes as part of a technical assessment.