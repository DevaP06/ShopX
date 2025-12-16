import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { Search, MapPin, ShoppingCart, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { user, logout, isAuthenticated, isSeller } = useAuth();
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Navigation */}
      <nav className="bg-slate-900 text-white py-3 sticky top-0 z-50">
        <div className="max-w-full px-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-1 flex-shrink-0">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-500 rounded flex items-center justify-center font-bold text-lg text-slate-900">
                S
              </div>
              <span className="text-2xl font-bold hidden sm:inline">shopX</span>
            </Link>

            {/* Location (Desktop) */}
            <div className="hidden lg:flex items-center gap-2 text-sm cursor-pointer hover:opacity-80">
              <MapPin size={20} />
              <div>
                <p className="text-xs text-gray-300">Deliver to</p>
                <p className="font-semibold">India</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 flex items-center bg-white rounded ml-0 lg:ml-4">
              <input
                type="text"
                placeholder="Search shopX"
                className="flex-1 px-4 py-2 text-gray-900 focus:outline-none text-sm"
              />
              <button className="bg-orange-400 hover:bg-orange-500 px-4 py-2 text-slate-900 font-bold transition">
                <Search size={20} />
              </button>
            </div>

            {/* Right Menu */}
            <div className="hidden lg:flex items-center gap-6">
              {!isAuthenticated ? (
                <>
                  <Link to="/login" className="hover:opacity-80 transition text-sm">
                    <p className="text-xs">Hello</p>
                    <p className="font-bold">Sign in</p>
                  </Link>
                  <Link to="/register" className="hover:opacity-80 transition text-sm border-l pl-4">
                    <p className="text-xs">New customer</p>
                    <p className="font-bold">Start here</p>
                  </Link>
                </>
              ) : (
                <>
                  <div className="hover:opacity-80 transition text-sm cursor-pointer">
                    <p className="text-xs">Hello, {user?.name?.split(" ")[0]}</p>
                    <p className="font-bold">Account & Lists</p>
                  </div>
                  {!isSeller && (
                    <Link to="/orders" className="hover:opacity-80 transition text-sm border-l pl-4">
                      <p className="text-xs">Your</p>
                      <p className="font-bold">Orders</p>
                    </Link>
                  )}
                  {isSeller && (
                    <Link to="/seller/dashboard" className="hover:opacity-80 transition text-sm border-l pl-4">
                      <p className="text-xs">Seller</p>
                      <p className="font-bold">Dashboard</p>
                    </Link>
                  )}
                </>
              )}

              {/* Cart */}
              <Link to="/cart" className="hover:opacity-80 transition relative border-l pl-4">
                <div className="flex items-end gap-1">
                  <ShoppingCart size={28} />
                  <span className="text-orange-400 font-bold text-xl">{cartCount}</span>
                </div>
                <p className="text-xs">Cart</p>
              </Link>

              {isAuthenticated && (
                <button
                  onClick={logout}
                  className="text-sm hover:opacity-80 transition border-l pl-4"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Secondary Navigation - Categories */}
      <div className="bg-slate-800 text-white py-2 sticky top-16 z-40">
        <div className="max-w-full px-4 flex items-center gap-6 overflow-x-auto text-sm font-semibold">
          <div className="hover:bg-slate-700 px-3 py-2 cursor-pointer flex-shrink-0">🏠 Home</div>
          <div className="hover:bg-slate-700 px-3 py-2 cursor-pointer flex-shrink-0">📱 Electronics</div>
          <div className="hover:bg-slate-700 px-3 py-2 cursor-pointer flex-shrink-0">👔 Fashion</div>
          <div className="hover:bg-slate-700 px-3 py-2 cursor-pointer flex-shrink-0">🏠 Home & Kitchen</div>
          <div className="hover:bg-slate-700 px-3 py-2 cursor-pointer flex-shrink-0">📚 Books</div>
          <div className="hover:bg-slate-700 px-3 py-2 cursor-pointer flex-shrink-0">⚽ Sports</div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-3">
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="block text-gray-700 font-bold py-2">
                  Sign in
                </Link>
                <Link to="/register" className="block text-gray-700 font-bold py-2">
                  Sign up
                </Link>
              </>
            ) : (
              <>
                <div className="text-gray-700 font-bold py-2">
                  Hello, {user?.name}
                </div>
                <Link to="/cart" className="block text-gray-700 font-bold py-2">
                  Cart ({cartCount})
                </Link>
                <button
                  onClick={logout}
                  className="w-full bg-orange-400 text-slate-900 font-bold py-2 rounded"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
