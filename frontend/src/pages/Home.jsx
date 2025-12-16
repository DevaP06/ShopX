import { useState, useEffect } from "react";
import { productAPI } from "../services/api";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { ShoppingCart, Star, Zap } from "lucide-react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

  const banners = [
    {
      title: "Amazon-style Shopping",
      subtitle: "Discover millions of products at great prices",
      bg: "bg-gradient-to-r from-orange-400 to-red-500",
    },
    {
      title: "Flash Deals Everyday",
      subtitle: "Get up to 50% off on selected items",
      bg: "bg-gradient-to-r from-blue-400 to-blue-600",
    },
    {
      title: "Free Shipping",
      subtitle: "On orders over ₹500",
      bg: "bg-gradient-to-r from-green-400 to-green-600",
    },
  ];

  useEffect(() => {
    const bannerInterval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(bannerInterval);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productAPI.getAllProducts();
        setProducts(response.data || []);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Hero Banner */}
      <div className={`${banners[currentBannerIndex].bg} text-white py-20`}>
        <div className="max-w-full px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">{banners[currentBannerIndex].title}</h1>
          <p className="text-xl mb-8">{banners[currentBannerIndex].subtitle}</p>
          <button className="bg-orange-400 text-slate-900 font-bold px-8 py-3 rounded-full hover:bg-orange-500 transition text-lg">
            Shop Now
          </button>
        </div>
      </div>

      {/* Banner Indicators */}
      <div className="flex justify-center gap-2 py-4 bg-gray-100">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentBannerIndex(idx)}
            className={`w-3 h-3 rounded-full transition ${
              idx === currentBannerIndex ? "bg-orange-400 w-8" : "bg-gray-400"
            }`}
          />
        ))}
      </div>

      {/* Category Cards - Amazon Style */}
      <div className="bg-white shadow-md py-6 mb-6">
        <div className="max-w-full px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: "Electronics", icon: "📱" },
              { name: "Fashion", icon: "👔" },
              { name: "Home", icon: "🏠" },
              { name: "Books", icon: "📚" },
              { name: "Sports", icon: "⚽" },
              { name: "Gaming", icon: "🎮" },
            ].map((cat) => (
              <div
                key={cat.name}
                className="border border-gray-200 rounded-lg p-4 text-center hover:border-orange-400 hover:shadow-md transition cursor-pointer"
              >
                <div className="text-4xl mb-2">{cat.icon}</div>
                <p className="font-semibold text-gray-700 text-sm">{cat.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-full px-4 mb-8">
        {/* Section Header - Amazon Style */}
        <div className="bg-white p-4 rounded-t-lg border-b-4 border-orange-400">
          <h2 className="text-2xl font-bold text-gray-900">Recommended For You</h2>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-96 bg-white">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-orange-400"></div>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 bg-white">
            <ShoppingCart size={64} className="mx-auto text-gray-400 mb-4" />
            <p className="text-xl text-gray-600">No products available yet</p>
          </div>
        ) : (
          <div className="bg-white">
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-200 bg-white group"
                >
                  {/* Product Image - Amazon Style */}
                  <div className="relative bg-gray-200 aspect-square overflow-hidden flex items-center justify-center">
                    {product.images?.[0] ? (
                      <img
                        src={`http://localhost:5000/${product.images[0]}`}
                        alt={product.title}
                        className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="text-gray-500 text-center">
                        <ShoppingCart size={48} />
                      </div>
                    )}

                    {/* Discount Badge */}
                    {product.discount && (
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                        -{product.discount}%
                      </div>
                    )}

                    {/* Flash Deal */}
                    {product.flashDeal && (
                      <div className="absolute top-2 right-2 bg-orange-500 text-white px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
                        <Zap size={12} /> Flash
                      </div>
                    )}
                  </div>

                  {/* Product Details - Amazon Style */}
                  <div className="p-3">
                    {/* Title */}
                    <h3 className="text-sm font-semibold text-gray-900 line-clamp-3 mb-2 h-14">
                      {product.title}
                    </h3>

                    {/* Rating - Amazon Style */}
                    {product.rating && (
                      <div className="flex items-center gap-1 mb-2">
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={
                                i < Math.round(product.rating)
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }
                            />
                          ))}
                        </div>
                        <span className="text-xs text-blue-600 font-semibold">
                          ({product.reviews || 0})
                        </span>
                      </div>
                    )}

                    {/* Price - Amazon Style */}
                    <div className="mb-3">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-600 line-through">
                            ₹{product.originalPrice}
                          </span>
                        )}
                      </div>
                      {product.originalPrice && (
                        <p className="text-xs text-green-700 font-bold">
                          Save ₹{product.originalPrice - product.price}
                        </p>
                      )}
                    </div>

                    {/* Prime Badge */}
                    {product.isPrime && (
                      <div className="mb-2 text-xs font-bold text-blue-600">
                        ✓ FREE Delivery
                      </div>
                    )}

                    {/* Stock Status */}
                    {product.stock ? (
                      product.stock < 5 ? (
                        <p className="text-xs text-red-600 font-bold mb-2">Only {product.stock} left</p>
                      ) : (
                        <p className="text-xs text-green-600 font-semibold mb-2">In Stock</p>
                      )
                    ) : (
                      <p className="text-xs text-red-600 font-bold mb-2">Out of Stock</p>
                    )}

                    {/* Action Button */}
                    <button
                      onClick={() => addToCart(product)}
                      disabled={!product.stock}
                      className="w-full bg-orange-400 hover:bg-orange-500 disabled:bg-gray-400 text-slate-900 font-bold py-2 rounded transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
