import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold hover:opacity-90">
          <span className="text-3xl">🎓</span>
          CollegeHub
        </Link>

        {/* Navigation Links - Only ONE header shows */}
        <div className="flex gap-4 md:gap-6 items-center">
          {isAuthenticated ? (
            // AUTHENTICATED HEADER - Shows after login
            <>
              <Link to="/" className="hover:text-blue-100 transition text-sm md:text-base">
                Browse Colleges
              </Link>
              <Link to="/saved" className="hover:text-blue-100 transition text-sm md:text-base">
                Saved Colleges
              </Link>
              <Link to="/comparisons" className="hover:text-blue-100 transition text-sm md:text-base">
                My Comparisons
              </Link>
              <Link to="/predictor" className="hover:text-blue-100 transition text-sm md:text-base">
                Predictor
              </Link>
              <Link to="/qa" className="hover:text-blue-100 transition text-sm md:text-base">
                Q&A
              </Link>
              
              {/* User Menu */}
              <div className="flex items-center gap-3 border-l border-blue-400 pl-4">
                <span className="text-sm font-semibold">Welcome, {user?.name || 'User'}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition font-semibold text-sm"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            // UNAUTHENTICATED HEADER - Shows before login
            <>
              <Link to="/" className="hover:text-blue-100 transition text-sm md:text-base">
                Browse Colleges
              </Link>
              <Link 
                to="/login" 
                className="bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded-lg transition font-semibold text-sm"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition font-semibold text-sm"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
