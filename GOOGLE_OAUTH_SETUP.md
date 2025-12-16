# Google OAuth Setup Guide

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a Project" → "New Project"
3. Name it "ShopHub"
4. Click Create

## Step 2: Enable Google+ API

1. Search for "Google+ API"
2. Click Enable
3. Go to "APIs & Services" → "OAuth consent screen"
4. Choose "External" and click Create
5. Fill in:
   - App name: "ShopHub"
   - User support email: Your email
   - Developer contact: Your email
6. Click Save and Continue through scopes

## Step 3: Create OAuth Credentials

1. Go to "Credentials"
2. Click "Create Credentials" → "OAuth client ID"
3. Choose "Web application"
4. Add Authorized JavaScript origins:
   ```
   http://localhost:5173
   http://localhost:3000
   ```
5. Add Authorized redirect URIs:
   ```
   http://localhost:5000/api/auth/google/callback
   ```
6. Copy your **Client ID** and **Client Secret**

## Step 4: Update Environment Files

**Backend (.env):**
```
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
FRONTEND_URL=http://localhost:5173
```

**Frontend (.env.local):**
```
VITE_GOOGLE_CLIENT_ID=your-client-id
```

## Step 5: Test

1. Start backend: `npm run dev`
2. Start frontend: `npm run dev`
3. Click "Sign in with Google" on login page
4. Complete profile with phone number

## Production Setup

When deploying:

1. Update authorized origins:
   ```
   https://your-frontend.com
   ```

2. Update redirect URIs:
   ```
   https://your-backend.com/api/auth/google/callback
   ```

3. Update `.env` with production URLs

## Troubleshooting

**"Invalid client" error?**
- Double-check Client ID matches
- Check authorized redirect URIs

**Login button not showing?**
- Verify `VITE_GOOGLE_CLIENT_ID` is set
- Check browser console for errors

**Phone not saving?**
- Make sure AuthContext is updated
- Check backend `/update-phone` endpoint
