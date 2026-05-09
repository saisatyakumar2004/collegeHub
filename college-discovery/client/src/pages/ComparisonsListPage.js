import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export default function ComparisonsListPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [comparisons, setComparisons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchComparisons();
  }, [isAuthenticated]);

  const fetchComparisons = async () => {
    try {
      const response = await userAPI.getComparisons();
      setComparisons(response.data || []);
    } catch (err) {
      console.error('Error fetching comparisons:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (comparisonId) => {
    if (window.confirm('Delete this comparison?')) {
      try {
        await userAPI.deleteComparison(comparisonId);
        setComparisons(comparisons.filter(c => c._id !== comparisonId));
      } catch (err) {
        console.error('Error deleting comparison:', err);
      }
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
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">My Comparisons</h1>
          <Link
            to="/"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition font-semibold"
          >
            Create New
          </Link>
        </div>

        {comparisons.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-gray-600 text-lg mb-4">No comparisons saved yet</p>
            <Link
              to="/"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition font-semibold"
            >
              Create Comparison
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {comparisons.map(comparison => (
              <div key={comparison._id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      Comparing {comparison.colleges?.length || 0} Colleges
                    </h3>
                    <div className="flex gap-2 flex-wrap">
                      {comparison.colleges?.map((college, idx) => (
                        <span
                          key={idx}
                          className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold"
                        >
                          {college.name}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">
                    {new Date(comparison.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex gap-3">
                  <Link
                    to={`/comparison/${comparison._id}`}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition text-center font-semibold"
                  >
                    View Comparison
                  </Link>
                  <button
                    onClick={() => handleDelete(comparison._id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition font-semibold"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
