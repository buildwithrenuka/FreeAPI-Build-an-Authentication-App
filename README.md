# AuthFlow — Express Authentication App

A clean, fully-structured Express app implementing the FreeAPI authentication flow.

## Project Structure

```
authflow/
├── server.js                   # Entry point — Express setup
├── package.json
│
├── routes/
│   ├── auth.routes.js          # POST /auth/register, /login, /logout
│   └── page.routes.js          # GET /, /login, /register, /dashboard
│
├── controllers/
│   ├── auth.controller.js      # Register / Login / Logout logic
│   └── page.controller.js      # Render views + session check
│
├── middlewares/
│   └── auth.middleware.js      # requireAuth / redirectIfAuth guards
│
├── utils/
│   └── api.js                  # All FreeAPI HTTP calls (register, login, logout, current-user)
│
├── views/                      # EJS templates
│   ├── partials/
│   │   ├── head.ejs            # Shared <head> tag
│   │   └── logo.ejs            # Shared logo block
│   ├── login.ejs
│   ├── register.ejs
│   └── dashboard.ejs
│
└── public/
    ├── css/
    │   └── style.css           # All styles
    └── js/
        ├── toast.js            # Reusable toast notification utility
        ├── login.js            # Login page JS
        ├── register.js         # Register page JS
        └── dashboard.js        # Dashboard / logout JS
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (with auto-reload)
npm run dev

# Or start normally
npm start
```

App runs at: **http://localhost:3000**

## API Endpoints Used

| Method | FreeAPI Endpoint                          | Purpose          |
|--------|-------------------------------------------|------------------|
| POST   | /api/v1/users/register                    | Create account   |
| POST   | /api/v1/users/login                       | Sign in          |
| POST   | /api/v1/users/logout                      | Sign out         |
| GET    | /api/v1/users/current-user                | Get profile      |

## App Routes

| Method | Route            | Description                        |
|--------|------------------|------------------------------------|
| GET    | /                | Redirects to /login or /dashboard  |
| GET    | /login           | Login page                         |
| GET    | /register        | Register page                      |
| GET    | /dashboard       | Profile page (auth protected)      |
| POST   | /auth/login      | API: login                         |
| POST   | /auth/register   | API: register                      |
| POST   | /auth/logout     | API: logout (auth protected)       |
