# 🚀 FluxQ — Real-time Queue Orchestration & Telemetry System

**FluxQ** is a premium, full-stack queue orchestration and telemetry application built with the MERN stack. Designed with a dark glassmorphic dashboard interface, FluxQ enables administrators to manage waiting sequences fluidly with animations, track live checkout metrics, and inspect daily volume trends.

**🔗 Live App:** [fluxq.vercel.app](https://your-app.vercel.app) *(Replace with your deployed URL)*  
**🔗 Backend API:** [fluxq-api.onrender.com/api](https://your-backend.onrender.com/api) *(Replace with your deployed URL)*

---

## ✨ System Features

- 🔐 **Manager Authentication**: High-security session tracking using JWT (JSON Web Tokens) and secure password hashing via `bcryptjs`.
- 📊 **Flow Analytics**: Live telemetry tracking average wait duration, checkout counts, cancellation rates, and daily volume trends.
- 📺 **Now Serving Desk**: A high-visibility focus card displaying the current active ticket in real-time, complete with complete/cancel triggers.
- ↕️ **Sequence Manipulation**: Fluid position adjustments (move up/down) using spring animations to reorder waitlists.
- 🔍 **Dashboard Filtering**: Fast client-side search indexing to filter active flow queues instantly.
- 🍂 **MongoDB Portability**: Pre-engineered to easily switch to a dedicated MongoDB Atlas database cluster.

---

## 🛠️ Technology Architecture

* **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Axios, Recharts, React Router v6
* **Backend**: Node.js, Express, MongoDB (Mongoose ODM), JWT Authentication, Cors
* **Hosting**: Vercel (Frontend SPA Routing), Render (Backend Node web service), MongoDB Atlas (Database)

---

## 📁 System Blueprint

```
fluxq/
├── MONGO_GUIDE.md       # Step-by-step database migration guide
├── backend/
│   ├── src/
│   │   ├── config/      # DB connect interface
│   │   ├── controllers/ # Express route handles
│   │   ├── middleware/  # Auth guards and error handlers
│   │   ├── models/      # Mongoose schemas (User, Queue, Token)
│   │   ├── routes/      # REST API route end-points
│   │   └── services/    # Queue operations logic
│   └── server.js        # Server bootloader
└── frontend/
    ├── index.html       # HTML entry & Google fonts
    ├── src/
    │   ├── api/         # Axios interceptor setups
    │   ├── components/  # Navbars, form controls, and Recharts widgets
    │   ├── context/     # Auth Context Provider
    │   ├── pages/       # Login, Register, Queues, QueueDetail, Dashboard
    │   └── index.css    # Global stylesheet & glassmorphic utilities
    └── vercel.json      # Single Page App rewrite router rules
```

---

## 🔌 API Reference Blueprint

| Route | Method | Description | Guarded |
|---|---|---|---|
| `/api/auth/register` | `POST` | Register a new administrator profile | No |
| `/api/auth/login` | `POST` | Authenticate credentials and get JWT session | No |
| `/api/auth/profile` | `PATCH` | Update profile names, email, or passwords | Yes |
| `/api/queues` | `GET` | Fetch manager's active flow queues | Yes |
| `/api/queues` | `POST` | Initialize a new flow queue environment | Yes |
| `/api/queues/:id` | `GET` | Fetch queue detail and waitlist sequence | Yes |
| `/api/queues/:id/tokens` | `POST` | Add a new ticket label into a queue waitlist | Yes |
| `/api/tokens/:id/move` | `PATCH` | Shift a token's position up or down the line | Yes |
| `/api/tokens/:id/serve` | `PATCH` | Resolve active ticket as served | Yes |
| `/api/tokens/:id/cancel` | `PATCH` | Cancel/purge ticket from the flow line | Yes |
| `/api/analytics/:id` | `GET` | Fetch average durations and join volume metrics | Yes |

---

## 🚀 Local Deployment Setup

### 1. Database Setup
Ensure you have access to a MongoDB instance. Follow the detailed steps in [MONGO_GUIDE.md](file:///e:/queuemanagement/RUGAS_TECHONOLOGIES/MONGO_GUIDE.md) to set up a dedicated Atlas Cluster.

### 2. Booting the Backend
```bash
cd backend
npm install
cp .env.example .env
# Fill in MONGO_URI, JWT_SECRET, CLIENT_URL
npm run dev
```
Server boots at `http://localhost:5000`

### 3. Booting the Frontend
```bash
cd ../frontend
npm install
cp .env.example .env
# Set VITE_API_URL=http://localhost:5000/api
npm run dev
```
Client boots at `http://localhost:5173`

---

## 🍃 Shifting Database Clusters

To point the application to your custom database, please refer to the detailed instructions in [MONGO_GUIDE.md](file:///e:/queuemanagement/RUGAS_TECHONOLOGIES/MONGO_GUIDE.md).

---

## 👤 License & Ownership
Created as an independent queue telemetry architecture project. Engineered for fluid workflows.
