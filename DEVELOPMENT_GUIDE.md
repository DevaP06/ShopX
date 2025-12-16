# 🛍️ shopX - Full Stack E-Commerce App

A production-ready Amazon-like e-commerce application built with **React + Vite + Node.js + MongoDB**.

---

## 📋 **Project Architecture**

```
ShoppingApp/
├── backend/
│   ├── config/
│   │   └── db.js (MongoDB connection)
│   ├── models/ (Mongoose Schemas)
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── controllers/ (Business Logic)
│   │   ├── authController.js
│   │   ├── productController.js (TO DO)
│   │   ├── cartController.js (TO DO)
│   │   └── orderController.js (TO DO)
│   ├── routes/ (API Endpoints)
│   │   ├── auth.js ✅
│   │   ├── products.js (TO DO)
│   │   ├── cart.js (TO DO)
│   │   └── orders.js (TO DO)
│   ├── middleware/
│   │   └── auth.js ✅ (JWT verification)
│   ├── uploads/ (Store images)
│   ├── .env (Configuration)
│   └── server.js ✅
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx ✅
    │   │   └── ProtectedRoute.jsx ✅
    │   ├── pages/
    │   │   ├── Login.jsx ✅
    │   │   ├── Register.jsx ✅
    │   │   ├── Home.jsx ✅
    │   │   ├── Cart.jsx ✅
    │   │   ├── ProductDetails.jsx (TO DO)
    │   │   ├── Orders.jsx (TO DO)
    │   │   ├── Wishlist.jsx (TO DO)
    │   │   ├── Profile.jsx (TO DO)
    │   │   ├── SellerDashboard.jsx (TO DO)
    │   │   ├── AddProduct.jsx (TO DO)
    │   │   ├── SellerProducts.jsx (TO DO)
    │   │   └── SellerOrders.jsx (TO DO)
    │   ├── context/
    │   │   ├── AuthContext.jsx ✅
    │   │   └── CartContext.jsx ✅
    │   ├── services/
    │   │   └── api.js ✅ (Axios setup)
    │   ├── App.jsx ✅
    │   ├── main.jsx
    │   ├── index.css
    │   └── App.css
    ├── tailwind.config.js ✅
    └── package.json
```

---

## ✅ **Week 1: Completed**

### Backend
- [x] MongoDB connection setup
- [x] User schema with password hashing
- [x] Product, Cart, Order schemas
- [x] Auth controller (register/login)
- [x] JWT middleware
- [x] Auth routes

### Frontend
- [x] Tailwind CSS setup
- [x] Auth context (login/register state)
- [x] Cart context (local storage)
- [x] Login & Register pages
- [x] Navbar with role-based menu
- [x] Home page with product display
- [x] Cart page with order summary
- [x] Protected routes

---

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js (v16+)
- MongoDB (local or Atlas)

### **Setup Backend**

```bash
cd backend
npm install
```

Create `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/shopping-app
PORT=5000
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRY=7d
NODE_ENV=development
```

**Start MongoDB** (if local):
```bash
mongod
```

**Run backend**:
```bash
npm run dev
```

Backend will be at `http://localhost:5000`

### **Setup Frontend**

```bash
cd frontend
npm install
npm run dev
```

Frontend will be at `http://localhost:5173`

---

## 📅 **Week 2: Core Features (TO DO)**

### Backend Tasks

**1. Create Product Controller** (`controllers/productController.js`)
```javascript
// Get all products (with filters)
exports.getAllProducts = async (req, res) => {
  const { category, minPrice, maxPrice, search } = req.query;
  // Apply filters
}

// Get single product
exports.getProductById = async (req, res) => {}

// Create product (sellers only)
exports.createProduct = async (req, res) => {}

// Update product (sellers only)
exports.updateProduct = async (req, res) => {}

// Delete product (sellers only)
exports.deleteProduct = async (req, res) => {}

// Get seller's products
exports.getSellerProducts = async (req, res) => {}
```

**2. Create Product Routes** (`routes/products.js`)
```javascript
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/seller/product", auth(["seller"]), upload.array("images", 5), createProduct);
router.put("/seller/product/:id", auth(["seller"]), updateProduct);
router.delete("/seller/product/:id", auth(["seller"]), deleteProduct);
router.get("/seller/products", auth(["seller"]), getSellerProducts);
```

**3. Setup Multer** (`middleware/upload.js`)
```javascript
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });
module.exports = upload;
```

**4. Create Cart Controller** (`controllers/cartController.js`)
```javascript
// Add to cart
exports.addToCart = async (req, res) => {}

// Remove from cart
exports.removeFromCart = async (req, res) => {}

// Get cart
exports.getCart = async (req, res) => {}

// Clear cart
exports.clearCart = async (req, res) => {}
```

**5. Create Cart Routes** (`routes/cart.js`)
```javascript
router.post("/add", auth(), addToCart);
router.delete("/remove/:productId", auth(), removeFromCart);
router.get("/", auth(), getCart);
```

### Frontend Tasks

