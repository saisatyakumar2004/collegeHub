import React from 'react';
import { Link } from 'react-router-dom';

const CollegeTable = ({ colleges }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-indigo-600 text-white">
          <tr>
            <th className="border border-gray-300 px-4 py-3 text-left">College Name</th>
            <th className="border border-gray-300 px-4 py-3 text-left">Location</th>
            <th className="border border-gray-300 px-4 py-3 text-center">Fees</th>
            <th className="border border-gray-300 px-4 py-3 text-center">Rating</th>
            <th className="border border-gray-300 px-4 py-3 text-center">Placement %</th>
            <th className="border border-gray-300 px-4 py-3 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {colleges.map((college) => (
            <tr key={college._id} className="hover:bg-gray-100">
              <td className="border border-gray-300 px-4 py-3 font-semibold">{college.name}</td>
              <td className="border border-gray-300 px-4 py-3">{college.location}</td>
              <td className="border border-gray-300 px-4 py-3 text-center">₹{(college.fees / 100000).toFixed(1)}L</td>
              <td className="border border-gray-300 px-4 py-3 text-center">⭐ {college.rating}</td>
              <td className="border border-gray-300 px-4 py-3 text-center">{college.placement_percentage}%</td>
              <td className="border border-gray-300 px-4 py-3 text-center">
                <Link
                  to={`/college/${college._id}`}
                  className="text-blue-600 font-semibold hover:underline"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CollegeTable;
