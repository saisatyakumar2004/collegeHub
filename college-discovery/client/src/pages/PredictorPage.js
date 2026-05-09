import React, { useState } from 'react';
import { predictorAPI } from '../services/api';

export default function PredictorPage() {
  const [formData, setFormData] = useState({
    examType: 'JEE Main',
    rank: '',
    state: '',
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const examTypes = ['JEE Main', 'JEE Advanced', 'NEET', 'BITSAT', 'VITEEE'];
  const states = [
    'Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Telangana',
    'Uttar Pradesh', 'Gujarat', 'West Bengal', 'Punjab', 'Other'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    if (!formData.rank) {
      setError('Please enter your rank');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await predictorAPI.predictColleges(formData);
      setResults(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to predict colleges');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">College Predictor</h1>

        {/* Prediction Form */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Predict Your Colleges</h2>
          <p className="text-gray-600 mb-6">Enter your exam details to get college predictions</p>

          <form onSubmit={handlePredict} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Exam Type */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Exam Type</label>
                <select
                  name="examType"
                  value={formData.examType}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {examTypes.map(exam => (
                    <option key={exam} value={exam}>{exam}</option>
                  ))}
                </select>
              </div>

              {/* Rank */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Your Rank</label>
                <input
                  type="number"
                  name="rank"
                  value={formData.rank}
                  onChange={handleChange}
                  placeholder="e.g., 5000"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* State */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">State</label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select State</option>
                  {states.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition"
            >
              {loading ? 'Predicting...' : 'Predict Colleges'}
            </button>
          </form>
        </div>

        {/* Results */}
        {results && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Predicted Colleges</h2>
            {results.colleges && results.colleges.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.colleges.map((college) => (
                  <div key={college._id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                    <h3 className="text-xl font-bold text-blue-600 mb-2">{college.name}</h3>
                    <p className="text-gray-600 mb-4">📍 {college.location}</p>
                    
                    <div className="space-y-3">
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
                      <div className="flex justify-between">
                        <span className="text-gray-600">Courses:</span>
                        <span className="font-semibold">{college.numberOfCourses}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
                No colleges found for your rank and state combination.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
