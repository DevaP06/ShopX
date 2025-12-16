# ✅ Google OAuth + Phone Implementation Checklist

## Backend Setup

- [x] Update User schema with phone + googleId
- [x] Create passport configuration
- [x] Update auth controller
- [x] Update auth routes
- [x] Update server.js with passport middleware
- [x] Update .env template with Google vars
- [x] Install packages: passport, passport-google-oauth20, express-session

## Frontend Setup

- [x] Install @react-oauth/google
- [x] Update Login page with Google button
- [x] Update Register page with phone field + Google button
- [x] Create AuthCallback page
- [x] Create CompleteProfile page
- [x] Update API service
- [x] Create .env.local for Google Client ID

## Configuration

- [ ] Get Google OAuth credentials from Google Cloud Console
- [ ] Update `backend/.env` with Google Client ID/Secret
- [ ] Update `frontend/.env.local` with Google Client ID
- [ ] Update authorized URLs in Google Cloud Console

## Testing

- [ ] Test traditional registration with phone
- [ ] Test traditional login
- [ ] Test Google sign-up flow
- [ ] Test Google login flow
- [ ] Test phone update for Google users
- [ ] Verify phone is saved correctly

## Deployment Notes

- [ ] Update Google Cloud Console URLs for production
- [ ] Use HTTPS in production
- [ ] Keep Google secrets secure (never commit to git)
- [ ] Update FRONTEND_URL for production

---

## Quick Start

1. **Backend Console:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Frontend Console (new terminal):**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Get Google Credentials:**
   - Visit [Google Cloud Console](https://console.cloud.google.com/)
   - Follow GOOGLE_OAUTH_SETUP.md

4. **Update Files:**
   - `backend/.env` - Add Google credentials
   - `frontend/.env.local` - Add Google Client ID

5. **Test at http://localhost:5173**

---

**All code is ready to use! Just get your Google OAuth credentials and you're done! 🚀**
