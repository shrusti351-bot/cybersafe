## CyberSafe Hub

CyberSafe Hub is a cyber safety & awareness platform (no AI detection) that:
- Teaches users about common cyber threats (learning modules)
- Shows real-world scam examples
- Lets users report fraud (with optional screenshot upload)
- Provides a dashboard with daily tips, alerts, and stats
- Supports multi-language UI/content: English (`en`), Hindi (`hi`), Kannada (`kn`)

### Tech
- Frontend: HTML + Tailwind CDN + Vanilla JS
- Backend: Node.js + Express (REST)
- DB: MongoDB + Mongoose
- Auth: JWT (httpOnly cookie)

---

## Setup (Windows / PowerShell)

### 1) Start MongoDB
You need a MongoDB instance running locally (or Atlas). Example local URI:
- `mongodb://127.0.0.1:27017/cybersafe_hub`

### 2) Backend install
From repo root:

```bash
cd cybersafe-hub/backend
copy .env.example .env
npm install
```

### 3) Seed database

```bash
npm run seed
```

Seeded admin:
- Email: `admin@cybersafe.com`
- Password: `Admin@1234`

### 4) Run backend

```bash
npm run dev
```

Backend runs on `http://localhost:5000`.

### 5) Run frontend
Open `cybersafe-hub/frontend/index.html` with a static server (recommended).

If you use VS Code Live Server, keep `FRONTEND_ORIGIN=http://localhost:5500` in `.env`.

---

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (protected)
- `POST /api/auth/logout`

### Learning Modules
- `GET /api/modules?category=&difficulty=&lang=`
- `GET /api/modules/:id`
- `POST /api/modules` (admin)
- `PUT /api/modules/:id` (admin)
- `DELETE /api/modules/:id` (admin)

### Scam Examples
- `GET /api/scams?type=&platform=&lang=`
- `GET /api/scams/featured?lang=`
- `GET /api/scams/:id`
- `POST /api/scams/suggest` (public, status=pending)
- `PUT /api/scams/:id/approve` (admin)

### Reports
- `POST /api/reports` (public, multipart supported: field `screenshot`)
- `GET /api/reports` (admin)
- `GET /api/reports/:reportId` (public)
- `PUT /api/reports/:id/status` (admin)

### Dashboard
- `GET /api/dashboard/stats`
- `GET /api/tips/today?lang=`
- `GET /api/alerts?lang=`

