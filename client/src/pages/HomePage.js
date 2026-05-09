import React, { useState, useEffect } from 'react';
import { collegeAPI, userAPI } from '../utils/api';
import CollegeCard from '../components/CollegeCard';

const HomePage = ({ user }) => {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [locations, setLocations] = useState([]);
  const [savedColleges, setSavedColleges] = useState([]);
  const [selectedColleges, setSelectedColleges] = useState([]);

  const LIMIT = 6;

  useEffect(() => {
    fetchLocations();
    if (user) fetchSavedColleges();
  }, [user]);

  useEffect(() => {
    fetchColleges();
  }, [page, search, location]);

  const fetchLocations = async () => {
    try {
      const res = await collegeAPI.getLocations();
      setLocations(res.data);
    } catch (err) {
      console.error('Error fetching locations:', err);
    }
  };

  const fetchColleges = async () => {
    setLoading(true);
    try {
      const res = await collegeAPI.getColleges({
        page,
        limit: LIMIT,
        search: search || undefined,
        location: location || undefined,
      });
      setColleges(res.data.data);
      setTotal(res.data.total);
      setError('');
    } catch (err) {
      setError('Failed to fetch colleges');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSavedColleges = async () => {
    try {
      const res = await userAPI.getSavedColleges();
      setSavedColleges(res.data.map(c => c._id || c.collegeId));
    } catch (err) {
      console.error('Error fetching saved colleges:', err);
    }
  };

  const handleSaveCollege = async (collegeId) => {
    if (!user) {
      alert('Please login to save colleges');
      return;
    }

    try {
      if (savedColleges.includes(collegeId)) {
        await userAPI.removeCollege(collegeId);
        setSavedColleges(savedColleges.filter(id => id !== collegeId));
      } else {
        await userAPI.saveCollege(collegeId);
        setSavedColleges([...savedColleges, collegeId]);
      }
    } catch (err) {
      alert('Error saving college');
      console.error('Error:', err);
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

  const handleCompare = async () => {
    if (selectedColleges.length < 2) {
      alert('Select at least 2 colleges to compare');
      return;
    }

    try {
      const res = await userAPI.createComparison({ collegeIds: selectedColleges });
      alert('Comparison saved!');
      setSelectedColleges([]);
      window.location.href = `/comparison/${res.data.data._id}`;
    } catch (err) {
      alert('Error creating comparison');
      console.error('Error:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Find Your College</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Search by College Name</label>
              <input
                type="text"
                placeholder="Enter college name..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Filter by Location</label>
              <select
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setPage(1);
                }}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="">All Locations</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Selected for Comparison</label>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold">{selectedColleges.length}/3</span>
                {selectedColleges.length >= 2 && (
                  <button
                    onClick={handleCompare}
                    className="flex-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Compare Now
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-8">{error}</div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Loading colleges...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {colleges.map((college) => (
                <div key={college._id} className="relative">
                  {user && (
                    <input
                      type="checkbox"
                      checked={selectedColleges.includes(college._id)}
                      onChange={() => toggleSelectCollege(college._id)}
                      className="absolute top-4 right-4 w-5 h-5 cursor-pointer z-10"
                    />
                  )}
                  <CollegeCard
                    college={college}
                    onSave={handleSaveCollege}
                    isSaved={savedColleges.includes(college._id)}
                  />
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center space-x-4">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-indigo-600 text-white rounded disabled:bg-gray-400"
              >
                Previous
              </button>
              <span className="text-lg font-semibold">
                Page {page} of {Math.ceil(total / LIMIT)}
              </span>
              <button
                onClick={() => setPage(page + 1)}
                disabled={page >= Math.ceil(total / LIMIT)}
                className="px-4 py-2 bg-indigo-600 text-white rounded disabled:bg-gray-400"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default HomePage;
