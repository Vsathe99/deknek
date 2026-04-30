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

This project uses a monorepo structure. Both the frontend and backend live in the same repository but are deployed as separate services.

### Step 1: Push your code to GitHub
```bash
git commit -m "Ready for deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/deknek.git
git push -u origin main
```

### Step 2: Deploy Backend to Render
1. Go to [Render Dashboard](https://dashboard.render.com/) and click **New > Web Service**.
2. Connect your GitHub account and select your `deknek` repository.
3. Configure the Web Service settings:
   - **Name:** `deknek-backend`
   - **Root Directory:** `backend` *(⚠️ Extremely Important!)*
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add all environment variables from your `backend/.env` file.
   - Set `NODE_ENV` to `production`.
   - Leave `CLIENT_URL` blank for a moment (we will update this after deploying the frontend).
5. Click **Create Web Service**. Wait for the build to finish and copy your Render URL.

### Step 3: Deploy Frontend to Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New > Project**.
2. Import your `deknek` GitHub repository.
3. Configure the Project settings:
   - **Project Name:** `deknek-frontend`
   - **Framework Preset:** Vite
   - **Root Directory:** Edit this and select the `frontend` folder! *(⚠️ Extremely Important!)*
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Expand **Environment Variables** and add:
   - `VITE_API_URL` = `https://deknek-backend.onrender.com/api` *(Make sure to use your actual Render URL and append `/api` to the end!)*
5. Click **Deploy**. Vercel will build your React application.
6. Once deployed, copy your new Vercel URL (e.g., `https://deknek-frontend.vercel.app`).

### Step 4: Final Configuration (CORS & Cookies)
Render needs to know about Vercel to allow CORS and securely pass cookies across domains.
1. Go back to your **Render** Dashboard for the `deknek-backend` service.
2. Go to the **Environment** tab.
3. Add or update the `CLIENT_URL` variable to equal your Vercel URL (e.g., `https://deknek-frontend.vercel.app` — no trailing slash).
4. Save changes. Render will automatically redeploy the backend with the new configuration.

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
