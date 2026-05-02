import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow">

      {/* 🔹 Logo */}
      <h1 className="text-xl font-bold text-blue-400">
        TaskManager
      </h1>

      {/* 🔹 Links */}
      <div className="flex gap-6 items-center">

        <Link to="/dashboard" className="hover:text-blue-400">
          Dashboard
        </Link>

        <Link to="/tasks" className="hover:text-blue-400">
          Tasks
        </Link>

        <Link to="/projects" className="hover:text-blue-400">
          Projects
        </Link>

        {/* 🔹 User Info */}
        {user && (
          <span className="text-sm text-gray-300">
            👤 {user.name}
          </span>
        )}

        {/* 🔹 Logout */}
        <button
          onClick={handleLogout}
          className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>

      </div>
    </nav>
  );
}