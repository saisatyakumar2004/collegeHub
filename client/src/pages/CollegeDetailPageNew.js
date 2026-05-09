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
              <p className="text-xl text-gray-600 mb-4">📍 {college.location}</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-yellow-500">{college.rating || 4.5}⭐</div>
              <p className="text-gray-500">Established {college.establishedYear}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded">
              <p className="text-gray-600 text-sm">Annual Fees</p>
              <p className="text-2xl font-bold">₹{college.fees?.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-green-50 p-4 rounded">
              <p className="text-gray-600 text-sm">Placement %</p>
              <p className="text-2xl font-bold">{college.placementPercentage}%</p>
            </div>
            <div className="bg-purple-50 p-4 rounded">
              <p className="text-gray-600 text-sm">Rating</p>
              <p className="text-2xl font-bold">{college.rating || 4.5}/5</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="flex border-b bg-gray-100">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 py-4 px-6 text-center font-semibold transition ${
                activeTab === 'overview'
                  ? 'border-b-2 border-blue-600 text-blue-600 bg-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              📋 Overview
            </button>
            <button
              onClick={() => setActiveTab('courses')}
              className={`flex-1 py-4 px-6 text-center font-semibold transition ${
                activeTab === 'courses'
                  ? 'border-b-2 border-blue-600 text-blue-600 bg-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              📚 Courses
            </button>
            <button
              onClick={() => setActiveTab('placements')}
              className={`flex-1 py-4 px-6 text-center font-semibold transition ${
                activeTab === 'placements'
                  ? 'border-b-2 border-blue-600 text-blue-600 bg-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              💼 Placements
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`flex-1 py-4 px-6 text-center font-semibold transition ${
                activeTab === 'reviews'
                  ? 'border-b-2 border-blue-600 text-blue-600 bg-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              ⭐ Reviews
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'overview' && (
              <div>
                <h2 className="text-2xl font-bold mb-4">About the College</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {college.description || 'A premier institution dedicated to academic excellence and holistic development of students. Known for innovative teaching methods and industry partnerships.'}
                </p>
                <div className="grid grid-cols-2 gap-6 mt-8">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-gray-600 font-semibold text-sm">ESTABLISHED</p>
                    <p className="text-lg font-bold text-blue-600 mt-2">{college.establishedYear}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <p className="text-gray-600 font-semibold text-sm">ANNUAL FEES</p>
                    <p className="text-lg font-bold text-green-600 mt-2">₹{college.fees?.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <p className="text-gray-600 font-semibold text-sm">PLACEMENT RATE</p>
                    <p className="text-lg font-bold text-purple-600 mt-2">{college.placementPercentage}%</p>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <p className="text-gray-600 font-semibold text-sm">RATING</p>
                    <p className="text-lg font-bold text-yellow-600 mt-2">{college.rating || 4.5}/5 ⭐</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Programs & Courses</h2>
                {college.courses && college.courses.length > 0 ? (
                  <div className="grid grid-cols-2 gap-4">
                    {college.courses.map((course, idx) => (
                      <div key={idx} className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-600">
                        <p className="font-semibold text-gray-800">✓ {course}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600 bg-gray-50 p-4 rounded">No specific courses listed</p>
                )}
              </div>
            )}

            {activeTab === 'placements' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Placement Statistics</h2>
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-lg border border-green-200">
                    <p className="text-gray-600 font-semibold mb-4">Overall Placement Rate</p>
                    <div className="flex items-center">
                      <div className="flex-1 bg-gray-300 rounded-full h-6 mr-6">
                        <div
                          className="bg-gradient-to-r from-green-400 to-green-600 h-6 rounded-full flex items-center justify-center text-white font-bold text-sm"
                          style={{ width: `${college.placementPercentage}%` }}
                        >
                          {college.placementPercentage > 20 ? `${college.placementPercentage}%` : ''}
                        </div>
                      </div>
                      <p className="text-3xl font-bold text-green-600">{college.placementPercentage}%</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200">
                    <p className="text-gray-600 font-semibold mb-4">Average Salary Range (CTC)</p>
                    <p className="text-3xl font-bold text-blue-600">
                      ₹{Math.floor(college.fees * 0.8).toLocaleString('en-IN')} - ₹{Math.floor(college.fees * 1.5).toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-6 rounded-lg border border-indigo-200">
                    <p className="text-gray-600 font-semibold mb-4">Top Recruiting Companies</p>
                    <div className="flex flex-wrap gap-3">
                      {['Microsoft', 'Google', 'Amazon', 'TCS', 'Infosys', 'Accenture'].map((company, idx) => (
                        <span key={idx} className="bg-indigo-200 text-indigo-800 px-4 py-2 rounded-full font-semibold">
                          {company}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Student Reviews</h2>
                <div className="space-y-4">
                  {mockReviews.map((review, idx) => (
                    <div key={idx} className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:shadow-md transition">
                      <div className="flex justify-between items-start mb-3">
                        <p className="font-semibold text-gray-800">{review.author}</p>
                        <p className="text-yellow-500 text-lg">{'⭐'.repeat(review.rating)}</p>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-8 flex gap-4">
          <button
            onClick={handleSave}
            className={`flex-1 py-4 rounded-lg text-white font-bold text-lg transition transform hover:scale-105 ${
              isSaved ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {isSaved ? '❤️ Saved to Wishlist' : '🤍 Save to Wishlist'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CollegeDetailPage;
