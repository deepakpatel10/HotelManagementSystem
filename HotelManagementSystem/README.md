# 🏨 Aurum Hotel Management System

A full-stack hotel management system built with **React** (frontend) and **Spring Boot** (backend), using H2 in-memory database — no external database setup required.

---

## 🔗 Live Demo Links

> **Replace these after deploying:**

| Service | URL |
|---------|-----|
| 🌐 Frontend (Vercel) | `https://your-app.vercel.app` |
| ⚙️ Backend API (Railway) | `https://your-app.up.railway.app` |
| 🗄️ H2 Console | `https://your-app.up.railway.app/h2-console` |

---

## 🗂️ Project Structure

```
hotel-management/
├── backend/                  ← Spring Boot (Java 17)
│   ├── src/main/java/com/hotel/
│   │   ├── controller/       ← REST API controllers
│   │   ├── model/            ← JPA entities (Room, Guest, Booking)
│   │   ├── repository/       ← Spring Data JPA repositories
│   │   ├── service/          ← Business logic
│   │   └── CorsConfig.java   ← CORS configuration
│   └── src/main/resources/
│       ├── application.properties
│       └── data.sql          ← Sample seed data
└── frontend/                 ← React + Vite
    └── src/
        ├── api/              ← Axios API client
        ├── components/       ← Layout, Modal, FormFields
        └── pages/            ← Dashboard, Rooms, Guests, Bookings
```

---

## ✨ Features

- **Dashboard** — Occupancy rate, revenue, room status overview, recent bookings
- **Rooms** — Add/edit/delete rooms, quick status updates (Available/Occupied/Maintenance)
- **Guests** — Register and manage hotel guests with ID verification
- **Bookings** — Create bookings, check-in, check-out, cancel — all in one click
- **H2 In-Memory DB** — Zero database setup; sample data loaded automatically on startup
- **CORS pre-configured** — Frontend and backend communicate seamlessly

---

## 🚀 Deployment Guide (Step by Step)

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Hotel Management System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/hotel-management.git
git push -u origin main
```

---

### Step 2 — Deploy Backend to Railway

1. Go to [railway.app](https://railway.app) and sign up with GitHub (free, no credit card)
2. Click **New Project → Deploy from GitHub repo**
3. Select your `hotel-management` repository
4. Railway auto-detects Java/Maven — wait for the build (5–7 min)
5. Once deployed, go to **Settings → Networking → Generate Domain**
6. Copy your Railway URL, e.g. `https://hotel-management-production.up.railway.app`

> ⚠️ If Railway asks for a root directory, set it to `backend`

**Test it:** Open `https://YOUR-RAILWAY-URL/api/rooms` — you should see JSON room data.

---

### Step 3 — Deploy Frontend to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up with GitHub (free)
2. Click **Add New Project → Import** your `hotel-management` repo
3. Set these settings:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add Environment Variable:
   - **Name:** `VITE_API_BASE_URL`
   - **Value:** `https://YOUR-RAILWAY-URL` (from Step 2)
5. Click **Deploy** — done in ~1 minute

---

### Step 4 — Final Check

Open your Vercel URL. The frontend should load and connect to the Railway backend automatically.

Share the **Vercel URL** with your professor — that's the only link needed.

---

## 🔧 Running Locally

### Backend
```bash
cd backend
./mvnw spring-boot:run
# API runs at http://localhost:8080
# H2 console at http://localhost:8080/h2-console
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env.local   # (already points to localhost:8080)
npm run dev
# UI runs at http://localhost:5173
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/rooms` | List all rooms |
| POST | `/api/rooms` | Create a room |
| PUT | `/api/rooms/{id}` | Update a room |
| DELETE | `/api/rooms/{id}` | Delete a room |
| PATCH | `/api/rooms/{id}/status?status=AVAILABLE` | Update room status |
| GET | `/api/guests` | List all guests |
| POST | `/api/guests` | Register a guest |
| PUT | `/api/guests/{id}` | Update guest |
| DELETE | `/api/guests/{id}` | Delete guest |
| GET | `/api/bookings` | List all bookings |
| POST | `/api/bookings` | Create a booking |
| PATCH | `/api/bookings/{id}/checkin` | Check in |
| PATCH | `/api/bookings/{id}/checkout` | Check out |
| PATCH | `/api/bookings/{id}/cancel` | Cancel booking |
| GET | `/api/dashboard/stats` | Dashboard statistics |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, React Router, Axios |
| Backend | Spring Boot 3.2, Spring Data JPA, Lombok |
| Database | H2 in-memory (embedded, zero setup) |
| Frontend Deploy | Vercel (free) |
| Backend Deploy | Railway (free) |

---

## 📝 Notes

- **Data resets on restart** — H2 is in-memory. Sample data is reloaded from `data.sql` each time.
- Railway's free tier keeps the backend alive; no sleeping after inactivity.
- All CORS settings are pre-configured to allow Vercel → Railway communication.
