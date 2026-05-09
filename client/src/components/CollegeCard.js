import React from 'react';
import { Link } from 'react-router-dom';

const CollegeCard = ({ college, onSave, isSaved }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <Link to={`/college/${college._id}`} className="text-xl font-bold text-indigo-600 hover:underline">
            {college.name}
          </Link>
          <p className="text-gray-600 text-sm">{college.location}</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-yellow-500 font-bold">⭐ {college.rating}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm mb-4">
        <div>
          <p className="text-gray-600">Fees</p>
          <p className="font-semibold">₹{(college.fees / 100000).toFixed(1)}L</p>
        </div>
        <div>
          <p className="text-gray-600">Placement</p>
          <p className="font-semibold">{college.placement_percentage}%</p>
        </div>
      </div>

      <p className="text-gray-700 text-sm mb-4 line-clamp-2">{college.description}</p>

      <div className="flex space-x-3">
        <Link
          to={`/college/${college._id}`}
          className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded text-center hover:bg-indigo-700"
        >
          View Details
        </Link>
        {onSave && (
          <button
            onClick={() => onSave(college._id)}
            className={`px-4 py-2 rounded font-semibold ${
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
  );
};

export default CollegeCard;
