# 🎫 Queue Management System

A full-stack queue management application built for the Rugas Technologies assignment. Managers can log in, create queues, add tokens (people), reorder and serve them, and track wait-time analytics — all from a clean dashboard.

**🔗 Live App:** [rugas-techonologies.vercel.app](https://rugas-techonologies.vercel.app)
**🔗 Backend API:** [queue-app-backend-6ljj.onrender.com/api](https://queue-app-backend-6ljj.onrender.com/api)

> ⚠️ The backend is hosted on Render's free tier, which spins down after inactivity. The first request after idle time may take 30–50 seconds to respond — please allow it to load.

---

## ✨ Features

- 🔐 **Manager authentication** — register and log in with JWT-based sessions
- 📋 **Queue creation** — create multiple named queues
- ➕ **Add tokens** — add new people into a queue
- 👀 **Live queue view** — see everyone currently waiting, in order
- ↕️ **Reorder tokens** — move any token up or down in the queue
- ✅ **Serve token** — assign the token at the top of the queue with one click
- ❌ **Cancel token** — remove a token from the queue at any point
- 📊 **Analytics dashboard** — average wait time, served/cancelled/waiting counts, and daily join trends

---

## 🖥️ Screenshots

| Queue View | Dashboard |
|---|---|
| _add screenshot_ | _add screenshot_ |

> Replace the placeholders above with actual screenshots from `/screenshots` before submitting.

---

## 🛠️ Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS, React Router, Axios, Recharts
**Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs
**Deployment:** Vercel (frontend), Render (backend), MongoDB Atlas (database)

---

## 📁 Project Structure

```
queue-app/
├── backend/
│   ├── src/
│   │   ├── config/          # DB connection
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Auth guard, error handler
│   │   ├── models/          # Mongoose schemas (User, Queue, Token)
│   │   ├── routes/          # API route definitions
│   │   └── services/        # Business logic (analytics, token ordering)
│   └── server.js
└── frontend/
    ├── src/
    │   ├── api/              # Axios client
    │   ├── components/       # Reusable UI components + charts
    │   ├── context/          # Auth context
    │   └── pages/            # Login, Register, Queues, Queue Detail, Dashboard
    └── vercel.json           # SPA rewrite config
```

---

## 🔌 API Reference

| Endpoint | Method | Description |
|---|---|---|
| `/api/auth/register` | POST | Create a new manager account |
| `/api/auth/login` | POST | Authenticate and receive a JWT |
| `/api/queues` | GET / POST | List manager's queues / create a new queue |
| `/api/queues/:queueId/tokens` | GET / POST | List tokens in a queue / add a new token |
| `/api/tokens/:id/move` | PATCH | Move a token up or down in the queue |
| `/api/tokens/:id/serve` | PATCH | Mark the top token as served |
| `/api/tokens/:id/cancel` | PATCH | Cancel a token |
| `/api/analytics` | GET | Aggregate wait time and queue trend data |

---

## 🚀 Running Locally

### Prerequisites
- Node.js 18+
- A MongoDB connection string (local or [Atlas](https://www.mongodb.com/atlas))

### Backend

```bash
cd queue-app/backend
npm install
cp .env.example .env
# fill in MONGO_URI, JWT_SECRET, CLIENT_URL in .env
npm start
```
Runs on `http://localhost:5000`

### Frontend

```bash
cd queue-app/frontend
npm install
cp .env.example .env
# set VITE_API_URL=http://localhost:5000/api
npm run dev
```
Runs on `http://localhost:5173`

---

## ☁️ Deployment

- **Backend** is deployed on [Render](https://render.com) as a Node web service, with `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` set as environment variables.
- **Frontend** is deployed on [Vercel](https://vercel.com) with Root Directory set to `queue-app/frontend` and `VITE_API_URL` pointing at the Render backend's `/api` path. A `vercel.json` rewrite rule ensures client-side routes resolve correctly on direct load/refresh.

---

## 🔮 Future Improvements

- Code-split the frontend bundle for faster initial load
- Add password-reset flow
- Real-time updates via WebSockets instead of manual refresh
- Multi-manager / role-based access per organization

---

## 👤 Author

**Arbab**

Assignment submission for Rugas Technologies — July 2026
