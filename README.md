# ACLE Phase 1

Phase 1 of ACLE (AI-powered Career Learning Ecosystem) ships the authentication and user-management foundation for the larger platform.

## What is included

- FastAPI backend with JWT auth, refresh tokens, RBAC, password hashing, and profile management
- React + Vite frontend shell with role-aware dashboards and auth pages
- PostgreSQL-oriented schema for users, roles, profiles, and refresh tokens

## Project layout

- `backend/` FastAPI application
- `frontend/` React application

## Run locally

1. Copy the env examples and fill in the secrets.
2. Install backend dependencies from `backend/pyproject.toml`.
3. Install frontend dependencies from `frontend/package.json`.
4. Start the backend on port `8000` and the frontend on port `5173`.

The frontend expects `VITE_API_URL` to point at the backend API, for example `http://localhost:8000/api`.
