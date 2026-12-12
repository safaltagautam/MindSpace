# MindSpace – Sprint 1 (Backend)

**Journal · Habits · Wellbeing** — ST5007CEM Web Development, Softwarica College (Coventry University).

Sprint 1 = *initial setup + database design + user authentication*.

## What is in Sprint 1

| Area | Status |
|---|---|
| Express 5 server, logger, 404 + error handler | done |
| PostgreSQL connection, auto-create database and `users` table (ERD) | done |
| Register / Login / Logout / Me with BCrypt + JWT in an httpOnly cookie | done |
| Roles `user` and `admin` (admin sign-up protected by an admin code) | done |
| `requireAuth` and `requireRole` middleware | done |
| Starter CRUD: **Habits** (in-memory, owner-only access) | done |
| Journal, Goals, Water, Quotes, Mood calendar, Stats, Admin pages | later sprints |

## Run it

```bash
cd Backend
npm install
cp .env.example .env      # then fill in DB_PASSWORD, JWT_SECRET, ADMIN_SIGNUP_CODE
npm run dev
```

Generate a JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Server: http://localhost:8000

## API

| Method | Route | Auth | Purpose |
|---|---|---|---|
| GET | `/api/health` | – | health check |
| GET | `/api/about` | – | project + version |
| POST | `/api/auth/register` | – | body: `name, email, password, confirmPassword?, role?, adminCode?` |
| POST | `/api/auth/login` | – | body: `email, password, role?` (sets cookie) |
| POST | `/api/auth/logout` | – | clears cookie |
| GET | `/api/auth/me` | user | current account |
| GET | `/api/habits?search=` | user | list own habits |
| GET | `/api/habits/:id` | user | one own habit |
| POST | `/api/habits` | user | body: `habit_name` |
| PUT | `/api/habits/:id` | user | body: `habit_name` |
| DELETE | `/api/habits/:id` | user | delete own habit |

## Folder structure

```
Backend/
  server.js
  src/
    config/       db.js, initDB.js
    middleware/   logger.js, notfound.js, errorHandler.js, auth.js
    models/       userModel.js
    data/         habitsdata.js      (in-memory, replaced by DB in Sprint 2)
    controller/   authController.js, habitsController.js
    routes/       authRoutes.js, habitsRoutes.js
    utils/        AppError.js, token.js, validator.js
    scripts/      showUsers.js, resetUsers.js
```
