# 🚀 How to Start the Application

## ⚠️ IMPORTANT: You Need TWO Terminal Windows

### Terminal 1: Backend Server

```bash
cd /Users/aashishswami/Downloads/MVP-02/backend
npm run dev
```

**Expected Output:**
```
Backend running on http://localhost:4000
```

✅ Keep this terminal running!

---

### Terminal 2: Frontend Server

```bash
cd /Users/aashishswami/Downloads/MVP-02/frontend
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

✅ Keep this terminal running!

---

## 🔗 Access the Application

Once **BOTH** servers are running:

### Admin Portal
- **URL:** http://localhost:5173/admin/login
- **Email:** admin@pestnfix.com
- **Password:** admin123456

### User Website  
- **URL:** http://localhost:5173/

---

## 🛠️ Troubleshooting

### "Site can't be reached" error?
- ✅ Make sure **both terminal windows** are running
- ✅ Check for any errors in the terminal output
- ✅ Verify ports 4000 (backend) and 5173 (frontend) aren't being used

### Port already in use?
```bash
# Kill processes on port 5173 (frontend)
lsof -ti:5173 | xargs kill -9

# Kill processes on port 4000 (backend)
lsof -ti:4000 | xargs kill -9

# Then start the servers again
```

### Still not working?
1. Close all terminals
2. Open Terminal 1, start backend
3. Wait for "Backend running" message
4. Open Terminal 2, start frontend
5. Wait for "Local: http://localhost:5173/" message
6. Navigate to http://localhost:5173/admin/login

---

## ✅ Verification

Backend is running if you can visit:
- http://localhost:4000/api/health

Frontend is running if you can visit:
- http://localhost:5173/

Both must be running for the admin portal to work!

