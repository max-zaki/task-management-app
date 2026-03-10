# Task Management App

A full-stack task management application built with React + TypeScript (frontend) and FastAPI + SQLAlchemy + MySQL (backend), secured with Auth0.

---

## Architecture

```
task-management-app/
├── frontend/          # React + TypeScript (Vite)
│   └── src/
│       ├── types/         # TypeScript interfaces
│       ├── api/           # Fetch wrappers for backend API
│       ├── context/       # TaskContext (global state via Context API)
│       ├── components/
│       │   ├── auth/      # LoginButton, LogoutButton, ProtectedRoute
│       │   ├── layout/    # Header, Layout
│       │   └── tasks/     # TaskCard, TaskForm, TaskList
│       └── pages/         # Dashboard, TaskDetailPage, CreateTaskPage, EditTaskPage, LoginPage
└── backend/           # FastAPI + SQLAlchemy
    └── app/
        ├── main.py        # FastAPI app, CORS, startup
        ├── database.py    # SQLAlchemy engine, session, Base
        ├── models.py      # Task ORM model
        ├── schemas.py     # Pydantic request/response schemas
        ├── auth.py        # Auth0 JWT validation
        └── routers/
            └── tasks.py   # CRUD endpoints
```

---

## Prerequisites

- Node.js 18+
- Python 3.11+
- MySQL 8+
- An Auth0 account with a configured SPA application

---

## Setup

You can clone this project using: https://github.com/max-zaki/task-management-app.git

### 1. Database

Make sure your MySQL server is running and the database exists:

```sql
CREATE DATABASE IF NOT EXISTS task_mgmt_db;
```

The backend creates tables automatically on startup via SQLAlchemy.

### 2. Auth0

In your Auth0 dashboard:
- **Application type**: Single Page Application
- **Allowed Callback URLs**: `http://localhost:5173`
- **Allowed Logout URLs**: `http://localhost:5173/login`
- **Allowed Web Origins**: `http://localhost:5173`

### 3. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Copy and edit environment variables (already configured if cloned with `.env`):
```
AUTH0_DOMAIN=...
AUTH0_AUDIENCE=...
DB_HOST=localhost
DB_PORT=3306
DB_NAME=...
DB_USER=root
DB_PASSWORD=<your-password>
```

Start the backend:
```bash
uvicorn app.main:app --reload --port 8000
```

### 4. Frontend

```bash
cd frontend
npm install
npm run dev
```

The Vite dev server runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:8000`.

---

## Features

| Feature | Details |
|---|---|
| Task Dashboard | List all tasks with filter by status/priority and sort controls |
| Task Detail View | Full task view with metadata |
| Create Task | Form with validation (title required, max lengths enforced) |
| Edit Task | Pre-filled form, updates task in place |
| Delete Task | Confirm dialog before deletion |
| Auth0 Login/Logout | Secure redirect-based authentication |
| Protected Routes | Unauthenticated users redirected to `/login` |
| Per-user data | Tasks are scoped to the authenticated user's `sub` claim |
| Status tracking | `todo` → `in_progress` → `done` |
| Priority levels | `low` / `medium` / `high` with color-coded indicators |
| Due dates | Optional; overdue tasks highlighted in red |
| Context API | Global task state shared across all pages |
| TypeScript types | Strict types for all data shapes, API calls, and component props |

---

## API Endpoints

All endpoints require a valid Auth0 Bearer token.

| Method | Path | Description |
|---|---|---|
| GET | `/api/tasks/` | List authenticated user's tasks |
| POST | `/api/tasks/` | Create a new task |
| GET | `/api/tasks/{id}` | Get a single task |
| PUT | `/api/tasks/{id}` | Update a task |
| DELETE | `/api/tasks/{id}` | Delete a task |
| GET | `/health` | Health check |

---

## Tech Stack

- **Frontend**: React 18, TypeScript 5, Vite 5, React Router 6, Auth0 React SDK
- **Backend**: FastAPI, SQLAlchemy 2, PyMySQL, python-jose, Pydantic 2
- **Database**: MySQL 8
- **Auth**: Auth0
