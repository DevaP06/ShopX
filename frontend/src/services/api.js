import axios from "axios";

const API_BASE = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE,
});

// Add token to headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  getMe: () => api.get("/auth/me"),
  updatePhone: (data) => api.post("/auth/update-phone", data),
};

// Product APIs
export const productAPI = {
  getAllProducts: (filters) => api.get("/products", { params: filters }),
  getProductById: (id) => api.get(`/products/${id}`),
  createProduct: (data) => api.post("/seller/product", data),
  updateProduct: (id, data) => api.put(`/seller/product/${id}`, data),
  deleteProduct: (id) => api.delete(`/seller/product/${id}`),
  getSellerProducts: () => api.get("/seller/products"),
};

// Cart APIs
export const cartAPI = {
  addToCart: (data) => api.post("/cart/add", data),
  removeFromCart: (productId) => api.delete(`/cart/remove/${productId}`),
  getCart: () => api.get("/cart"),
};

// Wishlist APIs
export const wishlistAPI = {
  toggle: (productId) => api.post(`/wishlist/toggle/${productId}`),
};

// Order APIs
export const orderAPI = {
  placeOrder: (data) => api.post("/order/place", data),
  getMyOrders: () => api.get("/order/my-orders"),
  getSellerOrders: () => api.get("/seller/orders"),
  updateOrderStatus: (orderId, status) =>
    api.put(`/order/${orderId}/status`, { status }),
};

export default api;
