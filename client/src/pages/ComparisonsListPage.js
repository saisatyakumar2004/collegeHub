import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { userAPI } from '../utils/api';

const ComparisonsListPage = ({ user }) => {
  const [comparisons, setComparisons] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchComparisons();
  }, [user]);

  const fetchComparisons = async () => {
    try {
      const res = await userAPI.getUserComparisons();
      setComparisons(res.data);
    } catch (err) {
      console.error('Error fetching comparisons:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">My Comparisons</h1>

        {comparisons.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 text-lg mb-4">No comparisons saved yet</p>
            <Link to="/" className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700">
              Start Comparing
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {comparisons.map((comp) => (
              <div key={comp._id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold">{comp.name}</h3>
                    <p className="text-gray-600">
                      {comp.colleges.length} colleges • Created {new Date(comp.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <Link
                    to={`/comparison/${comp._id}`}
                    className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
                  >
                    View Comparison
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonsListPage;
