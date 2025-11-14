# 🚀 Share Your Website with Friends Using Ngrok

## Quick Start

### 1️⃣ Install Ngrok (One-time setup)

```bash
# Install using Homebrew
brew install ngrok

# OR download from https://ngrok.com/download
```

### 2️⃣ Sign up and Get Auth Token (One-time setup)

1. Sign up at https://dashboard.ngrok.com/signup
2. Get your auth token from https://dashboard.ngrok.com/get-started/your-authtoken
3. Run in terminal:
```bash
ngrok config add-authtoken YOUR_AUTH_TOKEN_HERE
```

---

## 🎯 How to Share (Every Time)

You'll need **4 terminal windows**. Follow these steps:

### **Terminal 1: Start Backend**
```bash
cd /Users/aashishswami/Downloads/MVP-02/backend
npm run dev
```
Wait until you see: `Backend running on http://localhost:4000`

---

### **Terminal 2: Expose Backend with Ngrok**
```bash
ngrok http 4000
```

You'll see output like this:
```
Forwarding   https://abcd-1234-5678.ngrok-free.app -> http://localhost:4000
```

**📋 COPY the https URL** (e.g., `https://abcd-1234-5678.ngrok-free.app`)

---

### **Terminal 3: Start Frontend**

First, create/update the frontend `.env` file with your ngrok backend URL:

```bash
cd /Users/aashishswami/Downloads/MVP-02/frontend

# Create .env file with your backend ngrok URL
echo "VITE_API_URL=https://YOUR-BACKEND-NGROK-URL.ngrok-free.app/api" > .env
```

**Important:** Replace `YOUR-BACKEND-NGROK-URL.ngrok-free.app` with the actual URL from Terminal 2!

Example:
```bash
echo "VITE_API_URL=https://abcd-1234-5678.ngrok-free.app/api" > .env
```

Then start the frontend:
```bash
npm run dev
```

Wait until you see: `Local: http://localhost:8080/`

---

### **Terminal 4: Expose Frontend with Ngrok**
```bash
ngrok http 8080
```

You'll see output like this:
```
Forwarding   https://wxyz-9876-5432.ngrok-free.app -> http://localhost:8080
```

**🎉 SHARE this frontend URL with your friends!**

---

### **Terminal 5: Update Backend CORS (Important!)**

Your backend needs to accept requests from the ngrok URLs. Update the backend `.env` file:

```bash
cd /Users/aashishswami/Downloads/MVP-02/backend

# Add both your frontend ngrok URL and localhost
echo "FRONTEND_ORIGIN=https://YOUR-FRONTEND-NGROK-URL.ngrok-free.app,http://localhost:8080" >> .env
```

**Then restart your backend (Terminal 1):**
- Press `Ctrl+C` to stop
- Run `npm run dev` again

---

## 📱 Share With Friends

Send them the **Frontend Ngrok URL** (from Terminal 4), for example:
```
https://wxyz-9876-5432.ngrok-free.app
```

They can open this URL in any browser and use your website! 🎉

---

## ⚠️ Important Notes

1. **Keep all terminals running** while your friends are using the website
2. **URLs change every time** you restart ngrok (unless you have a paid plan)
3. **First visit warning**: Users may see an ngrok warning page - they need to click "Visit Site"
4. **Session expires**: Free ngrok sessions expire after 2 hours
5. **Backend and Frontend URLs**: Make sure to update the URLs each time you restart

---

## 🔄 Quick Restart Script

If you need to restart everything, follow this order:
1. Stop all terminals (Ctrl+C)
2. Start backend (Terminal 1)
3. Start backend ngrok (Terminal 2) → **COPY THE URL**
4. Update frontend `.env` with new backend URL
5. Start frontend (Terminal 3)
6. Start frontend ngrok (Terminal 4) → **SHARE THIS URL**
7. Update backend `FRONTEND_ORIGIN` in `.env` with new frontend URL
8. Restart backend

---

## 🎨 Example Full Setup

```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
ngrok http 4000
# Copy: https://abc123.ngrok-free.app

# Terminal 3
cd frontend
echo "VITE_API_URL=https://abc123.ngrok-free.app/api" > .env
npm run dev

# Terminal 4
ngrok http 8080
# Copy: https://xyz789.ngrok-free.app

# Update backend/.env
echo "FRONTEND_ORIGIN=https://xyz789.ngrok-free.app,http://localhost:8080" >> backend/.env

# Restart backend (Ctrl+C in Terminal 1, then npm run dev again)
```

**Share with friends:** https://xyz789.ngrok-free.app

---

## 💡 Pro Tips

- **Use a note**: Keep a note of the ngrok URLs so you don't lose them
- **Screen sharing**: Keep the ngrok terminal windows visible to monitor traffic
- **Paid plan**: Get static URLs that don't change with ngrok paid plan ($10/month)
- **Alternative**: For longer-term sharing, consider deploying to a free host like Vercel/Render

---

## 🐛 Troubleshooting

### "API call failed" or CORS errors
- Check that frontend `.env` has the correct backend ngrok URL
- Check that backend `.env` has the correct frontend ngrok URL in `FRONTEND_ORIGIN`
- Restart both backend and frontend

### Ngrok page shows "ERR_NGROK_3200"
- Your ngrok session expired (2 hour limit on free plan)
- Restart ngrok (Terminal 2 or 4)

### "Cannot connect to backend"
- Make sure backend is running (Terminal 1)
- Make sure backend ngrok is running (Terminal 2)
- Check the frontend `.env` has the right URL

### Friends see "This site can't be reached"
- Make sure all 4 terminals are still running
- Check your computer didn't go to sleep
- Share the frontend URL, not the backend URL

---

**Enjoy sharing your awesome project! 🎉**

