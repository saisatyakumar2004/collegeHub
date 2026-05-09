import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../utils/api';
import CollegeCard from '../components/CollegeCard';

const SavedCollegesPage = ({ user }) => {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchSavedColleges();
  }, [user]);

  const fetchSavedColleges = async () => {
    try {
      const res = await userAPI.getSavedColleges();
      setColleges(res.data);
    } catch (err) {
      console.error('Error fetching saved colleges:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (collegeId) => {
    try {
      await userAPI.removeCollege(collegeId);
      setColleges(colleges.filter(c => c.id !== collegeId));
    } catch (err) {
      alert('Error removing college');
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Saved Colleges</h1>

        {colleges.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 text-lg">No saved colleges yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {colleges.map((college) => (
              <div key={college._id} className="relative">
                <CollegeCard
                  college={college}
                  onSave={() => handleRemove(college._id)}
                  isSaved={true}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedCollegesPage;
