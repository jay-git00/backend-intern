# Backend Developer Intern Project Assignment

## Overview
This project is a scalable REST API with JWT Authentication and Role-Based Access Control, built using Node.js, Express, and MongoDB. It includes a simple React frontend to demonstrate the API's functionality.

## Core Features
### Backend (Primary Focus)
- **User Authentication**: Registration and login with password hashing (`bcryptjs`) and JWT. (API: `/api/v1/auth`)
- **Role-Based Access**: Distinguishes between `user` and `admin` roles.
- **Task Management**: CRUD operations for a secondary entity (Tasks). (API: `/api/v1/tasks`)
- **API Versioning**: All endpoints are prefixed with `/api/v1`.
- **Error Handling & Validation**: Centralized error middleware and input validation.
- **Documentation**: Swagger documentation available at `/api-docs`.
- **Database**: MongoDB integration using Mongoose models.

### Frontend (Supportive)
- **Built with**: React.js & React Router.
- **Functionality**:
  - User registration and login.
  - Protected dashboard requiring a valid JWT.
  - CRUD actions (Create, Read, Update, Delete) for tasks.
  - Dynamic success/error messages from API responses.

## Setup Instructions

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v16+)
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally.

### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `.env`:
   ```bash
   JWT_SECRET=super_secret_jwt_key
   MONGODB_URI=mongodb://localhost:27017/assignment_db
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   The backend will run on `http://localhost:5000`.

### 3. Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm start
   ```
   The frontend will be available at `http://localhost:3000`.

## API Documentation
Once the backend is running, visit `http://localhost:5000/api-docs` to view the full Swagger documentation.

## Scalability
For detailed notes on scaling this project (microservices, caching, load balancing), see [SCALABILITY.md](./SCALABILITY.md).
