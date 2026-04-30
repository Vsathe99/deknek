# Deknek — Full-Stack Authentication Platform

A production-ready full-stack web application with secure JWT authentication, email verification, password reset, and a premium dark-themed dashboard.

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite, React Router, Axios, React Hot Toast |
| **Backend** | Node.js, Express, Mongoose, JWT, bcryptjs |
| **Database** | MongoDB (Atlas) |
| **Email** | Nodemailer (Gmail SMTP) |
| **Security** | Helmet, CORS, Rate Limiting, HttpOnly Cookies, Zod Validation |

## 🚀 Features

- ✅ Email/password signup with email verification
- ✅ JWT authentication (HttpOnly cookies — access + refresh tokens)
- ✅ Forgot password + reset password flow
- ✅ Real-time password strength indicator
- ✅ Frontend + backend validation (Zod schemas)
- ✅ Rate limiting on auth endpoints
- ✅ Beautiful responsive dark-themed UI
- ✅ Toast notifications for all actions
- ✅ Protected routes with automatic redirects
- ✅ Glassmorphism design with animated backgrounds
- ✅ Structured logging (Winston)
- ✅ Clean layered architecture

## 📂 Project Structure

```
deknek/
├── backend/
│   ├── src/
│   │   ├── config/       # DB, email, env config
│   │   ├── controllers/  # Route handlers
│   │   ├── middleware/    # Auth, error, rate limit, validation
│   │   ├── models/       # Mongoose schemas
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   └── utils/        # ApiError, logger
│   ├── server.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── context/      # Auth context
│   │   ├── layouts/      # Auth + Dashboard layouts
│   │   ├── pages/        # Route pages
│   │   ├── services/     # Axios API client
│   │   └── utils/        # Validators
│   └── .env.example
└── README.md
```

## 🏁 Local Development Setup

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Gmail account with 2-Step Verification + App Password

### 1. Clone the repository
```bash
git clone <repo-url>
cd deknek
```

### 2. Backend setup
```bash
cd backend
cp .env.example .env
# Edit .env with your values (MongoDB URI, JWT secrets, Gmail credentials)
npm install
npm run dev
```

### 3. Frontend setup
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### 4. Open the app
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health check: http://localhost:5000/api/health

## 🔐 Environment Variables

### Backend (.env)
| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 5000) |
| `NODE_ENV` | `development` or `production` |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret for access tokens (min 16 chars) |
| `JWT_REFRESH_SECRET` | Secret for refresh tokens (min 16 chars) |
| `JWT_EXPIRES_IN` | Access token expiry (default: 15m) |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token expiry (default: 7d) |
| `GMAIL_USER` | Gmail address for sending emails |
| `GMAIL_APP_PASSWORD` | Gmail App Password (16-char code) |
| `CLIENT_URL` | Frontend URL for CORS + email links |

### Frontend (.env)
| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API base URL |

## 📧 Gmail SMTP Setup

1. Enable **2-Step Verification** on your Google account
2. Go to Google Account → Security → **App Passwords**
3. Generate a new App Password for "Mail"
4. Use the 16-character code as `GMAIL_APP_PASSWORD`

## 🌐 Deployment

### Frontend → Vercel
1. Push to GitHub
2. Import project in Vercel
3. Set root directory to `frontend`
4. Add `VITE_API_URL` environment variable
5. Deploy

### Backend → Render
1. Create a new Web Service on Render
2. Set root directory to `backend`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add all env variables from `.env.example`

### Database → MongoDB Atlas
1. Create a free cluster
2. Create a database user
3. Whitelist IPs (or allow all: 0.0.0.0/0)
4. Use the connection string as `MONGODB_URI`

## 📡 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signup` | Public | Register a new user |
| GET | `/api/auth/verify-email/:token` | Public | Verify email address |
| POST | `/api/auth/login` | Public | Login user |
| POST | `/api/auth/logout` | Private | Logout user |
| GET | `/api/auth/me` | Private | Get current user |
| POST | `/api/auth/refresh` | Public | Refresh access token |
| POST | `/api/auth/forgot-password` | Public | Request password reset |
| POST | `/api/auth/reset-password/:token` | Public | Reset password |

## 📝 License

ISC
