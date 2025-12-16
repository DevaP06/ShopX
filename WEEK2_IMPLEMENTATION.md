# 📋 Week 2 Implementation Guide

## Overview
This week we build the **core product and cart functionality** for both buyers and sellers.

---

## 🎯 Tasks Breakdown

### BACKEND TASKS

#### Task 1: Create Product Controller
**File:** `backend/controllers/productController.js`

```javascript
const Product = require("../models/Product");
const User = require("../models/User");

// @route   GET /api/products
exports.getAllProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, search, page = 1, limit = 20 } = req.query;
    
    let filter = {};
    
    if (category) filter.category = category;
    if (search) filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } }
    ];
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    
    const skip = (page - 1) * limit;
    const products = await Product.find(filter)
      .populate("sellerId", "name email")
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    
    const total = await Product.countDocuments(filter);
    
    res.json({
      products,
      total,
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};

// @route   GET /api/products/:id
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("sellerId", "name email");
    
    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};

// @route   POST /api/seller/product
exports.createProduct = async (req, res) => {
  try {
    const { title, description, price, stock, category } = req.body;
    
    if (!title || !description || !price || !stock || !category) {
      return res.status(400).json({ msg: "Please provide all required fields" });
    }
    
    const images = req.files?.map(file => file.path) || [];
    
    if (images.length === 0) {
      return res.status(400).json({ msg: "Please upload at least one image" });
    }
    
    const product = new Product({
      title,
      description,
      price: Number(price),
      stock: Number(stock),
      category,
      images,
      sellerId: req.user.id
    });
    
    await product.save();
    await product.populate("sellerId", "name email");
    
    res.status(201).json({
      msg: "Product created successfully",
      product
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};

// @route   PUT /api/seller/product/:id
exports.updateProduct = async (req, res) => {
  try {
    let product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }
    
    if (product.sellerId.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not authorized to update this product" });
    }
    
    const { title, description, price, stock, category } = req.body;
    
    if (title) product.title = title;
    if (description) product.description = description;
    if (price) product.price = Number(price);
    if (stock) product.stock = Number(stock);
    if (category) product.category = category;
    
    // Handle new images if uploaded
    if (req.files && req.files.length > 0) {
      product.images = req.files.map(file => file.path);
    }
    
    product.updatedAt = Date.now();
    await product.save();
    await product.populate("sellerId", "name email");
    
    res.json({
      msg: "Product updated successfully",
      product
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};

// @route   DELETE /api/seller/product/:id
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }
    
    if (product.sellerId.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not authorized to delete this product" });
    }
    
    await Product.findByIdAndDelete(req.params.id);
    
    res.json({ msg: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};

// @route   GET /api/seller/products
exports.getSellerProducts = async (req, res) => {
  try {
    const products = await Product.find({ sellerId: req.user.id })
      .populate("sellerId", "name email")
      .sort({ createdAt: -1 });
    
    res.json({
      products,
      total: products.length
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};
```

#### Task 2: Setup Multer Middleware
**File:** `backend/middleware/upload.js`

```javascript
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Create uploads directory if it doesn't exist
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  
  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB max
});

module.exports = upload;
```

#### Task 3: Create Product Routes
**File:** `backend/routes/products.js`

```javascript
const express = require("express");
const productController = require("../controllers/productController");
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

// Public routes
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);

// Seller routes
router.post(
  "/seller/product",
  auth(["seller"]),
  upload.array("images", 5),
  productController.createProduct
);

router.put(
  "/seller/product/:id",
  auth(["seller"]),
  upload.array("images", 5),
  productController.updateProduct
);

router.delete(
  "/seller/product/:id",
  auth(["seller"]),
  productController.deleteProduct
);

router.get(
  "/seller/products",
  auth(["seller"]),
  productController.getSellerProducts
);

module.exports = router;
```

#### Task 4: Create Cart Controller
**File:** `backend/controllers/cartController.js`

```javascript
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// @route   POST /api/cart/add
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    
    if (!productId || !quantity) {
      return res.status(400).json({ msg: "Please provide productId and quantity" });
    }
    
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }
    
    if (product.stock < quantity) {
      return res.status(400).json({ msg: "Insufficient stock" });
    }
    
    let cart = await Cart.findOne({ userId: req.user.id });
    
    if (!cart) {
      cart = new Cart({
        userId: req.user.id,
        items: [
          {
            productId,
            quantity: Number(quantity),
            price: product.price
          }
        ]
      });
    } else {
      const existingItem = cart.items.find(
        item => item.productId.toString() === productId
      );
      
      if (existingItem) {
        existingItem.quantity += Number(quantity);
      } else {
        cart.items.push({
          productId,
          quantity: Number(quantity),
          price: product.price
        });
      }
    }
    
    cart.updatedAt = Date.now();
    await cart.save();
    await cart.populate("items.productId");
    
    res.json({
      msg: "Item added to cart",
      cart
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};

// @route   DELETE /api/cart/remove/:productId
exports.removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    
    let cart = await Cart.findOne({ userId: req.user.id });
    
    if (!cart) {
      return res.status(404).json({ msg: "Cart not found" });
    }
    
    cart.items = cart.items.filter(
      item => item.productId.toString() !== productId
    );
    
    cart.updatedAt = Date.now();
    await cart.save();
    
    res.json({
      msg: "Item removed from cart",
      cart
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};

// @route   GET /api/cart
exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id })
      .populate("items.productId");
    
    if (!cart) {
      return res.json({
        _id: null,
        userId: req.user.id,
        items: []
      });
    }
    
    res.json(cart);
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};

// @route   DELETE /api/cart
exports.clearCart = async (req, res) => {
  try {
    await Cart.findOneAndDelete({ userId: req.user.id });
    
    res.json({
      msg: "Cart cleared",
      items: []
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};
```

