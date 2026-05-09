import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { collegeAPI, userAPI } from '../utils/api';

const CollegeDetailPage = ({ user }) => {
  const { id } = useParams();
  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const mockReviews = [
    { author: 'Raj Kumar', rating: 5, text: 'Excellent college with great infrastructure and faculty.' },
    { author: 'Priya Singh', rating: 4, text: 'Good placements and academic program. Fees are a bit high.' },
    { author: 'Amit Patel', rating: 5, text: 'Best decision ever. Campus life is amazing!' },
  ];

  useEffect(() => {
    fetchCollege();
  }, [id]);

  const fetchCollege = async () => {
    try {
      const res = await collegeAPI.getCollegeById(id);
      setCollege(res.data);

      // Check if saved
      if (user) {
        const savedRes = await userAPI.getSavedColleges();
        setIsSaved(savedRes.data.some(c => c._id === id || c.collegeId === id));
      }
    } catch (err) {
      console.error('Error fetching college:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!user) {
      alert('Please login to save colleges');
      return;
    }

    try {
      if (isSaved) {
        await userAPI.removeCollege(id);
        setIsSaved(false);
        alert('College removed from saved list');
      } else {
        await userAPI.saveCollege(id);
        setIsSaved(true);
        alert('College saved successfully');
      }
    } catch (err) {
      alert('Error saving college: ' + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!college) return <div className="text-center py-12">College not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">{college.name}</h1>
              <p className="text-xl text-gray-600 mb-4">{college.location}</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-yellow-500">⭐ {college.rating}</div>
              {user && (
                <button
                  onClick={handleSave}
                  className={`mt-4 px-6 py-2 rounded-lg font-semibold ${
                    isSaved
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  {isSaved ? '✓ Saved' : '💾 Save'}
                </button>
              )}
            </div>
          </div>
          <p className="text-gray-700 text-lg">{college.description}</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 px-6 py-4 font-semibold ${
                activeTab === 'overview'
                  ? 'border-b-4 border-indigo-600 text-indigo-600'
                  : 'text-gray-600'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('courses')}
              className={`flex-1 px-6 py-4 font-semibold ${
                activeTab === 'courses'
                  ? 'border-b-4 border-indigo-600 text-indigo-600'
                  : 'text-gray-600'
              }`}
            >
              Courses
            </button>
            <button
              onClick={() => setActiveTab('placements')}
              className={`flex-1 px-6 py-4 font-semibold ${
                activeTab === 'placements'
                  ? 'border-b-4 border-indigo-600 text-indigo-600'
                  : 'text-gray-600'
              }`}
            >
              Placements
            </button>
          </div>

          <div className="p-8">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm">Annual Fees</p>
                  <p className="text-2xl font-bold text-indigo-600">₹{(college.fees / 100000).toFixed(1)}L</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm">Placement Rate</p>
                  <p className="text-2xl font-bold text-green-600">{college.placement_percentage}%</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm">Established</p>
                  <p className="text-2xl font-bold text-blue-600">{college.established_year}</p>
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <div>
                <h3 className="text-xl font-bold mb-4">Offered Courses</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {college.courses && college.courses.map((course, idx) => (
                    <div key={idx} className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-lg">
                      {course}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'placements' && (
              <div>
                <h3 className="text-xl font-bold mb-4">Placement Statistics</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-600 mb-2">Placement Rate</p>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div
                        className="bg-green-600 h-4 rounded-full"
                        style={{ width: `${college.placement_percentage}%` }}
                      ></div>
                    </div>
                    <p className="text-right mt-1 font-bold">{college.placement_percentage}%</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-blue-900">
                      Strong placement record with opportunities in top companies across sectors.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollegeDetailPage;
