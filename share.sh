#!/bin/bash

# Color codes for pretty output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   🚀 Ngrok Website Sharing Setup 🚀   ║${NC}"
echo -e "${BLUE}╔════════════════════════════════════════╗${NC}"
echo ""

# Check if ngrok is installed
if ! command -v ngrok &> /dev/null; then
    echo -e "${RED}❌ Ngrok is not installed!${NC}"
    echo -e "${YELLOW}Install it with: brew install ngrok${NC}"
    echo -e "${YELLOW}Or download from: https://ngrok.com/download${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Ngrok is installed${NC}"
echo ""

# Instructions
echo -e "${YELLOW}📋 SETUP INSTRUCTIONS:${NC}"
echo -e "   You'll need to open 4 terminal windows/tabs"
echo ""

echo -e "${BLUE}┌─────────────────────────────────────────┐${NC}"
echo -e "${BLUE}│  TERMINAL 1: Start Backend             │${NC}"
echo -e "${BLUE}└─────────────────────────────────────────┘${NC}"
echo -e "   ${GREEN}cd backend && npm run dev${NC}"
echo ""

echo -e "${BLUE}┌─────────────────────────────────────────┐${NC}"
echo -e "${BLUE}│  TERMINAL 2: Expose Backend            │${NC}"
echo -e "${BLUE}└─────────────────────────────────────────┘${NC}"
echo -e "   ${GREEN}ngrok http 4000${NC}"
echo -e "   📋 Copy the HTTPS URL (e.g., https://abc-123.ngrok-free.app)"
echo ""

echo -e "${BLUE}┌─────────────────────────────────────────┐${NC}"
echo -e "${BLUE}│  TERMINAL 3: Start Frontend            │${NC}"
echo -e "${BLUE}└─────────────────────────────────────────┘${NC}"
echo -e "   First, create frontend/.env:"
echo -e "   ${GREEN}cd frontend${NC}"
echo -e "   ${GREEN}echo \"VITE_API_URL=https://YOUR-BACKEND-URL.ngrok-free.app/api\" > .env${NC}"
echo -e "   Then start frontend:"
echo -e "   ${GREEN}npm run dev${NC}"
echo ""

echo -e "${BLUE}┌─────────────────────────────────────────┐${NC}"
echo -e "${BLUE}│  TERMINAL 4: Expose Frontend           │${NC}"
echo -e "${BLUE}└─────────────────────────────────────────┘${NC}"
echo -e "   ${GREEN}ngrok http 8080${NC}"
echo -e "   🎉 Share this URL with your friends!"
echo ""

echo -e "${YELLOW}⚡ FINAL STEP:${NC}"
echo -e "   Update backend/.env with:"
echo -e "   ${GREEN}FRONTEND_ORIGIN=https://YOUR-FRONTEND-URL.ngrok-free.app${NC}"
echo -e "   Then restart the backend (Terminal 1)"
echo ""

echo -e "${GREEN}════════════════════════════════════════${NC}"
echo -e "${GREEN}   Ready to share! Keep all terminals   ${NC}"
echo -e "${GREEN}   running while friends use your site  ${NC}"
echo -e "${GREEN}════════════════════════════════════════${NC}"
echo ""

# Ask if they want to start ngrok sessions
read -p "$(echo -e ${YELLOW}Do you want me to open ngrok sessions now? [y/N]: ${NC})" -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${GREEN}Opening ngrok for backend (port 4000)...${NC}"
    echo -e "${YELLOW}Make sure your backend is running first!${NC}"
    echo ""
    
    # Open ngrok in a new terminal tab for backend
    osascript -e 'tell application "Terminal" to do script "cd \"'$(pwd)'\" && echo \"Backend Ngrok (Port 4000)\" && echo \"\" && ngrok http 4000"'
    
    sleep 2
    
    echo -e "${GREEN}Opening ngrok for frontend (port 8080)...${NC}"
    echo -e "${YELLOW}Make sure your frontend is running first!${NC}"
    
    # Open ngrok in a new terminal tab for frontend
    osascript -e 'tell application "Terminal" to do script "cd \"'$(pwd)'\" && echo \"Frontend Ngrok (Port 8080)\" && echo \"\" && ngrok http 8080"'
    
    echo ""
    echo -e "${GREEN}✓ Ngrok sessions started in new terminal tabs!${NC}"
    echo -e "${YELLOW}Copy the URLs and update your .env files${NC}"
else
    echo -e "${BLUE}No problem! Follow the manual steps above.${NC}"
fi

echo ""
echo -e "${YELLOW}📖 For detailed instructions, see: SHARE_WITH_NGROK.md${NC}"