#### Task 5: Create Cart Routes
**File:** `backend/routes/cart.js`

```javascript
const express = require("express");
const cartController = require("../controllers/cartController");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/add", auth(), cartController.addToCart);
router.delete("/remove/:productId", auth(), cartController.removeFromCart);
router.get("/", auth(), cartController.getCart);
router.delete("/", auth(), cartController.clearCart);

module.exports = router;
```

#### Task 6: Create Wishlist Controller
**File:** `backend/controllers/wishlistController.js`

```javascript
const User = require("../models/User");
const Product = require("../models/Product");

// @route   POST /api/wishlist/toggle/:productId
exports.toggleWishlist = async (req, res) => {
  try {
    const { productId } = req.params;
    
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }
    
    let user = await User.findById(req.user.id);
    
    const wishlistIndex = user.wishlist.indexOf(productId);
    
    if (wishlistIndex > -1) {
      user.wishlist.splice(wishlistIndex, 1);
      await user.save();
      return res.json({
        msg: "Removed from wishlist",
        user
      });
    } else {
      user.wishlist.push(productId);
      await user.save();
      return res.json({
        msg: "Added to wishlist",
        user
      });
    }
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};

// @route   GET /api/wishlist
exports.getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("wishlist");
    
    res.json({
      wishlist: user.wishlist || []
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};
```

#### Task 7: Create Wishlist Routes
**File:** `backend/routes/wishlist.js`

```javascript
const express = require("express");
const wishlistController = require("../controllers/wishlistController");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/toggle/:productId", auth(), wishlistController.toggleWishlist);
router.get("/", auth(), wishlistController.getWishlist);

module.exports = router;
```

#### Task 8: Update server.js with new routes
```javascript
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/products"));
app.use("/api/cart", require("./routes/cart"));
app.use("/api/wishlist", require("./routes/wishlist"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

### FRONTEND TASKS

#### Task 1: Create Product Details Page
**File:** `frontend/src/pages/ProductDetails.jsx`

```jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { productAPI, wishlistAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await productAPI.getProductById(id);
      setProduct(response.data);
      setMainImage(response.data.images[0]);
    } catch (error) {
      console.error("Error fetching product:", error);
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
    alert("Added to cart!");
  };

  const handleWishlist = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      await wishlistAPI.toggle(id);
      setIsWishlisted(!isWishlisted);
    } catch (error) {
      alert("Error updating wishlist");
    }
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (!product) return <div className="text-center mt-10">Product not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate("/")}
        className="mb-6 text-blue-500 hover:underline"
      >
        ← Back to products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <div className="bg-gray-200 h-96 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
            <img
              src={`http://localhost:5000/${mainImage}`}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex gap-2">
            {product.images.map((img, idx) => (
              <img
                key={idx}
                src={`http://localhost:5000/${img}`}
                alt={`${product.title} ${idx}`}
                onClick={() => setMainImage(img)}
                className="w-20 h-20 object-cover rounded cursor-pointer hover:opacity-75"
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>

          <div className="mb-6 pb-6 border-b">
            <p className="text-3xl font-bold text-blue-600 mb-2">${product.price}</p>
            <p className="text-green-600 font-semibold mb-2">In Stock: {product.stock}</p>
            <p className="text-gray-500">Category: {product.category}</p>
            <p className="text-gray-500">Seller: {product.sellerId.name}</p>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Quantity:</label>
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.min(e.target.value, product.stock))}
              className="w-20 px-3 py-2 border rounded"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600 disabled:opacity-50"
            >
              Add to Cart
            </button>
            <button
              onClick={handleWishlist}
              className={`px-6 py-3 rounded-lg font-bold border-2 ${
                isWishlisted
                  ? "bg-red-500 text-white border-red-500"
                  : "border-gray-300 hover:border-red-500"
              }`}
            >
              {isWishlisted ? "❤️ Wishlisted" : "🤍 Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

#### Task 2: Update Home.jsx to call API
```jsx
// Replace the hardcoded products with API call
useEffect(() => {
  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAllProducts();
      setProducts(response.data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, []);
```

#### Task 3: Create Seller Pages

**`frontend/src/pages/SellerDashboard.jsx`** - Shows seller stats

**`frontend/src/pages/AddProduct.jsx`** - Form to create product with image upload

**`frontend/src/pages/SellerProducts.jsx`** - List seller's products with edit/delete

#### Task 4: Update API service
```javascript
// Add to services/api.js
export const wishlistAPI = {
  toggle: (productId) => api.post(`/wishlist/toggle/${productId}`),
  getAll: () => api.get("/wishlist"),
};
```

---

## 📅 Timeline

- **Day 1-2:** Implement backend controllers (products, cart)
- **Day 3:** Setup Multer and test image upload
- **Day 4:** Create product routes and test APIs
- **Day 5:** Build ProductDetails page
- **Day 6:** Build seller dashboard pages
- **Day 7:** Testing and bug fixes

---

## 🧪 Testing Checklist

- [ ] Seller can create product with images
- [ ] Buyer can see all products
- [ ] Buyer can view product details
- [ ] Buyer can add to cart
- [ ] Buyer can remove from cart
- [ ] Cart persists in localStorage
- [ ] Wishlist toggle works
- [ ] Image upload validates file types
- [ ] Filters work (search, category, price)

---

**Ready to build? Start with the Backend Controllers! 🚀**
