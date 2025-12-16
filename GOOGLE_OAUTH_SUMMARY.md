# Google Login + Phone Number Integration - Summary

## What Was Added

### ✅ Backend Changes

**1. User Schema Updated** (`models/User.js`)
- Added `phone` field (required)
- Added `googleId` field (for Google OAuth)
- Made `password` optional (for Google users)

**2. Google OAuth Configuration** (`config/passport.js`)
- Passport.js setup with Google Strategy
- Auto-create users from Google profile
- User serialization

**3. Auth Controller** (`controllers/authController.js`)
- Updated `register()` - now requires phone
- Updated `login()` - returns phone in response
- New `googleCallback()` - handles OAuth redirect
- New `updatePhone()` - update phone for Google users

**4. Auth Routes** (`routes/auth.js`)
- `GET /api/auth/google` - Initiate Google login
- `GET /api/auth/google/callback` - OAuth callback
- `POST /api/auth/update-phone` - Update phone number
- Plus existing register/login routes

**5. Server Configuration** (`server.js`)
- Passport middleware integrated
- Session support added
- CORS credentials enabled
- Passport initialization

**6. Environment Variables** (`.env`)
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `FRONTEND_URL`

### ✅ Frontend Changes

**1. Google OAuth Setup** (`frontend/.env.local`)
- `VITE_GOOGLE_CLIENT_ID`

**2. Login Page** (`pages/Login.jsx`)
- Google Login button
- Email/password still works
- Divider: "Or continue with email"

**3. Register Page** (`pages/Register.jsx`)
- Added **Phone Number field**
- Google Sign-up button
- Phone validation

**4. Auth Callback Page** (`pages/AuthCallback.jsx`)
- Handles Google OAuth token
- Redirects to complete profile if no phone
- Shows loading spinner

**5. Complete Profile Page** (`pages/CompleteProfile.jsx`)
- Phone number form
- For users who signed up with Google
- Calls `updatePhone()` API

**6. API Service** (`services/api.js`)
- New `updatePhone()` endpoint

---

## How It Works

### Traditional Login/Registration
```
User fills form (name, email, phone, password)
↓
POST /api/auth/register
↓
User logged in with JWT token
```

### Google Login
```
User clicks "Sign in with Google"
↓
Redirected to Google OAuth consent
↓
Google returns profile data
↓
Backend checks if user exists
↓
If not, creates user with Google data
↓
Returns JWT token + redirects to frontend
↓
Frontend checks if phone exists
↓
If no phone, go to /complete-profile
↓
Otherwise, go to home
```

---

## Database Changes

### Before
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  password: String,
  role: "buyer" | "seller",
  wishlist: [ObjectId],
  createdAt: Date
}
```

### After
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,           // NEW
  password: String,        // Now optional
  googleId: String,        // NEW for Google users
  role: "buyer" | "seller",
  wishlist: [ObjectId],
  createdAt: Date
}
```

---

## Installation Steps

### 1. Get Google OAuth Credentials

Go to [Google Cloud Console](https://console.cloud.google.com/) and get:
- Client ID
- Client Secret

See `GOOGLE_OAUTH_SETUP.md` for detailed steps.

### 2. Update Backend `.env`

```
GOOGLE_CLIENT_ID=your-id-here
GOOGLE_CLIENT_SECRET=your-secret-here
FRONTEND_URL=http://localhost:5173
```

### 3. Update Frontend `.env.local`

```
VITE_GOOGLE_CLIENT_ID=your-id-here
```

### 4. Restart Servers

```bash
# Backend
npm run dev

# Frontend (new terminal)
npm run dev
```

---

## Testing Flow

### Test Traditional Registration
1. Go to `/register`
2. Fill all fields including phone
3. Submit
4. Should be logged in

### Test Traditional Login
1. Go to `/login`
2. Enter email and password
3. Submit
4. Should be logged in

### Test Google Sign-up
1. Go to `/register`
2. Click "Google Sign-up button"
3. Complete Google consent
4. Should redirect to `/complete-profile`
5. Enter phone number
6. Should go to home

### Test Google Login
1. Go to `/login`
2. Click "Sign in with Google"
3. Complete Google consent
4. Should be logged in (if phone already set)

---

## New API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/auth/google` | Start Google OAuth flow |
| GET | `/api/auth/google/callback` | Handle Google OAuth redirect |
| POST | `/api/auth/update-phone` | Update user phone number |

---

## Modified Endpoints

| Method | Endpoint | Changes |
|--------|----------|---------|
| POST | `/api/auth/register` | Now requires `phone` field |
| POST | `/api/auth/login` | Returns `phone` in response |

---

## Package Dependencies Added

**Backend:**
- `passport` - Authentication middleware
- `passport-google-oauth20` - Google strategy
- `express-session` - Session management

**Frontend:**
- `@react-oauth/google` - React Google login component

---

## Key Files Modified

```
✅ backend/models/User.js
✅ backend/config/passport.js (NEW)
✅ backend/controllers/authController.js
✅ backend/routes/auth.js
✅ backend/server.js
✅ backend/.env

✅ frontend/src/pages/Login.jsx
✅ frontend/src/pages/Register.jsx
✅ frontend/src/pages/AuthCallback.jsx (NEW)
✅ frontend/src/pages/CompleteProfile.jsx (NEW)
✅ frontend/src/services/api.js
✅ frontend/.env.local (NEW)
```

---

## Security Notes

- Phone field is stored in plain text (you may want to encrypt in production)
- Google users don't have passwords (use `googleId` to verify)
- Session cookies used for OAuth flow
- JWT tokens still used for API auth

---

## Next Steps

1. Get Google OAuth credentials
2. Update `.env` files
3. Test the flows
4. Deploy with production URLs

---

**You now have professional authentication with Google OAuth! 🎉**