**1. Product Details Page** (`pages/ProductDetails.jsx`)
- Show product images (carousel)
- Product info (price, rating, stock)
- Add to cart button
- Wishlist button
- Seller info

**2. Orders Page** (`pages/Orders.jsx`)
- List all buyer orders
- Order status (placed, shipped, delivered)
- Order details modal

**3. Wishlist Page** (`pages/Wishlist.jsx`)
- Display wishlist items
- Move to cart button
- Remove from wishlist

**4. Profile Page** (`pages/Profile.jsx`)
- Display user info
- Edit profile
- Saved addresses

---

## 📅 **Week 3: Seller Features (TO DO)**

### Backend

**1. Create Seller Dashboard** (Stats API)
```javascript
// Total products, total sales, pending orders
```

**2. Wishlist Toggle**
```javascript
router.post("/wishlist/toggle/:productId", auth(), toggleWishlist);
```

### Frontend

**1. Seller Dashboard** (`pages/SellerDashboard.jsx`)
- Total products
- Total revenue
- Pending orders
- Charts (optional)

**2. Add Product Page** (`pages/AddProduct.jsx`)
- Form with image upload
- Multer integration
- Form validation

**3. Seller Products List** (`pages/SellerProducts.jsx`)
- List seller's products
- Edit/Delete buttons

**4. Seller Orders** (`pages/SellerOrders.jsx`)
- List orders for their products
- Update order status

---

## 📅 **Week 4: Orders & Polish (TO DO)**

### Backend

**1. Order Controller**
```javascript
exports.placeOrder = async (req, res) => {}
exports.getMyOrders = async (req, res) => {}
exports.getSellerOrders = async (req, res) => {}
exports.updateOrderStatus = async (req, res) => {}
```

**2. Order Routes**
```javascript
router.post("/place", auth(), placeOrder);
router.get("/my-orders", auth(), getMyOrders);
router.get("/seller/orders", auth(["seller"]), getSellerOrders);
router.put("/:id/status", auth(["seller"]), updateOrderStatus);
```

### Frontend

- [x] Order placement
- [ ] Order tracking
- [ ] Order cancellation
- [ ] Seller order management

---

## 🔐 **Authentication Flow**

1. **Register** → Password hashed with bcrypt → JWT generated
2. **Login** → Credentials verified → JWT stored in localStorage
3. **Protected Routes** → JWT verified via middleware → Access granted

**JWT Token Structure:**
```javascript
{
  id: user._id,
  email: user.email,
  role: "buyer" | "seller",
  iat: timestamp,
  exp: timestamp
}
```

---

## 🖼️ **Image Upload Flow**

1. User selects images in **AddProduct.jsx**
2. FormData with files sent to backend
3. Multer stores images in `/uploads` folder
4. Return image paths in product object
5. Frontend displays images: `http://localhost:5000/uploads/filename`

---

## 📊 **Database Schema Examples**

### User Collection
```json
{
  "_id": ObjectId,
  "name": "John Doe",
  "email": "john@example.com",
  "password": "hashed_password",
  "role": "buyer",
  "wishlist": [ObjectId, ObjectId],
  "createdAt": Date
}
```

### Product Collection
```json
{
  "_id": ObjectId,
  "title": "iPhone 15",
  "description": "Latest Apple phone",
  "price": 999,
  "stock": 50,
  "images": ["uploads/img1.jpg", "uploads/img2.jpg"],
  "category": "Electronics",
  "sellerId": ObjectId,
  "likes": 150,
  "createdAt": Date
}
```

### Order Collection
```json
{
  "_id": ObjectId,
  "userId": ObjectId,
  "items": [
    {
      "productId": ObjectId,
      "sellerId": ObjectId,
      "title": "iPhone 15",
      "quantity": 1,
      "price": 999,
      "image": "uploads/img1.jpg"
    }
  ],
  "status": "placed",
  "totalAmount": 999,
  "shippingAddress": {...},
  "createdAt": Date
}
```

---

## 🧪 **Testing the App**

### Create Test Users

**Buyer Account:**
```
Email: buyer@test.com
Password: test123
Role: buyer
```

**Seller Account:**
```
Email: seller@test.com
Password: test123
Role: seller
```

### Test Flow

1. **Register** as seller → Create products
2. **Register** as buyer → Browse products → Add to cart → Place order
3. **Seller** → View orders for their products
4. **Buyer** → View order history

---

## 🛠️ **Tech Stack Summary**

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite + React Router + Axios |
| Styling | Tailwind CSS |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| File Upload | Multer |
| State | React Context API |

---

## 📝 **Next Steps**

1. **Start MongoDB** locally
2. **Test authentication** (register → login)
3. **Implement Week 2** features
4. Continue with seller features
5. Deploy to cloud (Vercel + Heroku/Railway)

---

## ⚠️ **Important Notes**

- Change `JWT_SECRET` in production
- Add rate limiting for auth routes
- Add input validation on all forms
- Implement email verification (future)
- Add payment gateway (future)
- Add reviews/ratings (future)

---

**Happy Building! 🚀**
