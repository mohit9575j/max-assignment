# Max Assignment – Enterprise Backend System

This project is a production-ready backend system built using Node.js, Express, MySQL, Sequelize, Redis, JWT, and Google OAuth.

The application demonstrates a real-world authentication and user management system following industry-standard backend architecture and best practices.

---

## Project Overview

The backend provides a complete authentication and authorization flow similar to enterprise-level applications.  
It includes secure login, email verification, password reset, role-based access control, caching with Redis, and Google OAuth integration.

The goal of this project is to demonstrate backend engineering skills expected from a developer with approximately two years of industry experience.

---

## Key Features

### Authentication and Security
- User registration with email verification
- Secure login using JWT (Access Token + Refresh Token)
- Forgot password and reset password via email
- Google OAuth 2.0 login using Passport.js
- Role-based access control (Admin and User)
- Password hashing using bcrypt
- Token expiration and refresh flow

### User Management
- Fetch logged-in user profile
- Update user profile (name and profile image)
- Admin-only delete user functionality
- Profile image upload using Multer

### Performance and Optimization
- Redis caching for user listing APIs
- Pagination and search support
- Cache invalidation on data updates and deletion
- Optimized database queries using Sequelize ORM

### Architecture and Code Quality
- Controller and Service layer separation
- Modular and scalable folder structure
- Environment-based configuration
- Middleware-based validation and authorization
- Ready for cloud deployment (AWS EC2 / RDS / Redis)

---

## Technology Stack

Backend: Node.js, Express.js  
Database: MySQL  
ORM: Sequelize  
Cache: Redis  
Authentication: JWT, Passport.js  
Email Service: Nodemailer  
File Upload: Multer  
Security: bcrypt, express-validator  

---

## Project Structure


---

## Environment Variables

Create a `.env` file in the backend root directory.

PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_NAME=maxiassignment
DB_USER=root
DB_PASSWORD=yourpassword

REDIS_HOST=127.0.0.1
REDIS_PORT=6379

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d

EMAIL_USER=your_email@gmail.com

EMAIL_PASS=your_email_password

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback

FRONTEND_URL=http://localhost:5173



---

## API Endpoints

### Authentication APIs

POST `/api/auth/register`  
Register a new user with email verification

GET `/api/auth/verify-email/:token`  
Verify user email

POST `/api/auth/login`  
Login using email and password

POST `/api/auth/forgot-password`  
Send password reset email

POST `/api/auth/reset-password/:token`  
Reset password using token

POST `/api/auth/refresh-token`  
Generate new access token using refresh token

POST `/api/auth/logout`  
Logout user and invalidate session

GET `/api/auth/google`  
Login using Google OAuth

GET `/api/auth/google/callback`  
Google OAuth callback

---

### User APIs

GET `/api/users`  
Get all users (pagination, search, Redis cached)

GET `/api/users/me`  
Get logged-in user profile

PUT `/api/users/me`  
Update logged-in user profile

DELETE `/api/users/admin/:id`  
Admin-only delete user

---

## Running the Project Locally

Install dependencies:

npm install


Start Redis server:



redis-server


Run the backend:



npm run dev


---

## Deployment Notes

- Environment variables allow easy migration to cloud
- Compatible with AWS EC2
- MySQL can be hosted on AWS RDS
- Redis can be hosted using AWS ElastiCache

---

## Design Decisions

- Business logic is handled in the Service layer
- Controllers are kept thin and focused on request/response
- Redis is used only for read-heavy APIs
- Cache is invalidated immediately on write operations
- JWT refresh token flow is implemented for secure session handling
- Role-based authorization is handled via middleware

---

## Project Status

Backend implementation is complete and follows real-world backend development standards.

---

## Author

Mohit Joshi  
Full Stack Developer  
Backend-focused system design and authentication