# 🏗️ ShopHub Architecture Diagram

## Complete System Design

```
╔════════════════════════════════════════════════════════════════╗
║                      SHOPHUB ARCHITECTURE                      ║
╚════════════════════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────────────────────┐
│                      FRONTEND (React + Vite)                    │
│                      Port: 3000 / 5173                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    App.jsx (Router)                      │  │
│  └──────────────────────────────────────────────────────────┘  │
│           ↓           ↓           ↓           ↓                │
│  ┌─────────────────────────────────────────────────────┐      │
│  │     AuthProvider ← → CartProvider (Context)         │      │
│  └─────────────────────────────────────────────────────┘      │
│      ↓        ↓        ↓        ↓        ↓        ↓            │
│  ┌─────────────────────────────────────────────────────┐      │
│  │ Login  Register  Home  ProductDetail  Cart  Orders  │      │
│  │ Wishlist  Profile  SellerDashboard  AddProduct  ... │      │
│  └─────────────────────────────────────────────────────┘      │
│                         ↓                                       │
│                  axios/services/api.js                          │
│                    (HTTP Requests)                              │
│                         ↓                                       │
│                    Authorization Header                         │
│                  (JWT Token Injection)                          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
                           ↓ HTTPS ↓
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (Express.js)                          │
│                      Port: 5000                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│           ┌─────────────────────────────────────┐              │
│           │        Request Received              │              │
│           └─────────────────────────────────────┘              │
│                        ↓                                        │
│           ┌─────────────────────────────────────┐              │
│           │   Middleware (CORS, JSON Parser)    │              │
│           └─────────────────────────────────────┘              │
│                        ↓                                        │
│           ┌─────────────────────────────────────┐              │
│           │   Auth Middleware (JWT Check)       │              │
│           │   Multer (File Upload)              │              │
│           └─────────────────────────────────────┘              │
│                        ↓                                        │
│     ┌──────────────────┬──────────────────┐                    │
│     ↓                  ↓                  ↓                    │
│  ┌─────────┐       ┌─────────┐       ┌─────────┐             │
│  │  Auth   │       │ Product │       │  Cart   │             │
│  │ Routes  │       │ Routes  │       │ Routes  │             │
│  └────┬────┘       └────┬────┘       └────┬────┘             │
│       ↓                 ↓                 ↓                   │
│  ┌─────────┐       ┌─────────┐       ┌─────────┐             │
│  │ Auth    │       │ Product │       │ Cart    │             │
│  │Ctrl     │       │ Ctrl    │       │ Ctrl    │             │
│  └────┬────┘       └────┬────┘       └────┬────┘             │
│       ↓                 ↓                 ↓                   │
│  ┌──────────────────────────────────────────────────┐        │
│  │        Mongoose Models (ORM)                     │        │
│  │  User  │  Product  │  Cart  │  Order  │ etc.     │        │
│  └──────────────────────────────────────────────────┘        │
│                        ↓                                       │
│           ┌─────────────────────────────────────┐             │
│           │    File Storage (/uploads)          │             │
│           │  (Images, Files)                    │             │
│           └─────────────────────────────────────┘             │
│                                                                │
└─────────────────────────────────────────────────────────────────┘
                           ↓ Query ↓
┌─────────────────────────────────────────────────────────────────┐
│                   DATABASE (MongoDB)                            │
│                   Local or Atlas Cloud                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│   │  Users       │  │  Products    │  │  Carts       │        │
│   │  Collection  │  │  Collection  │  │  Collection  │        │
│   └──────────────┘  └──────────────┘  └──────────────┘        │
│                                                                  │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│   │  Orders      │  │  Wishlist    │  │  Reviews     │        │
│   │  Collection  │  │  (in User)   │  │  (Future)    │        │
│   └──────────────┘  └──────────────┘  └──────────────┘        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication Flow

```
┌──────────────────────────────────────────────────────────────┐
│                   AUTHENTICATION FLOW                        │
└──────────────────────────────────────────────────────────────┘

USER REGISTRATION:
  User Input (name, email, password)
           ↓
  POST /api/auth/register
           ↓
  authController.register()
           ↓
  Validate Input
           ↓
  Check if User Exists
           ↓
  Hash Password (bcryptjs)
           ↓
  Save User to MongoDB
           ↓
  Generate JWT Token
           ↓
  Return Token + User Data
           ↓
  Frontend: Store Token in localStorage
           ↓
  Auto-login & Redirect to Home


USER LOGIN:
  User Input (email, password)
           ↓
  POST /api/auth/login
           ↓
  authController.login()
           ↓
  Find User by Email
           ↓
  Compare Password (bcryptjs)
           ↓
  Generate JWT Token
           ↓
  Return Token + User Data
           ↓
  Frontend: Store Token + Redirect


