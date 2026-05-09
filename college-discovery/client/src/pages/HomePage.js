import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collegeAPI } from '../services/api';

export default function HomePage() {
  const [colleges, setColleges] = useState([]);
  const [selectedColleges, setSelectedColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ location: '', feeRange: [0, 100000] });

  useEffect(() => {
    fetchColleges();
  }, []);

  const fetchColleges = async () => {
    try {
      const response = await collegeAPI.getAllColleges();
      setColleges(response.data || []);
    } catch (err) {
      console.error('Failed to fetch colleges:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSelectCollege = (collegeId) => {
    if (selectedColleges.includes(collegeId)) {
      setSelectedColleges(selectedColleges.filter(id => id !== collegeId));
    } else if (selectedColleges.length < 3) {
      setSelectedColleges([...selectedColleges, collegeId]);
    } else {
      alert('You can select up to 3 colleges for comparison');
    }
  };

  const filteredColleges = colleges.filter(college => {
    const matchesSearch = college.name.toLowerCase().includes(search.toLowerCase());
    const matchesLocation = !filters.location || college.location === filters.location;
    return matchesSearch && matchesLocation;
  });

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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Browse Colleges</h1>
          <p className="text-gray-600 text-lg">Select up to 3 colleges to compare</p>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Search Colleges</label>
              <input
                type="text"
                placeholder="Search by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Location</label>
              <select
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Locations</option>
                {[...new Set(colleges.map(c => c.location))].map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => setSelectedColleges([])}
                className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg transition font-semibold"
              >
                Clear Selection
              </button>
            </div>
          </div>

          {/* Selected Colleges Info */}
          {selectedColleges.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-800 font-semibold mb-2">
                Selected: {selectedColleges.length} / 3
              </p>
              <Link
                to={`/comparison?colleges=${selectedColleges.join(',')}`}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition font-semibold"
              >
                Compare Selected Colleges
              </Link>
            </div>
          )}
        </div>

        {/* Colleges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredColleges.length === 0 ? (
            <div className="col-span-3 bg-white rounded-lg shadow-lg p-8 text-center">
              <p className="text-gray-600 text-lg">No colleges found</p>
            </div>
          ) : (
            filteredColleges.map(college => (
              <div key={college._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                {/* Card Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4">
                  <h3 className="text-lg font-bold">{college.name}</h3>
                  <p className="text-sm opacity-90">📍 {college.location}</p>
                </div>

                {/* Card Body */}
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
                      onClick={() => toggleSelectCollege(college._id)}
                      className={`flex-1 px-4 py-2 rounded-lg transition font-semibold ${
                        selectedColleges.includes(college._id)
                          ? 'bg-green-600 hover:bg-green-700 text-white'
                          : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                      }`}
                    >
                      {selectedColleges.includes(college._id) ? '✓ Selected' : 'Select'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
