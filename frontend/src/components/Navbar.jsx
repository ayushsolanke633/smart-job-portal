import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";
import {
  FiBriefcase, FiLogOut, FiUser,
  FiSettings, FiMessageCircle
} from "react-icons/fi";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  // Fetch unread message count
  useEffect(() => {
    if (user) {
      const fetchUnread = async () => {
        try {
          const { data } = await API.get("/chat/unread");
          setUnreadCount(data.count);
        } catch { }
      };
      fetchUnread();

      // Poll every 30 seconds
      const interval = setInterval(fetchUnread, 30000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-indigo-600 font-bold text-xl"
        >
          <FiBriefcase size={24} />
          JobPortal
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-6">
          <Link
            to="/jobs"
            className="text-gray-600 hover:text-indigo-600 transition-colors"
          >
            Browse Jobs
          </Link>

          {user ? (
            <>
              <Link
                to="/dashboard"
                className="text-gray-600 hover:text-indigo-600 flex items-center gap-1"
              >
                <FiUser size={16} />
                Dashboard
              </Link>

              <Link
                to="/profile"
                className="text-gray-600 hover:text-indigo-600 flex items-center gap-1"
              >
                <FiSettings size={16} />
                Profile
              </Link>

              {/* Chat with unread badge */}
              <Link
                to="/chat"
                className="text-gray-600 hover:text-indigo-600 flex items-center gap-1 relative"
              >
                <FiMessageCircle size={16} />
                Chat
                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-red-500 hover:text-red-700"
              >
                <FiLogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">Login</Link>
              <Link to="/register" className="btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;