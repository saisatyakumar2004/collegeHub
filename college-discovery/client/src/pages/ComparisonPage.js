import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';

export default function ComparisonPage() {
  const { comparisonId } = useParams();
  const navigate = useNavigate();
  const [comparison, setComparison] = useState(null);
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (comparisonId) {
      fetchComparison();
    } else {
      setLoading(false);
    }
  }, [comparisonId]);

  const fetchComparison = async () => {
    try {
      setLoading(true);
      const data = await userAPI.getComparison(comparisonId);
      setComparison(data);
      setColleges(data.colleges || []);
    } catch (error) {
      console.error('Error fetching comparison:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Delete this comparison?')) {
      try {
        await userAPI.deleteComparison(comparisonId);
        navigate('/');
      } catch (error) {
        console.error('Error deleting comparison:', error);
      }
    }
  };

  const comparisonData = [
    { label: 'Location', key: 'location', icon: '📍' },
    { label: 'Annual Fees', key: 'fees', icon: '💰', render: (v) => `₹${v.toLocaleString('en-IN')}` },
    { label: 'Establishment Year', key: 'year', icon: '📅' },
    { label: 'Placement %', key: 'placementPercentage', icon: '📊', highlight: true },
    { label: 'Rating', key: 'rating', icon: '⭐', highlight: true },
    { label: 'Number of Courses', key: 'numberOfCourses', icon: '📚' },
  ];

  const calculateQuickInsights = () => {
    if (!colleges || colleges.length === 0) return null;

    return {
      mostAffordable: colleges.reduce((prev, current) =>
        (prev.fees < current.fees) ? prev : current
      ),
      bestPlacements: colleges.reduce((prev, current) =>
        (prev.placementPercentage > current.placementPercentage) ? prev : current
      ),
      highestRated: colleges.reduce((prev, current) =>
        (prev.rating > current.rating) ? prev : current
      ),
      averageFee: Math.round(
        colleges.reduce((sum, college) => sum + college.fees, 0) / colleges.length
      ),
    };
  };

  const insights = calculateQuickInsights();

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-4xl font-bold text-gray-800">College Comparison</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
          >
            ← Back to Home
          </button>
        </div>

        {colleges.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-gray-600 text-lg">No colleges selected for comparison</p>
            <button
              onClick={() => navigate('/')}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
            >
              Select Colleges
            </button>
          </div>
        ) : (
          <>
            {/* Comparison Table */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
              <h2 className="text-2xl font-bold mb-6 p-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                Comparison Table
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-100 border-b-2 border-gray-300">
                      <th className="px-6 py-3 text-left font-semibold text-gray-700">Metric</th>
                      {colleges.map((college) => (
                        <th key={college._id} className="px-6 py-3 text-left font-semibold text-gray-700">
                          {college.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((metric, index) => (
                      <tr
                        key={metric.key}
                        className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
                      >
                        <td className="px-6 py-4 font-semibold text-gray-700">
                          {metric.icon} {metric.label}
                        </td>
                        {colleges.map((college) => (
                          <td
                            key={college._id}
                            className={`px-6 py-4 ${
                              metric.highlight ? 'font-bold text-blue-600' : 'text-gray-600'
                            }`}
                          >
                            {metric.render
                              ? metric.render(college[metric.key])
                              : college[metric.key]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Detailed College Cards */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Detailed View</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {colleges.map((college) => (
                  <div
                    key={college._id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
                  >
                    {/* Card Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4">
                      <h3 className="text-xl font-bold">{college.name}</h3>
                      <p className="text-sm opacity-90">{college.location}</p>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 space-y-4">
                      {/* Fees */}
                      <div>
                        <p className="text-gray-600 text-sm font-semibold">Annual Fees</p>
                        <p className="text-2xl font-bold text-blue-600">
                          ₹{college.fees.toLocaleString('en-IN')}
                        </p>
                      </div>

                      {/* Placements */}
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <p className="text-gray-600 text-sm font-semibold">Placement Rate</p>
                          <span className="text-lg font-bold text-green-600">
                            {college.placementPercentage}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div
                            className="bg-green-600 h-2.5 rounded-full"
                            style={{ width: `${college.placementPercentage}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Rating */}
                      <div>
                        <p className="text-gray-600 text-sm font-semibold">Rating</p>
                        <p className="text-xl font-bold">
                          ⭐ {college.rating} / 5
                        </p>
                      </div>

                      {/* Establishment */}
                      <div>
                        <p className="text-gray-600 text-sm font-semibold">Established</p>
                        <p className="text-lg font-bold text-gray-800">{college.year}</p>
                      </div>

                      {/* Courses */}
                      <div>
                        <p className="text-gray-600 text-sm font-semibold mb-2">
                          Courses ({college.numberOfCourses})
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {college.coursesOffered?.slice(0, 3).map((course, idx) => (
                            <span
                              key={idx}
                              className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
                            >
                              {course}
                            </span>
                          ))}
                          {college.coursesOffered?.length > 3 && (
                            <span className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-full">
                              +{college.coursesOffered.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Insights */}
            {insights && (
              <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Quick Insights</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border-l-4 border-green-600">
                    <p className="text-gray-600 text-sm font-semibold">Most Affordable</p>
                    <p className="text-xl font-bold text-green-600">{insights.mostAffordable.name}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      ₹{insights.mostAffordable.fees.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-600">
                    <p className="text-gray-600 text-sm font-semibold">Best Placements</p>
                    <p className="text-xl font-bold text-blue-600">{insights.bestPlacements.name}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {insights.bestPlacements.placementPercentage}% placement
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-lg border-l-4 border-yellow-600">
                    <p className="text-gray-600 text-sm font-semibold">Highest Rated</p>
                    <p className="text-xl font-bold text-yellow-600">{insights.highestRated.name}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      ⭐ {insights.highestRated.rating} / 5
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border-l-4 border-purple-600">
                    <p className="text-gray-600 text-sm font-semibold">Average Fees</p>
                    <p className="text-xl font-bold text-purple-600">
                      ₹{insights.averageFee.toLocaleString('en-IN')}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">across all colleges</p>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {comparisonId && (
              <div className="flex gap-4 justify-end">
                <button
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition"
                >
                  Delete Comparison
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
