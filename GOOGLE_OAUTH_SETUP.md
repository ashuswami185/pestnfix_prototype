# Google OAuth Setup Guide

This guide will help you set up Google OAuth authentication for the PestnFix application.

## Prerequisites

- A Google account
- Access to Google Cloud Console

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on the project dropdown at the top
3. Click "New Project"
4. Enter project name: `PestnFix` (or your preferred name)
5. Click "Create"

## Step 2: Enable Google+ API

1. In the Google Cloud Console, go to "APIs & Services" > "Library"
2. Search for "Google+ API"
3. Click on it and press "Enable"

## Step 3: Configure OAuth Consent Screen

1. Go to "APIs & Services" > "OAuth consent screen"
2. Select "External" user type
3. Click "Create"
4. Fill in the required fields:
   - **App name**: PestnFix
   - **User support email**: Your email
   - **Developer contact information**: Your email
5. Click "Save and Continue"
6. Skip "Scopes" (click "Save and Continue")
7. Add test users if needed (for development)
8. Click "Save and Continue"

## Step 4: Create OAuth Client ID

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth client ID"
3. Select "Web application" as Application type
4. Enter name: `PestnFix Web Client`
5. Add Authorized JavaScript origins:
   - `http://localhost:8080` (for development)
   - Add your production URL later
6. Add Authorized redirect URIs:
   - `http://localhost:8080` (for development)
   - Add your production URL later
7. Click "Create"
8. **IMPORTANT**: Copy the Client ID shown in the popup

## Step 5: Configure Backend Environment

Create or update `/backend/.env` with:

```bash
PORT=4000
JWT_SECRET=your-super-secret-jwt-key-change-this
FRONTEND_ORIGIN=http://localhost:8080
MONGODB_URI=mongodb://localhost:27017/pestnfix
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
MAIL_FROM=no-reply@pestnfix.com
BOOKINGS_TO_EMAIL=info@pestnfix.com
GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com
```

**Replace** `YOUR_GOOGLE_CLIENT_ID_HERE` with the Client ID you copied in Step 4.

## Step 6: Configure Frontend Environment

Create or update `/frontend/.env` with:

```bash
VITE_API_URL=http://localhost:4000/api
VITE_GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com
```

**Use the same Client ID** as in the backend.

## Step 7: Test the Setup

1. Start the backend:
```bash
cd backend
npm run dev
```

2. Start the frontend:
```bash
cd frontend
npm run dev
```

3. Open `http://localhost:8080` in your browser
4. Go to the Signup or Login page
5. You should see a "Sign in with Google" button
6. Click it and test the authentication flow

## Common Issues

### "Access blocked: This app's request is invalid"
- Make sure you've added `http://localhost:8080` to Authorized JavaScript origins
- Clear browser cache and cookies

### Google button not showing
- Check browser console for errors
- Verify the Client ID is correct in both `.env` files
- Make sure the Client ID doesn't have any extra spaces or quotes

### "redirect_uri_mismatch" error
- Add the correct redirect URI in Google Cloud Console
- Make sure the origin matches exactly (including http vs https)

## Security Notes

1. **Never commit `.env` files** to version control
2. Use different Client IDs for development and production
3. Restrict your production Client ID to your actual domain
4. Rotate your JWT_SECRET regularly in production
5. Consider adding environment-specific restrictions in Google Cloud Console

## Production Deployment

When deploying to production:

1. Create a new OAuth Client ID for production
2. Add your production domain to:
   - Authorized JavaScript origins
   - Authorized redirect URIs
3. Update your production `.env` files with the new Client ID
4. Consider publishing your OAuth consent screen (if needed for public access)

## Additional Resources

- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)
- [React OAuth Google Library](https://www.npmjs.com/package/@react-oauth/google)
- [Google Auth Library Node.js](https://www.npmjs.com/package/google-auth-library)

