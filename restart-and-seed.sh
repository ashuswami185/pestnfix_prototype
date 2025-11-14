#!/bin/bash

echo "🛑 Stopping existing servers..."
pkill -f "tsx watch" 2>/dev/null
pkill -f "vite" 2>/dev/null
sleep 2

echo "🚀 Starting backend..."
cd /Users/aashishswami/Downloads/MVP-02/backend
npm run dev > /tmp/backend.log 2>&1 &
sleep 5

echo "📊 Checking backend connection..."
tail -10 /tmp/backend.log

echo ""
echo "🌱 Seeding services..."
npm run seed

echo ""
echo "🚀 Starting frontend..."
cd /Users/aashishswami/Downloads/MVP-02/frontend
npm run dev > /tmp/frontend.log 2>&1 &
sleep 3

echo ""
echo "✅ Servers started!"
echo "   Frontend: http://localhost:8080"
echo "   Backend:  http://localhost:4000"
echo ""
echo "📝 Logs:"
echo "   Backend:  tail -f /tmp/backend.log"
echo "   Frontend: tail -f /tmp/frontend.log"

