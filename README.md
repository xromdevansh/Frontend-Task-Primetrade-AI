# PrimeTrade Frontend Developer Task Submission

This repository contains a complete **Frontend + Basic Backend** implementation for the assignment.

## Tech Stack

- **Frontend:** React + Vite + Bootstrap + React Router
- **Backend:** Node.js + Express + SQLite
- **Auth:** JWT + bcrypt password hashing

## Implemented Features

### ✅ Frontend
- Responsive UI with Bootstrap.
- Client-side validation for auth and task forms.
- Protected route for `/dashboard`.
- Search and filter UX for tasks.

### ✅ Backend
- JWT authentication endpoints:
  - `POST /api/auth/signup`
  - `POST /api/auth/login`
- Profile endpoints:
  - `GET /api/profile`
  - `PUT /api/profile`
- Task CRUD endpoints:
  - `GET /api/tasks`
  - `POST /api/tasks`
  - `PUT /api/tasks/:id`
  - `DELETE /api/tasks/:id`
- SQLite database initialization with users/tasks tables.
- Server-side validation using `express-validator`.
- Global error handling middleware.

## Run Locally

### 1) Install dependencies
```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

### 2) Configure environment
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 3) Start backend
```bash
npm run dev:backend
```

### 4) Start frontend
```bash
npm run dev:frontend
```

Frontend will run on `http://localhost:5173` and backend on `http://localhost:5000`.

## API Documentation

A starter Postman collection is available at:
- `docs/postman_collection.json`

## Security Notes

- Passwords are hashed using bcrypt before storing.
- Protected APIs use JWT bearer authentication.
- Ownership checks prevent users from accessing/modifying tasks not owned by them.
- Validation rules run on all write APIs.

## Scalability Plan (Production)

1. **Frontend scalability**
   - Introduce feature-based module folders and route-level code splitting.
   - Use React Query for caching, background refresh, retries, and stale-while-revalidate.
   - Add design tokens and reusable UI primitives for consistency at scale.

2. **Backend scalability**
   - Split into service/repository layers and domain modules.
   - Move from SQLite to Postgres with migration tooling.
   - Add refresh tokens + token revocation strategy.
   - Add rate limiting, structured logging, and centralized observability.

3. **Deployment/operations**
   - Containerize frontend/backend separately.
   - Use CI pipeline for lint/test/build and automated deployment.
   - Store secrets in environment manager (Vault/SSM/etc).
