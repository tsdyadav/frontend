import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useContext(AuthContext);

  // 🔄 While checking auth
  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  // ❌ Not logged in → redirect to login
  if (!user) {
    return <Navigate to="/" />;
  }

  // ✅ Logged in → allow access
  return children;
}