API REQUESTS (Protected):
  Frontend → Add Authorization Header
           ↓
  axios intercepts request
           ↓
  Adds: Authorization: Bearer <TOKEN>
           ↓
  Backend receives request
           ↓
  auth middleware extracts token
           ↓
  jwt.verify(token)
           ↓
  Valid? → Attach req.user → Next()
  Invalid? → Return 401 Unauthorized
           ↓
  Controller receives request with user info
           ↓
  Process request
           ↓
  Return response


TOKEN EXPIRY:
  Token created with exp: 7 days
           ↓
  After 7 days, token invalid
           ↓
  Middleware returns 401
           ↓
  Frontend catches 401 → Logout user
           ↓
  Redirect to Login
           ↓
  User logs in again
```

---

## 🛒 Shopping Cart Flow

```
┌──────────────────────────────────────────────────────────────┐
│                   SHOPPING CART FLOW                         │
└──────────────────────────────────────────────────────────────┘

ADDING PRODUCT:
  User clicks "Add to Cart"
           ↓
  Frontend: addToCart(product)
           ↓
  CartContext updates cart state
           ↓
  Save to localStorage
           ↓
  Update navbar count
           ↓
  Show success toast


VIEWING CART:
  User goes to /cart
           ↓
  CartContext provides cart items
           ↓
  Display all items with images
           ↓
  Show total price calculation
           ↓
  Allow quantity updates


UPDATING QUANTITY:
  User changes quantity
           ↓
  Frontend: updateQuantity(productId, qty)
           ↓
  CartContext updates state
           ↓
  localStorage auto-updates
           ↓
  Total recalculates
           ↓
  UI updates instantly


PLACING ORDER:
  User clicks "Place Order"
           ↓
  POST /api/order/place
           ↓
  Backend creates Order document
           ↓
  Saves all cart items
           ↓
  Sets order status: "placed"
           ↓
  Frontend clears cart
           ↓
  Redirect to Orders page


CART PERSISTENCE:
  When user leaves site
           ↓
  Cart data in localStorage
           ↓
  User returns
           ↓
  Cart restores from localStorage
           ↓
  User can continue shopping
```

---

## 📦 Product Upload Flow (Week 2)

```
┌──────────────────────────────────────────────────────────────┐
│              PRODUCT UPLOAD FLOW (SELLER)                    │
└──────────────────────────────────────────────────────────────┘

SELLER CREATES PRODUCT:
  Go to /seller/add-product
           ↓
  Fill form (title, price, description, category)
           ↓
  Select images (max 5)
           ↓
  Submit form
           ↓
  Frontend: Create FormData object
           ↓
  Append title, price, description, category
           ↓
  Append image files
           ↓
  POST /api/seller/product
           ↓
  Auth middleware: Verify seller role
           ↓
  Multer middleware: Process files
           ↓
  Save images to /uploads folder
           ↓
  productController.createProduct()
           ↓
  Validate all inputs
           ↓
  Create Product document
           ↓
  Store image paths: ["/uploads/123.jpg", "/uploads/456.jpg"]
           ↓
  Save to MongoDB
           ↓
  Return product with image paths


BUYER VIEWS PRODUCTS:
  GET /api/products
           ↓
  Backend returns products with image paths
           ↓
  Frontend receives:
    {
      _id: "123",
      title: "iPhone",
      images: ["/uploads/123.jpg"],
      ...
    }
           ↓
  Frontend builds image URLs:
    http://localhost:5000/uploads/123.jpg
           ↓
  Display images in product grid
           ↓
  Images served by express.static("/uploads")


UPDATING PRODUCT:
  Seller goes to /seller/products
           ↓
  Clicks Edit on product
           ↓
  Can update all fields
           ↓
  Can upload new images (replaces old)
           ↓
  PUT /api/seller/product/:id
           ↓
  Multer processes new files
           ↓
  Save new image paths
           ↓
  Update MongoDB
           ↓
  Frontend updates product display
```

---

## 🔄 Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────┐
│              COMPLETE DATA FLOW CYCLE                        │
└──────────────────────────────────────────────────────────────┘

FRONTEND INITIATES:
  Component State Change
           ↓
  User Action (click, submit, etc.)
           ↓
  Call API Function from services/api.js
           ↓
  axios.get/post/put/delete()
           ↓
  axios interceptor adds auth header
           ↓
  HTTP Request sent to backend
           ↓

BACKEND PROCESSES:
  Express receives request
           ↓
  Middleware (CORS, JSON, auth, upload)
           ↓
  Route matches request
           ↓
  Controller processes business logic
           ↓
  Interacts with Model (Mongoose)
           ↓
  Query/Write to MongoDB
           ↓
  Format response
           ↓
  Send response back
           ↓

FRONTEND RECEIVES:
  Response comes back
           ↓
  Update component state/context
           ↓
  localStorage if needed
           ↓
  Re-render UI
           ↓
  Show success/error message
           ↓
  User sees changes immediately


REAL-TIME UPDATES:
  Cart changes → localStorage updated
           ↓
  Navbar re-renders → Shows new count
           ↓
  Product images → Displayed from /uploads
           ↓
  User profile → Fetched with JWT
           ↓
  Order status → Backend updates
           ↓
  Seller dashboard → Stats calculated
```

