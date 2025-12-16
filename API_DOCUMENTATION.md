# 📚 Backend API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All requests requiring authentication must include:
```
Headers:
Authorization: Bearer <JWT_TOKEN>
```

---

## 🔐 AUTH ENDPOINTS

### 1. Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "test123",
  "role": "buyer"  // or "seller"
}

Response (201):
{
  "msg": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "65f1a2b3c4d5e6f7g8h9i0j1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "buyer"
  }
}
```

### 2. Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "test123"
}

Response (200):
{
  "msg": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "65f1a2b3c4d5e6f7g8h9i0j1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "buyer"
  }
}
```

### 3. Get Current User
```http
GET /auth/me
Authorization: Bearer <TOKEN>

Response (200):
{
  "_id": "65f1a2b3c4d5e6f7g8h9i0j1",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "buyer",
  "wishlist": [],
  "createdAt": "2025-12-16T12:00:00.000Z"
}
```

---

## 🛍️ PRODUCT ENDPOINTS (TO DO)

### 1. Get All Products (with filters)
```http
GET /products?category=Electronics&minPrice=100&maxPrice=1000&search=phone

Query Parameters:
- category: String (optional)
- minPrice: Number (optional)
- maxPrice: Number (optional)
- search: String (optional)
- page: Number (optional, default: 1)
- limit: Number (optional, default: 20)

Response (200):
{
  "products": [
    {
      "_id": "product_id_1",
      "title": "iPhone 15",
      "description": "Latest Apple phone",
      "price": 999,
      "stock": 50,
      "images": ["uploads/img1.jpg", "uploads/img2.jpg"],
      "category": "Electronics",
      "sellerId": {
        "_id": "seller_id",
        "name": "Apple Store"
      },
      "likes": 150,
      "createdAt": "2025-12-16T12:00:00.000Z"
    }
  ],
  "total": 45,
  "pages": 3
}
```

### 2. Get Single Product
```http
GET /products/:id

Response (200):
{
  "_id": "product_id_1",
  "title": "iPhone 15",
  "description": "Latest Apple phone with amazing camera",
  "price": 999,
  "stock": 50,
  "images": ["uploads/img1.jpg", "uploads/img2.jpg"],
  "category": "Electronics",
  "sellerId": {
    "_id": "seller_id",
    "name": "Apple Store",
    "email": "seller@apple.com"
  },
  "likes": 150,
  "createdAt": "2025-12-16T12:00:00.000Z"
}
```

### 3. Create Product (Seller Only)
```http
POST /seller/product
Authorization: Bearer <SELLER_TOKEN>
Content-Type: multipart/form-data

Body:
- title: "iPhone 15" (required)
- description: "Latest phone" (required)
- price: 999 (required, number)
- stock: 50 (required, number)
- category: "Electronics" (required)
- images: [file1, file2, ...] (required, max 5 files)

Response (201):
{
  "msg": "Product created successfully",
  "product": {
    "_id": "product_id_1",
    "title": "iPhone 15",
    "description": "Latest phone",
    "price": 999,
    "stock": 50,
    "images": ["uploads/1702820400000.jpg"],
    "category": "Electronics",
    "sellerId": "seller_id",
    "likes": 0,
    "createdAt": "2025-12-16T12:00:00.000Z"
  }
}
```

### 4. Update Product (Seller Only)
```http
PUT /seller/product/:id
Authorization: Bearer <SELLER_TOKEN>
Content-Type: application/json

{
  "title": "iPhone 15 Pro",
  "price": 1099,
  "stock": 30,
  "description": "Updated description"
}

Response (200):
{
  "msg": "Product updated successfully",
  "product": { ... }
}
```

### 5. Delete Product (Seller Only)
```http
DELETE /seller/product/:id
Authorization: Bearer <SELLER_TOKEN>

Response (200):
{
  "msg": "Product deleted successfully"
}
```

### 6. Get Seller's Products
```http
GET /seller/products
Authorization: Bearer <SELLER_TOKEN>

Response (200):
{
  "products": [
    { ... },
    { ... }
  ],
  "total": 15
}
```

---

## 🛒 CART ENDPOINTS (TO DO)

### 1. Add to Cart
```http
POST /cart/add
Authorization: Bearer <BUYER_TOKEN>
Content-Type: application/json

{
  "productId": "product_id_1",
  "quantity": 2
}

Response (200):
{
  "msg": "Item added to cart",
  "cart": {
    "userId": "buyer_id",
    "items": [
      {
        "productId": "product_id_1",
        "quantity": 2,
        "price": 999
      }
    ]
  }
}
```

