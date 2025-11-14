# 🏗️ New Project Structure

## ✅ Separation Complete!

The admin portal is now a **completely separate application** from the frontend.

## 📁 Directory Structure

```
MVP-02/
├── backend/              # Node.js + Express API
│   ├── src/
│   ├── package.json
│   └── .env
│
├── frontend/             # Customer-facing React app
│   ├── src/
│   ├── package.json
│   └── .env
│
└── admin/                # Admin portal React app (NEW!)
    ├── src/
    ├── package.json
    └── .env
```

## 🚀 How to Run

### Terminal 1: Backend (Port 4000)
```bash
cd backend
npm run dev
```

### Terminal 2: Frontend (Port 5173)  
```bash
cd frontend
npm run dev
```

### Terminal 3: Admin (Port 5174)
```bash
cd admin
npm run dev
```

## 🔗 Access URLs

| Application | URL | Purpose |
|------------|-----|---------|
| **Backend API** | http://localhost:4000 | REST API |
| **Frontend** | http://localhost:5173 | Customer website |
| **Admin Portal** | http://localhost:5174 | Admin dashboard |

## 📊 What Changed

### ✅ Admin Portal
- **NEW:** Standalone application in `/admin` directory
- **NEW:** Runs on port 5174
- **NEW:** Independent deployment
- **NEW:** Own package.json and dependencies
- **Routes:** `/login`, `/dashboard`, `/orders`, `/services`, `/promo-codes`

### ✅ Frontend
- **REMOVED:** All admin routes (`/admin/*`)
- **REMOVED:** Admin components and pages
- **CLEANER:** Only customer-facing features
- **Routes:** `/`, `/services`, `/about`, `/contact`, `/login`, `/signup`, `/my-bookings`

### ✅ Backend
- **UNCHANGED:** Serves both frontend and admin
- **UNCHANGED:** All API endpoints work for both applications

## 🎯 Benefits

1. **Separation of Concerns** - Admin and customer code completely separate
2. **Independent Deployment** - Deploy frontend and admin separately
3. **Better Security** - Admin can be hosted on different domain/subdomain
4. **Cleaner Codebase** - No mixing of admin and customer code
5. **Independent Scaling** - Scale admin and frontend independently

## 🔐 Admin Credentials

- **Email:** admin@pestnfix.com
- **Password:** admin123456

## 📝 First Time Setup

```bash
# 1. Backend - Create admin & promo codes
cd backend
npm run seed:admin
npm run seed:promo

# 2. Install admin dependencies
cd ../admin
npm install

# 3. Start all services (3 terminals)
# Terminal 1: cd backend && npm run dev
# Terminal 2: cd frontend && npm run dev
# Terminal 3: cd admin && npm run dev
```

## ✨ Success!

You now have:
- ✅ Separate admin portal
- ✅ Clean frontend
- ✅ All features working
- ✅ Better project structure

Navigate to:
- **Customer Site:** http://localhost:5173
- **Admin Portal:** http://localhost:5174/login

