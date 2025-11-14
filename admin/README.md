# 🛡️ PestnFix Admin Portal

Standalone admin application for managing the PestnFix service platform.

## 📦 What's Inside

- **Dashboard** - Real-time statistics and overview
- **Orders Management** - View, search, filter, and update orders
- **Services Management** - Full CRUD operations for services
- **Promo Codes** - Create and manage discount codes

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Admin Server

```bash
npm run dev
```

**Admin portal runs on:** http://localhost:5174

### 3. Login

- **URL:** http://localhost:5174/login
- **Email:** admin@pestnfix.com
- **Password:** admin123456

⚠️ **Change password after first login!**

## 🗂️ Project Structure

```
admin/
├── src/
│   ├── pages/           # Admin pages
│   │   ├── AdminLogin.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── AdminOrders.tsx
│   │   ├── AdminServices.tsx
│   │   └── AdminPromoCodes.tsx
│   ├── components/
│   │   ├── AdminLayout.tsx
│   │   └── ui/         # Shadcn UI components
│   ├── hooks/
│   │   ├── use-admin-auth.ts
│   │   └── use-toast.ts
│   ├── lib/
│   │   ├── api.ts      # API client
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env
├── package.json
└── vite.config.ts
```

## 🔧 Configuration

### Environment Variables

Create/edit `.env`:

```env
VITE_API_URL=http://localhost:4000/api
```

### Port Configuration

Admin runs on port **5174** (configured in `vite.config.ts`)

This is separate from the frontend (5173) to avoid conflicts.

## 🎯 Features

### Dashboard
- Total revenue
- Order counts by status
- Today's orders
- Recent orders list

### Orders Management
- Pagination & search
- Filter by status
- View full order details
- Update order status
- Assign technicians
- Handle cancellations

### Services Management
- Add new services
- Edit existing services
- Enable/disable services
- Delete services
- Manage pricing & features

### Promo Codes
- Create discount codes
- Set validity periods
- Usage limits
- First-time customer restrictions
- Track usage statistics

## 🔐 Authentication

Uses JWT tokens stored in `localStorage`:
- Key: `admin_token`
- Expires: 7 days

Protected routes redirect to `/login` if not authenticated.

## 📡 API Integration

All API calls go through the backend at `http://localhost:4000/api`

Admin endpoints:
- `POST /admin/auth/login`
- `GET /admin/orders`
- `GET /admin/orders/statistics`
- `PATCH /admin/orders/:id/status`
- `GET /admin/services`
- `POST /admin/services`
- `PATCH /admin/services/:id`
- `DELETE /admin/services/:id`
- `GET /admin/promo`
- `POST /admin/promo`
- `PATCH /admin/promo/:id`

## 🛠️ Development

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🔄 Running All Services

You need **3 terminal windows**:

1. **Backend:** `cd backend && npm run dev` (port 4000)
2. **Frontend:** `cd frontend && npm run dev` (port 5173)
3. **Admin:** `cd admin && npm run dev` (port 5174)

## 🎨 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Shadcn/ui** - UI components
- **Radix UI** - Headless components
- **React Router** - Routing
- **TanStack Query** - Data fetching

## 📝 Notes

- Admin portal is completely separate from the customer-facing frontend
- No shared dependencies between admin and frontend (except backend API)
- Independent deployment possible
- Can be hosted on different domains/subdomains

## ✅ Verification

1. Backend running: http://localhost:4000/api/health
2. Frontend running: http://localhost:5173
3. Admin running: http://localhost:5174

All three must be running for full system functionality!

