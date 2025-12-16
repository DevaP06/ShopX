import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, isSeller } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  if (requiredRole === "seller" && !isSeller) {
    return <div className="text-center text-red-500 mt-10">Access Denied. Only sellers can access this.</div>;
  }

  if (requiredRole === "buyer" && isSeller) {
    return <div className="text-center text-red-500 mt-10">Access Denied. Only buyers can access this.</div>;
  }

  return children;
}