### 2. Remove from Cart
```http
DELETE /cart/remove/:productId
Authorization: Bearer <BUYER_TOKEN>

Response (200):
{
  "msg": "Item removed from cart",
  "cart": { ... }
}
```

### 3. Get Cart
```http
GET /cart
Authorization: Bearer <BUYER_TOKEN>

Response (200):
{
  "_id": "cart_id",
  "userId": "buyer_id",
  "items": [
    {
      "productId": "product_id_1",
      "quantity": 2,
      "price": 999
    }
  ],
  "createdAt": "2025-12-16T12:00:00.000Z"
}
```

### 4. Clear Cart
```http
DELETE /cart
Authorization: Bearer <BUYER_TOKEN>

Response (200):
{
  "msg": "Cart cleared"
}
```

---

## ❤️ WISHLIST ENDPOINTS (TO DO)

### 1. Toggle Wishlist
```http
POST /wishlist/toggle/:productId
Authorization: Bearer <BUYER_TOKEN>

Response (200):
{
  "msg": "Added to wishlist",
  "user": {
    "_id": "buyer_id",
    "wishlist": ["product_id_1", "product_id_2"]
  }
}

OR

{
  "msg": "Removed from wishlist",
  "user": {
    "_id": "buyer_id",
    "wishlist": ["product_id_1"]
  }
}
```

---

## 📦 ORDER ENDPOINTS (TO DO)

### 1. Place Order
```http
POST /order/place
Authorization: Bearer <BUYER_TOKEN>
Content-Type: application/json

{
  "items": [
    {
      "productId": "product_id_1",
      "quantity": 2,
      "price": 999
    }
  ],
  "totalAmount": 1998,
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "country": "USA",
    "pincode": "10001"
  }
}

Response (201):
{
  "msg": "Order placed successfully",
  "order": {
    "_id": "order_id_1",
    "userId": "buyer_id",
    "items": [
      {
        "productId": "product_id_1",
        "sellerId": "seller_id",
        "title": "iPhone 15",
        "quantity": 2,
        "price": 999,
        "image": "uploads/img1.jpg"
      }
    ],
    "status": "placed",
    "totalAmount": 1998,
    "shippingAddress": { ... },
    "createdAt": "2025-12-16T12:00:00.000Z"
  }
}
```

### 2. Get My Orders (Buyer)
```http
GET /order/my-orders
Authorization: Bearer <BUYER_TOKEN>

Response (200):
{
  "orders": [
    {
      "_id": "order_id_1",
      "items": [ ... ],
      "status": "shipped",
      "totalAmount": 1998,
      "createdAt": "2025-12-16T12:00:00.000Z"
    }
  ],
  "total": 5
}
```

### 3. Get Seller's Orders
```http
GET /seller/orders
Authorization: Bearer <SELLER_TOKEN>

Response (200):
{
  "orders": [
    {
      "_id": "order_id_1",
      "userId": {
        "_id": "buyer_id",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "items": [
        {
          "productId": "product_id_1",
          "title": "iPhone 15",
          "quantity": 2,
          "price": 999
        }
      ],
      "status": "placed",
      "totalAmount": 1998,
      "createdAt": "2025-12-16T12:00:00.000Z"
    }
  ]
}
```

### 4. Update Order Status (Seller Only)
```http
PUT /order/:id/status
Authorization: Bearer <SELLER_TOKEN>
Content-Type: application/json

{
  "status": "shipped"  // or "delivered", "cancelled"
}

Response (200):
{
  "msg": "Order status updated",
  "order": { ... }
}
```

---

## ✅ Error Responses

All endpoints return errors in this format:

```json
{
  "msg": "Error message here"
}
```

### Common Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (no token or invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Server Error

---

## 🔒 Role-Based Access

| Endpoint | Buyer | Seller | Anonymous |
|----------|-------|--------|-----------|
| GET /products | ✅ | ✅ | ✅ |
| GET /products/:id | ✅ | ✅ | ✅ |
| POST /seller/product | ❌ | ✅ | ❌ |
| GET /seller/products | ❌ | ✅ | ❌ |
| POST /cart/add | ✅ | ❌ | ❌ |
| GET /cart | ✅ | ❌ | ❌ |
| POST /order/place | ✅ | ❌ | ❌ |
| GET /order/my-orders | ✅ | ❌ | ❌ |
| GET /seller/orders | ❌ | ✅ | ❌ |
| POST /wishlist/toggle/:id | ✅ | ✅ | ❌ |

---

## 🧪 Testing with Postman/Insomnia

1. **Register** → Save token
2. **Use token** in headers for protected routes
3. **Test seller endpoints** with seller token
4. **Test buyer endpoints** with buyer token

---

**Now implement these endpoints in Week 2! 🚀**
