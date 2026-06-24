# Fastigo AI Task Manager

A full-stack AI-powered Project and Task Management Platform built for the Fastigo AI coding assignment.

Repository: https://github.com/raj0811/Fastigo-Ai-Taskmanager.git

## Project Structure

```txt
Fastigo-Ai-Taskmanager
│
├── fastigo.ai              # Backend - NestJS
├── fastigo-frontend        # Frontend - React/Vite
└── docker-compose.yml      # Docker setup
```

## Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* Axios
* React Router DOM
* React Toastify
* Nginx Docker Server

### Backend

* NestJS
* TypeScript
* MongoDB
* Mongoose
* Redis
* JWT Authentication
* Google Gemini AI
* Jest
* Docker

## Features

* User Signup and Login
* JWT Protected APIs
* Project CRUD
* Task CRUD
* Task Status Tracking
* Task Search and Filters
* AI-generated Task Summaries using Gemini
* Redis Caching for task/project listing
* Dockerized frontend, backend, and Redis
* Responsive UI
* Unit Test Coverage

## Prerequisites

Before running the project, make sure you have:

* Docker Desktop installed
* Docker Engine running
* MongoDB Atlas connection string
* Google Gemini API Key

## Environment Setup

### Backend Environment

Create a `.env` file inside:

```txt
fastigo.ai/.env
```

Add:

```env
PORT=4000
MONGO_URI=<your_mongodb_connection_string>
JWT_SECRET=<your_jwt_secret>
GEMINI_API_KEY=<your_gemini_api_key>
REDIS_HOST=redis
REDIS_PORT=6379
```

### Frontend Environment

Create a `.env` file inside:

```txt
fastigo-frontend/.env
```

Add:

```env
VITE_API_URL=http://localhost:4000
```

## Run Project Using Docker

From the root folder:

```bash
docker compose up --build
```

This will start:

* Frontend container
* Backend container
* Redis container

## Application URLs

Frontend:

```txt
http://localhost:3000
```

Backend:

```txt
http://localhost:4000
```

## Stop Project

```bash
docker compose down
```

## Run Backend Locally

```bash
cd fastigo.ai
npm install
npm run start:dev
```

Backend runs on:

```txt
http://localhost:4000
```

## Run Frontend Locally

```bash
cd fastigo-frontend
npm install
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

## API Overview

### User APIs

```http
POST /user/create
POST /user/login
```

### Project APIs

```http
POST /project/create
PUT /project/update/:id
DELETE /project/delete/:id
GET /project/fetch-all
```

### Task APIs

```http
POST /task/create
PATCH /task/:taskId
DELETE /task/delete/:taskId
PATCH /task/:taskId/status
GET /task/fetch-all
POST /task/generate-summary
```

## Task Filters

The task fetch API supports:

```txt
status
search
startDate
endDate
dueStart
dueEnd
page
limit
```

Example:

```http
GET /task/fetch-all?search=refund&status=TODO&page=1&limit=10
```

## Architecture Diagram

```mermaid
flowchart TD
    U[User] --> FE[React Frontend<br/>Vite + TypeScript + Tailwind]

    FE -->|JWT Auth Requests| API[NestJS Backend]

    API --> AUTH[User/Auth Module]
    API --> PROJECT[Project Module]
    API --> TASK[Task Module]
    API --> AI[AI Summary Service]

    AUTH --> DB[(MongoDB)]
    PROJECT --> DB
    TASK --> DB

    PROJECT --> REDIS[(Redis Cache)]
    TASK --> REDIS

    PROJECT -->|Create/Update/Delete| CACHE1[Invalidate Project Cache]
    TASK -->|Create/Update/Delete/Status Change| CACHE2[Invalidate Task Cache]

    CACHE1 --> REDIS
    CACHE2 --> REDIS

    AI --> GEMINI[Google Gemini API]
```

## System Flow

1. User signs up or logs in.
2. Backend returns a JWT token.
3. Frontend stores token in localStorage.
4. Protected APIs are called with Bearer token.
5. Backend validates token using Auth Guard.
6. Projects and tasks are stored in MongoDB.
7. Redis caches project and task listing APIs.
8. Cache is invalidated on create, update, delete, and status changes.
9. Gemini AI generates task summaries from title and description.

## Testing

Run backend tests:

```bash
cd fastigo.ai
npm run test
```

Run test coverage:

```bash
npm run test:cov
```

## Test Report

Current tested modules include:

* Project Service
* Task Service
* User Service
* Redis Service

Coverage summary achieved during development:

```txt
Statements: 96%+
Branches: 78%+
Functions: 88%+
Lines: 96%+
```

## Docker Notes

Inside Docker, Redis host must be:

```env
REDIS_HOST=redis
```

For local development without Docker, Redis host can be:

```env
REDIS_HOST=localhost
```

## Deployment Instructions

For deployment on a VPS:

1. Clone repository.

```bash
git clone https://github.com/raj0811/Fastigo-Ai-Taskmanager.git
cd Fastigo-Ai-Taskmanager
```

2. Add backend `.env`.

```txt
fastigo.ai/.env
```

3. Add frontend `.env`.

```txt
fastigo-frontend/.env
```

4. Start using Docker Compose.

```bash
docker compose up --build -d
```

5. Verify containers.

```bash
docker ps
```

6. Open frontend.

```txt
http://<server-ip>:3000
```

7. Backend will be available on:

```txt
http://<server-ip>:4000
```

## Author

Raj Barmaiya
