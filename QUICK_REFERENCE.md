# 🎯 ShopHub Quick Reference Card

## 🚀 Start Commands

```bash
# Terminal 1: Backend
cd backend && npm run dev
# → http://localhost:5000

# Terminal 2: Frontend
cd frontend && npm run dev
# → http://localhost:5173

# Terminal 3: MongoDB
mongod
# → localhost:27017
```

---

## 📁 Important Folders

```
backend/
├── models/          ← Database schemas
├── controllers/     ← Business logic
├── routes/          ← API endpoints
└── uploads/         ← User images

frontend/
├── src/components/  ← Reusable UI components
├── src/pages/       ← Full page components
├── src/context/     ← Global state (Auth, Cart)
└── src/services/    ← API calls (axios)
```

---

## 🔑 Key Files

### Backend
| File | Purpose |
|------|---------|
| `server.js` | Main app entry |
| `.env` | Configuration |
| `config/db.js` | MongoDB setup |
| `middleware/auth.js` | JWT verification |

### Frontend
| File | Purpose |
|------|---------|
| `App.jsx` | Routes setup |
| `main.jsx` | React entry |
| `context/AuthContext.jsx` | Auth state |
| `context/CartContext.jsx` | Cart state |
| `services/api.js` | API calls |

---

## 🔗 API Endpoints (Auth Done ✅)

### Implemented
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
```

### To Build
```
GET    /api/products
POST   /api/seller/product
POST   /api/cart/add
POST   /api/order/place
```

---

## 💾 Environment Variables

```bash
# backend/.env
MONGODB_URI=mongodb://localhost:27017/shopping-app
PORT=5000
JWT_SECRET=your-secret-key
JWT_EXPIRY=7d
NODE_ENV=development
```

---

## 🧪 Test Accounts

After running, register these test users:

```
Buyer:
  Email: buyer@test.com
  Password: test123
  Role: buyer

Seller:
  Email: seller@test.com
  Password: test123
  Role: seller
```

---

## 📊 Database Collections

```javascript
// Users
{
  name, email, password (hashed), role, wishlist, createdAt
}

// Products
{
  title, description, price, stock, images, category, 
  sellerId, likes, createdAt
}

// Carts
{
  userId, items: [{productId, quantity, price}], updatedAt
}

// Orders
{
  userId, items, status, totalAmount, shippingAddress, createdAt
}
```

---

## 🎨 Frontend Pages Status

| Page | Route | Status |
|------|-------|--------|
| Login | `/login` | ✅ Done |
| Register | `/register` | ✅ Done |
| Home | `/` | ✅ Done |
| Cart | `/cart` | ✅ Done |
| Product Detail | `/product/:id` | 📝 Template ready |
| Wishlist | `/wishlist` | 📝 To build |
| Orders | `/orders` | 📝 To build |
| Profile | `/profile` | 📝 To build |
| Seller Dashboard | `/seller/dashboard` | 📝 To build |
| Add Product | `/seller/add-product` | 📝 To build |
| Seller Products | `/seller/products` | 📝 To build |
| Seller Orders | `/seller/orders` | 📝 To build |

---

## 🧬 Component Structure

```
App.jsx (Router setup)
├── AuthProvider (Global auth state)
│   └── CartProvider (Cart state)
│       ├── Navbar
│       └── Routes
│           ├── Login
│           ├── Register
│           ├── Home
│           ├── ProductDetails
│           ├── Cart
│           ├── Orders
│           ├── Wishlist
│           ├── SellerDashboard
│           └── ...
```

---

## 🔐 Authentication Flow

```
1. User registers → Password hashed → User saved
2. User logins → Credentials checked → JWT issued
3. JWT stored in localStorage
4. Every API call → Token in Authorization header
5. Backend verifies JWT → Allows/Denies access
```

---

## 📦 Shopping Cart Flow

```
1. Product added to cart
2. Cart updated in Context (React state)
3. Cart synced to localStorage
4. User can modify quantities
5. On checkout → Cart saved to database as Order
6. Cart cleared
```

---

## 🛒 Product Upload Flow (Week 2)

```
1. Seller creates product
2. Uploads images (max 5, Multer validates)
3. Files saved to /uploads folder
4. File paths stored in database
5. Frontend displays images: /uploads/filename
```

---

## 🛡️ Security Checklist

- ✅ Passwords hashed (bcryptjs)
- ✅ JWT tokens for auth
- ✅ Protected routes (middleware)
- ✅ Role-based access control
- ⏳ Input validation (in Week 2)
- ⏳ Rate limiting (optional)
- ⏳ HTTPS (production)

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| MongoDB won't connect | Start `mongod`, check URI |
| Port already in use | Kill process or change port |
| Images not uploading | Check `/uploads` exists, check Multer |
| API returns 401 | Token missing or expired |
| CORS errors | Check `cors()` in server.js |

---

## 📚 Read These Docs

1. **README.md** ← Start here
2. **SETUP.md** ← Quick setup
3. **DEVELOPMENT_GUIDE.md** ← Architecture
4. **API_DOCUMENTATION.md** ← All endpoints
5. **WEEK2_IMPLEMENTATION.md** ← Next week's code

---

## ⚡ Quick Tips

### Frontend Debug
```javascript
// Check auth state
const { user, token } = useAuth();
console.log(user, token);

// Check cart
const { cart } = useCart();
console.log(cart);
```

### Backend Test
```bash
# Test auth endpoint
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

### MongoDB Query
```bash
# Connect to MongoDB
mongosh

# Show databases
show dbs

# Use shopping-app
use shopping-app

# Show collections
show collections

# Find users
db.users.find()
```

---

## 🎯 Week 1 Checklist

- ✅ Backend setup complete
- ✅ Frontend setup complete
- ✅ Auth system working
- ✅ Cart functionality ready
- ✅ Database schemas ready
- ✅ Documentation complete

## 📋 Week 2 Checklist

- [ ] Product CRUD APIs
- [ ] Image upload (Multer)
- [ ] Product details page
- [ ] Search & filters
- [ ] Wishlist feature
- [ ] Seller dashboard

---

## 🚀 Next Command

Open `WEEK2_IMPLEMENTATION.md` and implement:

1. **productController.js** (backend)
2. **cartController.js** (backend)
3. **ProductDetails.jsx** (frontend)
4. Test everything

---

## 📞 Need Help?

All code files have:
- ✅ Clear comments
- ✅ Standard patterns
- ✅ Error handling
- ✅ Input validation setup

Just follow the templates in `WEEK2_IMPLEMENTATION.md`

---

**You're Ready! Let's Build! 🚀**
