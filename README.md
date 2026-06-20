# RideSync

**Route-Based Fuel Sharing and Ride Matching Platform**

RideSync is a full-stack web application designed to optimize urban transportation by connecting riders with drivers who are already traveling along similar routes. Instead of creating a brand new trip for every booking like traditional ride-hailing apps, RideSync makes use of journeys that are already happening — a driver going from home to work, for instance — and matches nearby riders heading the same way.

The goal isn't to help drivers turn a profit or to give riders a premium, on-demand experience. It's much simpler than that:

- **Drivers** get to offset the fuel cost of a trip they were going to make anyway, by sharing it with a rider going the same way.
- **Riders** get a simple, low-cost way to travel — roughly **half of what a typical ride-hailing service would charge** — without detours, surge pricing, or dedicated trips.

By matching riders to drivers whose routes already align with their destination, RideSync reduces unnecessary detours, lowers per-trip fuel consumption, and makes better use of vehicle journeys that would otherwise carry just one person.

## How it works

- Riders enter a pickup point and destination. RideSync only surfaces drivers who are **close enough to walk to (within ~20 meters)** and whose **existing route already overlaps with the rider's destination** — the rider walks to the car, the driver doesn't detour.
- Drivers go online, share their live location, and review incoming ride requests from riders along their route, accepting or declining each one.
- Both sides see an interactive map with live location markers and route polylines, so it's clear whether a match actually makes sense before committing.
- Fuel cost is split between driver and rider rather than charged as a full fare, which is what keeps the cost on the rider's side low and gives the driver a partial refund on a trip they were already making.

## Current status

This repository is a working prototype. Authentication, role-based access, and the rider/driver matching *UI and matching logic* are implemented. Real-time ride allocation between actual users (via Socket.IO), a backend ride/request API, and payments are not implemented yet — see [Roadmap](#roadmap).

## Tech stack

**Frontend**
- React 18 + Vite
- Tailwind CSS
- React Router
- Leaflet / React-Leaflet (interactive maps)
- Socket.IO client (wired up, not yet connected to live backend events)

**Backend**
- Node.js + Express
- MongoDB (via Mongoose) — designed for MongoDB Atlas
- JWT-based authentication
- bcrypt password hashing

## Project structure

```
RideSync/
├── src/                      # Frontend (React)
│   ├── pages/
│   │   ├── AuthPage.jsx          # Login / signup
│   │   ├── RiderDashboard.jsx    # Rider route matching + request flow
│   │   └── DriverDashboard.jsx   # Driver availability + ride requests
│   ├── components/
│   │   ├── MapView.jsx           # Leaflet map, markers, route polylines
│   │   ├── AppLayout.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── SectionCard.jsx
│   │   └── StatusPill.jsx
│   ├── context/AuthContext.jsx   # Auth state, token persistence
│   ├── hooks/useGeolocation.js   # Live geolocation tracking
│   ├── services/
│   │   ├── auth.js               # API calls to backend auth routes
│   │   └── socket.js             # Socket.IO client setup
│   └── data/mockData.js          # Prototype driver/ride data used for matching demo
│
├── backend/                  # Backend (Express)
│   └── src/
│       ├── server.js             # Entry point
│       ├── app.js                # Express app, CORS, routes, error handling
│       ├── config/
│       │   ├── env.js            # Environment variable loading/validation
│       │   └── db.js             # MongoDB connection
│       ├── controllers/authController.js
│       ├── routes/authRoutes.js
│       ├── middleware/auth.js    # JWT verification middleware
│       ├── models/User.js        # Rider/driver user schema
│       └── utils/                # Token generation, response sanitizing
│
└── index.html, vite.config.js, tailwind.config.js, ...
```

## Getting started

### Prerequisites

- Node.js (v18+ recommended)
- A MongoDB connection string (e.g. from [MongoDB Atlas](https://www.mongodb.com/atlas))

### 1. Clone the repository

```bash
git clone https://github.com/navi188/RideSync.git
cd RideSync
```

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-name>.mongodb.net/ridesync?retryWrites=true&w=majority&appName=RideSync
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
JWT_EXPIRES_IN=7d
```

Run the backend:

```bash
npm run dev     # nodemon, auto-restarts on changes
# or
npm start
```

The backend will start on `http://localhost:5000` and exposes a health check at `GET /api/health`.

### 3. Frontend setup

From the project root:

```bash
npm install
cp .env.example .env
```

Fill in `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Run the frontend:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.



## Roadmap

- Real-time ride matching and live tracking over Socket.IO between actual driver/rider sessions
- Backend APIs for ride requests, acceptance/rejection, and trip lifecycle (currently simulated on the frontend with mock data)
- Persisted ride/trip history
- Fare/fuel-share calculation based on real distance and route overlap
- Payment integration
- Driver verification and in-app safety features
- Smarter route-overlap matching (currently a simple keyword/distance check)

