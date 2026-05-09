// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { userAPI, collegeAPI } from '../utils/api';

// const ComparisonPage = ({ user }) => {
//   const { comparisonId } = useParams();
//   const navigate = useNavigate();
//   const [comparison, setComparison] = useState(null);
//   const [colleges, setColleges] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!user) {
//       navigate('/login');
//       return;
//     }
//     if (comparisonId) {
//       fetchComparison();
//     } else {
//       setLoading(false);
//     }
//   }, [user, comparisonId]);

//   const fetchComparison = async () => {
//     try {
//       const res = await userAPI.getComparison(comparisonId);
//       setComparison(res.data.comparison);
//       setColleges(res.data.colleges || res.data);
//     } catch (err) {
//       console.error('Error fetching comparison:', err);
//       alert('Comparison not found');
//       navigate('/');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (!user) {
//       navigate('/login');
//       return;
//     }
//     if (comparisonId) {
//       const fetchComparison = async () => {
//         try {
//           const res = await userAPI.getComparison(comparisonId);
//           setComparison(res.data.comparison);
//           setColleges(res.data.colleges || res.data);
//         } catch (err) {
//           console.error('Error fetching comparison:', err);
//           alert('Comparison not found');
//           navigate('/');
//         } finally {
//           setLoading(false);
//         }
//       };
//       fetchComparison();
//     } else {
//       setLoading(false);
//     }
//   }, [user, comparisonId, navigate]);

//   const handleDelete = async () => {
//     if (window.confirm('Delete this comparison?')) {
//       try {
//         await userAPI.deleteComparison(comparisonId);
//         navigate('/comparisons');
//       } catch (err) {
//         alert('Error deleting comparison');
//       }
//     }
//   };

//   const handleSaveComparison = async () => {
//     if (!comparison && colleges.length > 0) {
//       try {
//         const collegeIds = colleges.map(c => c._id || c.id);
//         const res = await userAPI.createComparison('Quick Comparison', collegeIds);
//         alert('Comparison saved successfully!');
//         navigate(`/comparison/${res.data._id}`);
//       } catch (err) {
//         alert('Error saving comparison');
//       }
//     }
//   };

//   if (loading) return <div className="text-center py-12 text-xl">Loading comparison...</div>;
//   if (!colleges || colleges.length === 0) return <div className="text-center py-12 text-xl">No colleges to compare</div>;

//   // Data for comparison table
//   const comparisonData = [
//     {
//       label: 'Location',
//       key: 'location',
//       icon: '📍',
//       render: (value) => value,
//     },
//     {
//       label: 'Annual Fees',
//       key: 'fees',
//       icon: '💰',
//       render: (value) => `₹${value?.toLocaleString('en-IN')}`,
//     },
//     {
//       label: 'Establishment Year',
//       key: 'establishedYear',
//       icon: '📅',
//       render: (value) => value,
//     },
//     {
//       label: 'Placement %',
//       key: 'placementPercentage',
//       icon: '📊',
//       render: (value) => `${value}%`,
//       highlight: true,
//     },
//     {
//       label: 'Rating',
//       key: 'rating',
//       icon: '⭐',
//       render: (value) => `${value || 4.5}/5`,
//       highlight: true,
//     },
//     {
//       label: 'Number of Courses',
//       key: 'courses',
//       icon: '📚',
//       render: (value) => Array.isArray(value) ? value.length : 0,
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold mb-2">College Comparison</h1>
//           <p className="text-gray-600 text-lg">
//             {comparison ? `${comparison.name}` : 'Compare selected colleges'}
//           </p>
//         </div>

