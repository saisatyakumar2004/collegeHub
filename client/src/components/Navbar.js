import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="text-2xl font-bold">
            🎓 CollegeHub
          </Link>

          <div className="flex space-x-6 items-center">
            <Link to="/" className="hover:text-gray-200">
              Browse Colleges
            </Link>
            {user && (
              <>
                <Link to="/saved" className="hover:text-gray-200">
                  Saved Colleges
                </Link>
                <Link to="/comparisons" className="hover:text-gray-200">
                  My Comparisons
                </Link>
                <Link to="/predictor" className="hover:text-gray-200">
                  Predictor
                </Link>
                <Link to="/qa" className="hover:text-gray-200">
                  Q&A
                </Link>
              </>
            )}

            {user ? (
              <div className="flex items-center space-x-4">
                <span>Welcome, {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="space-x-3">
                <Link to="/login" className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">
                  Login
                </Link>
                <Link to="/register" className="bg-green-500 px-4 py-2 rounded hover:bg-green-600">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
