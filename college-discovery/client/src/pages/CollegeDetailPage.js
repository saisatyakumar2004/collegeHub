import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { collegeAPI, userAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export default function CollegeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [college, setCollege] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCollege();
  }, [id]);

  const fetchCollege = async () => {
    try {
      const response = await collegeAPI.getCollegeById(id);
      setCollege(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching college:', err);
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      if (isSaved) {
        await userAPI.removeCollege(id);
      } else {
        await userAPI.saveCollege(id);
      }
      setIsSaved(!isSaved);
    } catch (err) {
      console.error('Error saving college:', err);
    }
  };

  const mockReviews = [
    {
      author: 'Rahul Kumar',
      rating: 4.5,
      text: 'Great campus infrastructure and excellent faculty. Placements are good.',
    },
    {
      author: 'Priya Sharma',
      rating: 4.8,
      text: 'Amazing college experience. The clubs and societies are very active.',
    },
    {
      author: 'Arjun Patel',
      rating: 4.2,
      text: 'Good academics but hostel facilities could be better.',
    },
    {
      author: 'Sneha Gupta',
      rating: 4.6,
      text: 'Excellent placements with good companies. Highly recommended.',
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!college) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-600 text-lg">College not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-800">{college.name}</h1>
              <p className="text-gray-600 text-lg mt-2">📍 {college.location}</p>
            </div>
            <button
              onClick={handleSave}
              className={`px-6 py-2 rounded-lg transition font-semibold ${
                isSaved
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-gray-300 hover:bg-gray-400 text-gray-800'
              }`}
            >
              {isSaved ? '❤️ Saved' : '🤍 Save'}
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Annual Fees</p>
              <p className="text-xl font-bold text-blue-600">₹{college.fees?.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Placement %</p>
              <p className="text-xl font-bold text-green-600">{college.placementPercentage}%</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Rating</p>
              <p className="text-xl font-bold text-yellow-600">⭐ {college.rating}/5</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Est.</p>
              <p className="text-xl font-bold text-purple-600">{college.year}</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
          <div className="flex border-b border-gray-200">
            {['overview', 'courses', 'placements', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-6 py-3 font-semibold transition ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800">About</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {college.description ||
                      'This is one of India\'s leading educational institutions providing quality education across multiple disciplines.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Establishment Year</h4>
                    <p className="text-gray-600">{college.year}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Total Courses</h4>
                    <p className="text-gray-600">{college.numberOfCourses} courses offered</p>
                  </div>
                </div>
              </div>
            )}

            {/* Courses */}
            {activeTab === 'courses' && (
              <div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">Courses Offered</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {college.coursesOffered?.map((course, idx) => (
                    <div key={idx} className="bg-blue-100 text-blue-800 px-4 py-3 rounded-lg">
                      📚 {course}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Placements */}
            {activeTab === 'placements' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Placement Statistics</h3>
                  <div className="mb-6">
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-700">Placement Rate</span>
                      <span className="text-xl font-bold text-green-600">{college.placementPercentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-green-600 h-3 rounded-full"
                        style={{ width: `${college.placementPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Top Recruiting Companies</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {['TCS', 'Infosys', 'Accenture', 'Google', 'Microsoft', 'Amazon'].map(
                      (company, idx) => (
                        <div key={idx} className="bg-gray-100 px-4 py-2 rounded-lg text-center text-gray-700 font-semibold">
                          {company}
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Reviews */}
            {activeTab === 'reviews' && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Student Reviews</h3>
                {mockReviews.map((review, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-gray-800">{review.author}</p>
                        <div className="text-yellow-500">{'⭐'.repeat(Math.round(review.rating))}</div>
                      </div>
                      <span className="text-sm text-gray-600">{review.rating}/5</span>
                    </div>
                    <p className="text-gray-700">{review.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition font-semibold"
        >
          ← Back to Colleges
        </button>
      </div>
    </div>
  );
}
