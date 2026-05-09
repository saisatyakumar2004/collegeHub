import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export default function SavedCollegesPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchSavedColleges();
  }, [isAuthenticated]);

  const fetchSavedColleges = async () => {
    try {
      const response = await userAPI.getSavedColleges();
      setColleges(response.data || []);
    } catch (err) {
      console.error('Error fetching saved colleges:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (collegeId) => {
    try {
      await userAPI.removeCollege(collegeId);
      setColleges(colleges.filter(c => c._id !== collegeId));
    } catch (err) {
      console.error('Error removing college:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Saved Colleges</h1>
          <Link
            to="/"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition font-semibold"
          >
            Browse More
          </Link>
        </div>

        {colleges.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-gray-600 text-lg mb-4">No saved colleges yet</p>
            <Link
              to="/"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition font-semibold"
            >
              Save Colleges
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {colleges.map(college => (
              <div key={college._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4">
                  <h3 className="text-lg font-bold">{college.name}</h3>
                  <p className="text-sm opacity-90">📍 {college.location}</p>
                </div>

                <div className="p-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Annual Fees:</span>
                    <span className="font-semibold">₹{college.fees?.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Placement %:</span>
                    <span className="font-semibold text-green-600">{college.placementPercentage}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rating:</span>
                    <span className="font-semibold">⭐ {college.rating}/5</span>
                  </div>
                  <hr />
                  <div className="flex gap-2">
                    <Link
                      to={`/college/${college._id}`}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition text-center font-semibold"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => handleRemove(college._id)}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