---

## 📊 Database Relationships

```
USERS
├── _id: ObjectId
├── email: unique
├── password: hashed
├── role: "buyer" or "seller"
├── wishlist: [Product._id]
└── createdAt: Date

    ↓ (1 to Many)
    
PRODUCTS
├── _id: ObjectId
├── title: String
├── description: String
├── price: Number
├── stock: Number
├── images: [String] (/uploads/path)
├── category: String
├── sellerId: User._id (reference)
├── likes: Number
└── createdAt: Date

    ↓ (1 to Many)
    
CARTS
├── _id: ObjectId
├── userId: User._id (unique)
├── items: [
│   ├── productId: Product._id
│   ├── quantity: Number
│   └── price: Number
│ ]
└── updatedAt: Date

    ↓ (1 to Many)
    
ORDERS
├── _id: ObjectId
├── userId: User._id
├── items: [
│   ├── productId: Product._id
│   ├── sellerId: User._id
│   ├── quantity: Number
│   ├── price: Number
│   └── title: String
│ ]
├── status: "placed" | "shipped" | "delivered"
├── totalAmount: Number
├── shippingAddress: Object
└── createdAt: Date
```

---

## ⚙️ Technology Stack Summary

```
┌─────────────────────────┬──────────────────────────┐
│   LAYER                 │   TECHNOLOGY             │
├─────────────────────────┼──────────────────────────┤
│ UI Framework            │ React 19 + Vite          │
│ Routing                 │ React Router v7          │
│ HTTP Client             │ Axios                    │
│ State Management        │ Context API              │
│ Styling                 │ Tailwind CSS             │
│─────────────────────────┼──────────────────────────┤
│ Runtime                 │ Node.js                  │
│ Framework               │ Express.js               │
│ Authentication          │ JWT + bcryptjs           │
│ File Upload             │ Multer                   │
│ Environment             │ dotenv                   │
│─────────────────────────┼──────────────────────────┤
│ Database                │ MongoDB                  │
│ ODM                     │ Mongoose                 │
│ Deployment              │ MongoDB Atlas (Cloud)    │
│─────────────────────────┼──────────────────────────┤
│ Development             │ Vite (frontend)          │
│                         │ Nodemon (backend)        │
│ Cross-origin            │ CORS                     │
└─────────────────────────┴──────────────────────────┘
```

---

## 🎯 Current Implementation Status

```
WEEK 1 ✅
├── Backend Structure
│   ├── ✅ DB Connection
│   ├── ✅ Models (4 schemas)
│   ├── ✅ Auth Controller
│   ├── ✅ Auth Routes
│   ├── ✅ JWT Middleware
│   └── ✅ server.js
├── Frontend Structure
│   ├── ✅ Project Setup
│   ├── ✅ Tailwind CSS
│   ├── ✅ Context API
│   ├── ✅ Auth/Cart Context
│   ├── ✅ API Service
│   ├── ✅ Login/Register Pages
│   ├── ✅ Home/Cart Pages
│   └── ✅ Navbar/Protected Routes
└── Documentation
    ├── ✅ README.md
    ├── ✅ SETUP.md
    ├── ✅ DEVELOPMENT_GUIDE.md
    ├── ✅ API_DOCUMENTATION.md
    ├── ✅ WEEK1_SUMMARY.md
    ├── ✅ QUICK_REFERENCE.md
    └── ✅ This file

WEEK 2 📋 (Ready to build)
├── Backend
│   ├── Product CRUD Controllers
│   ├── Cart CRUD Controllers
│   ├── Wishlist Controller
│   ├── Multer Setup
│   └── All Routes
├── Frontend
│   ├── Product Details Page
│   ├── Search/Filter
│   ├── Wishlist Page
│   ├── Seller Dashboard
│   └── Add Product Form
└── Testing & Integration

WEEK 3 📋
├── Order System (Backend & Frontend)
├── Seller Order Management
├── Order Status Tracking
└── Dashboard Analytics

WEEK 4 📋
├── Polish & Optimization
├── Testing & Bug Fixes
├── Deployment Prep
└── Production Ready
```

---

**This is your complete roadmap! Every piece is ready for Week 2. Let's build! 🚀**
