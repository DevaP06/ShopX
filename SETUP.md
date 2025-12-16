# shopX Setup Guide

## Quick Start

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### 3. Start MongoDB
**Windows - PowerShell (Admin):**
```powershell
# If MongoDB is installed
mongod

# Or if using MongoDB Atlas, update .env with connection string
```

### 4. Run Backend
```bash
cd backend
npm run dev
```
> Backend runs on http://localhost:5000

### 5. Run Frontend (New Terminal)
```bash
cd frontend
npm run dev
```
> Frontend runs on http://localhost:5173

---

## Testing

### Test Register
```bash
POST http://localhost:5000/api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "test123",
  "role": "buyer"
}
```

### Test Login
```bash
POST http://localhost:5000/api/auth/login
{
  "email": "john@example.com",
  "password": "test123"
}
```

### Access Frontend
Open browser: http://localhost:5173

---

## Project Status

✅ **Completed (Week 1):**
- Backend setup with MongoDB connection
- User authentication (Register/Login)
- Product, Cart, Order schemas
- JWT middleware
- Frontend with Tailwind CSS
- Auth context & Cart context
- Login/Register pages
- Home page with products
- Cart page

📅 **Next (Week 2):**
- Product CRUD APIs
- Product details page
- Order placement
- Wishlist feature
- Search & filters

---

## Environment Variables

**Backend (.env)**
```
MONGODB_URI=mongodb://localhost:27017/shopping-app
PORT=5000
JWT_SECRET=your-secret-key-change-this
JWT_EXPIRY=7d
NODE_ENV=development
```

---

## Directory Structure

```
backend/
├── config/          (MongoDB connection)
├── models/          (Mongoose schemas)
├── controllers/     (Business logic)
├── routes/          (API endpoints)
├── middleware/      (Auth, validation)
├── uploads/         (User uploaded images)
├── server.js        (Main server file)
└── package.json

frontend/
├── src/
│   ├── components/  (Reusable components)
│   ├── pages/       (Full pages)
│   ├── context/     (State management)
│   ├── services/    (API calls)
│   ├── App.jsx      (Main routing)
│   └── index.css    (Tailwind styles)
├── tailwind.config.js
└── package.json
```

---

**See DEVELOPMENT_GUIDE.md for detailed architecture and roadmap.**