//         {/* Comparison Table */}
//         <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="bg-gradient-to-r from-blue-600 to-blue-700">
//                   <th className="px-6 py-4 text-left text-white font-bold">Comparison Metrics</th>
//                   {colleges.map((college, idx) => (
//                     <th key={idx} className="px-6 py-4 text-center text-white font-bold">
//                       <div className="text-lg">{college.name}</div>
//                       <div className="text-sm text-blue-100">{college.location}</div>
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 {comparisonData.map((metric, rowIdx) => (
//                   <tr
//                     key={rowIdx}
//                     className={`border-t ${
//                       rowIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
//                     } hover:bg-blue-50 transition`}
//                   >
//                     <td className="px-6 py-4 font-semibold text-gray-800">
//                       <span className="text-xl mr-2">{metric.icon}</span>
//                       {metric.label}
//                     </td>
//                     {colleges.map((college, colIdx) => (
//                       <td
//                         key={colIdx}
//                         className={`px-6 py-4 text-center font-semibold ${
//                           metric.highlight
//                             ? 'text-blue-600 bg-blue-50'
//                             : 'text-gray-700'
//                         }`}
//                       >
//                         {metric.render(college[metric.key])}
//                       </td>
//                     ))}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Detailed Breakdown */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           {colleges.map((college, idx) => (
//             <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
//               {/* Card Header */}
//               <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4 text-white">
//                 <h3 className="text-xl font-bold">{college.name}</h3>
//                 <p className="text-blue-100">📍 {college.location}</p>
//               </div>

//               {/* Card Content */}
//               <div className="p-6 space-y-4">
//                 <div className="border-b pb-4">
//                   <p className="text-gray-600 text-sm font-semibold">ANNUAL FEES</p>
//                   <p className="text-2xl font-bold text-blue-600">₹{college.fees?.toLocaleString('en-IN')}</p>
//                 </div>

//                 <div className="border-b pb-4">
//                   <p className="text-gray-600 text-sm font-semibold">PLACEMENT RATE</p>
//                   <div className="flex items-center mt-2">
//                     <div className="flex-1 bg-gray-200 rounded-full h-3 mr-3">
//                       <div
//                         className="bg-green-500 h-3 rounded-full"
//                         style={{ width: `${college.placementPercentage}%` }}
//                       ></div>
//                     </div>
//                     <p className="font-bold text-green-600">{college.placementPercentage}%</p>
//                   </div>
//                 </div>

//                 <div className="border-b pb-4">
//                   <p className="text-gray-600 text-sm font-semibold">RATING</p>
//                   <p className="text-2xl font-bold text-yellow-500">{college.rating || 4.5}⭐</p>
//                 </div>

//                 <div className="border-b pb-4">
//                   <p className="text-gray-600 text-sm font-semibold">ESTABLISHED</p>
//                   <p className="text-lg font-bold text-gray-800">{college.establishedYear}</p>
//                 </div>

//                 <div>
//                   <p className="text-gray-600 text-sm font-semibold mb-2">COURSES ({college.courses?.length || 0})</p>
//                   <div className="flex flex-wrap gap-2">
//                     {college.courses && college.courses.slice(0, 3).map((course, cidx) => (
//                       <span key={cidx} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold">
//                         {course}
//                       </span>
//                     ))}
//                     {college.courses && college.courses.length > 3 && (
//                       <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs font-semibold">
//                         +{college.courses.length - 3} more
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* Card Footer */}
//               <div className="bg-gray-50 px-6 py-4">
//                 <button
//                   onClick={() => navigate(`/college/${college._id || college.id}`)}
//                   className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition"
//                 >
//                   View Details
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Key Insights */}
//         <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg shadow-md p-8 mb-8 border border-purple-200">
//           <h2 className="text-2xl font-bold mb-6 text-purple-900">📊 Quick Insights</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="bg-white p-4 rounded-lg">
//               <p className="text-gray-600 font-semibold">Most Affordable</p>
//               <p className="text-xl font-bold text-blue-600 mt-2">
//                 {colleges.reduce((min, c) => c.fees < min.fees ? c : min).name}
//               </p>
//               <p className="text-gray-500 mt-1">
//                 ₹{Math.min(...colleges.map(c => c.fees)).toLocaleString('en-IN')}
//               </p>
//             </div>

//             <div className="bg-white p-4 rounded-lg">
//               <p className="text-gray-600 font-semibold">Best Placements</p>
//               <p className="text-xl font-bold text-green-600 mt-2">
//                 {colleges.reduce((max, c) => c.placementPercentage > max.placementPercentage ? c : max).name}
//               </p>
//               <p className="text-gray-500 mt-1">
//                 {Math.max(...colleges.map(c => c.placementPercentage))}% placement rate
//               </p>
//             </div>

//             <div className="bg-white p-4 rounded-lg">
//               <p className="text-gray-600 font-semibold">Highest Rated</p>
//               <p className="text-xl font-bold text-yellow-600 mt-2">
//                 {colleges.reduce((max, c) => (c.rating || 0) > (max.rating || 0) ? c : max).name}
//               </p>
//               <p className="text-gray-500 mt-1">
//                 {Math.max(...colleges.map(c => c.rating || 0))}/5 rating
//               </p>
//             </div>

//             <div className="bg-white p-4 rounded-lg">
//               <p className="text-gray-600 font-semibold">Average Fee</p>
//               <p className="text-xl font-bold text-indigo-600 mt-2">
//                 ₹{Math.floor(colleges.reduce((sum, c) => sum + c.fees, 0) / colleges.length).toLocaleString('en-IN')}
//               </p>
//               <p className="text-gray-500 mt-1">Across {colleges.length} colleges</p>
//             </div>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex gap-4">
//           {!comparison && (
//             <button
//               onClick={handleSaveComparison}
//               className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition transform hover:scale-105"
//             >
//               💾 Save This Comparison
//             </button>
//           )}
//           {comparison && (
//             <button
//               onClick={handleDelete}
//               className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition"
//             >
//               🗑️ Delete Comparison
//             </button>
//           )}
//           <button
//             onClick={() => navigate('/')}
//             className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition"
//           >
//             ← Back to Home
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ComparisonPage;nt-bold mb-6">Comparison Table</h2>
//           <CollegeTable colleges={colleges} />

//           <h2 className="text-2xl font-bold mt-8 mb-4">Detailed Comparison</h2>
//           <div className="space-y-6">
//             <div className="bg-gray-50 rounded-lg p-6">
//               <h3 className="text-lg font-bold mb-4">Annual Fees</h3>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 {colleges.map((college) => (
//                   <div key={college.id} className="bg-white p-4 rounded-lg border-2 border-indigo-200">
//                     <p className="font-semibold mb-2">{college.name}</p>
//                     <p className="text-2xl font-bold text-indigo-600">₹{(college.fees / 100000).toFixed(1)}L</p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="bg-gray-50 rounded-lg p-6">
//               <h3 className="text-lg font-bold mb-4">Placement Success Rate</h3>
//               <div className="space-y-4">
//                 {colleges.map((college) => (
//                   <div key={college.id}>
//                     <p className="font-semibold mb-2">{college.name}</p>
//                     <div className="w-full bg-gray-200 rounded-full h-4">
//                       <div
//                         className="bg-green-600 h-4 rounded-full"
//                         style={{ width: `${college.placement_percentage}%` }}
//                       ></div>
//                     </div>
//                     <p className="text-right font-bold">{college.placement_percentage}%</p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="bg-gray-50 rounded-lg p-6">
//               <h3 className="text-lg font-bold mb-4">Ratings</h3>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 {colleges.map((college) => (
//                   <div key={college.id} className="bg-white p-4 rounded-lg border-2 border-yellow-200 text-center">
//                     <p className="font-semibold mb-2">{college.name}</p>
//                     <p className="text-3xl font-bold text-yellow-500">⭐ {college.rating}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ComparisonPage;


import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { userAPI } from '../utils/api';

const ComparisonPage = ({ user }) => {
  const { comparisonId } = useParams();
  const navigate = useNavigate();

  const [comparison, setComparison] = useState(null);
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (comparisonId) {
      fetchComparison();
    } else {
      setLoading(false);
    }
  }, [user, comparisonId, navigate]);

  const fetchComparison = async () => {
    try {
      const res = await userAPI.getComparison(comparisonId);

      setComparison(res.data.comparison || null);
      setColleges(res.data.colleges || []);
    } catch (err) {
      console.error('Error fetching comparison:', err);
      alert('Comparison not found');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this comparison?'
    );

    if (!confirmDelete) return;

    try {
      await userAPI.deleteComparison(comparisonId);
      alert('Comparison deleted successfully');
      navigate('/comparisons');
    } catch (err) {
      console.error(err);
      alert('Error deleting comparison');
    }
  };

  const handleSaveComparison = async () => {
    try {
      const collegeIds = colleges.map(
        (college) => college._id || college.id
      );

      const res = await userAPI.createComparison(
        'Quick Comparison',
        collegeIds
      );

      alert('Comparison saved successfully');

      navigate(`/comparison/${res.data._id}`);
    } catch (err) {
      console.error(err);
      alert('Error saving comparison');
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12 text-xl">
        Loading comparison...
      </div>
    );
  }

  if (!colleges || colleges.length === 0) {
    return (
      <div className="text-center py-12 text-xl">
        No colleges to compare
      </div>
    );
  }

  const comparisonData = [
    {
      label: 'Location',
      key: 'location',
      icon: '📍',
      render: (value) => value || 'N/A',
    },
    {
      label: 'Annual Fees',
      key: 'fees',
      icon: '💰',
      render: (value) =>
        value ? `₹${value.toLocaleString('en-IN')}` : 'N/A',
    },
    {
      label: 'Established Year',
      key: 'establishedYear',
      icon: '📅',
      render: (value) => value || 'N/A',
    },
    {
      label: 'Placement Percentage',
      key: 'placementPercentage',
      icon: '📊',
      render: (value) => `${value || 0}%`,
      highlight: true,
    },
    {
      label: 'Rating',
      key: 'rating',
      icon: '⭐',
      render: (value) => `${value || 4.5}/5`,
      highlight: true,
    },
    {
      label: 'Courses',
      key: 'courses',
      icon: '📚',
      render: (value) =>
        Array.isArray(value) ? value.length : 0,
    },
  ];

  const mostAffordable = colleges.reduce((min, college) =>
    college.fees < min.fees ? college : min
  );

  const bestPlacement = colleges.reduce((max, college) =>
    college.placementPercentage > max.placementPercentage
      ? college
      : max
  );

  const highestRated = colleges.reduce((max, college) =>
    (college.rating || 0) > (max.rating || 0)
      ? college
      : max
  );

  const averageFees = Math.floor(
    colleges.reduce((sum, college) => sum + (college.fees || 0), 0) /
      colleges.length
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            College Comparison
          </h1>

          <p className="text-gray-600 text-lg">
            {comparison
              ? comparison.name
              : 'Compare selected colleges'}
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-blue-600">
                  <th className="px-6 py-4 text-left text-white">
                    Metrics
                  </th>

                  {colleges.map((college, index) => (
                    <th
                      key={index}
                      className="px-6 py-4 text-center text-white"
                    >
                      <div className="font-bold text-lg">
                        {college.name}
                      </div>

                      <div className="text-sm">
                        {college.location}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {comparisonData.map((metric, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className={
                      rowIndex % 2 === 0
                        ? 'bg-white'
                        : 'bg-gray-100'
                    }
                  >
                    <td className="px-6 py-4 font-semibold">
                      <span className="mr-2">
                        {metric.icon}
                      </span>

                      {metric.label}
                    </td>

                    {colleges.map((college, colIndex) => (
                      <td
                        key={colIndex}
                        className={`px-6 py-4 text-center ${
                          metric.highlight
                            ? 'text-blue-600 font-bold'
                            : ''
                        }`}
                      >
                        {metric.render(college[metric.key])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* College Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {colleges.map((college, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="bg-blue-600 text-white p-4">
                <h2 className="text-xl font-bold">
                  {college.name}
                </h2>

                <p>{college.location}</p>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <p className="text-gray-500 text-sm">
                    Annual Fees
                  </p>

                  <p className="text-2xl font-bold text-blue-600">
                    ₹
                    {(college.fees || 0).toLocaleString('en-IN')}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">
                    Placement Percentage
                  </p>

                  <p className="text-xl font-bold text-green-600">
                    {college.placementPercentage || 0}%
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">
                    Rating
                  </p>

                  <p className="text-xl font-bold text-yellow-500">
                    ⭐ {college.rating || 4.5}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">
                    Established
                  </p>

                  <p className="text-lg font-bold">
                    {college.establishedYear || 'N/A'}
                  </p>
                </div>

                <button
                  onClick={() =>
                    navigate(
                      `/college/${college._id || college.id}`
                    )
                  }
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Insights */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">
            Quick Insights
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-gray-500">
                Most Affordable
              </p>

              <p className="text-xl font-bold text-blue-600">
                {mostAffordable.name}
              </p>
            </div>

            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-gray-500">
                Best Placements
              </p>

              <p className="text-xl font-bold text-green-600">
                {bestPlacement.name}
              </p>
            </div>

            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-gray-500">
                Highest Rated
              </p>

              <p className="text-xl font-bold text-yellow-600">
                {highestRated.name}
              </p>
            </div>

            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-gray-500">
                Average Fees
              </p>

              <p className="text-xl font-bold text-indigo-600">
                ₹{averageFees.toLocaleString('en-IN')}
              </p>
            </div>

          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">

          {!comparison && (
            <button
              onClick={handleSaveComparison}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold"
            >
              Save Comparison
            </button>
          )}

          {comparison && (
            <button
              onClick={handleDelete}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold"
            >
              Delete Comparison
            </button>
          )}

          <button
            onClick={() => navigate('/')}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg font-bold"
          >
            Back to Home
          </button>

        </div>

      </div>
    </div>
  );
};

export default ComparisonPage;

