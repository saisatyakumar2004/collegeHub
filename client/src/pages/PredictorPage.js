// import React, { useState } from 'react';
// import axios from 'axios';
// import Navbar from '../components/Navbar';
// import CollegeCard from '../components/CollegeCard';

// const PredictorPage = ({ user }) => {
//   const [exam, setExam] = useState('');
//   const [rank, setRank] = useState('');
//   const [category, setCategory] = useState('General');
//   const [colleges, setColleges] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [searched, setSearched] = useState(false);

//   const exams = ['JEE Main', 'JEE Advanced', 'NEET', 'BITSAT', 'VITEEE'];
//   const categories = ['General', 'OBC', 'SC', 'ST'];

//   const handlePredict = async (e) => {
//     e.preventDefault();
//     if (!exam || !rank) {
//       setError('Please select exam and enter rank');
//       return;
//     }

//     setLoading(true);
//     setError('');
//     setSearched(true);

//     try {
//       const response = await axios.post('http://localhost:5000/api/predictor/predict', {
//         exam,
//         rank: parseInt(rank),
//         category,
//       });

//       setColleges(response.data.colleges || []);
//     } catch (err) {
//       setError(err.response?.data?.message || 'Error fetching colleges');
//       setColleges([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <Navbar />
//       <div className="min-h-screen bg-gray-50 py-8">
//         <div className="max-w-6xl mx-auto px-4">
//           <h1 className="text-4xl font-bold mb-8 text-center">College Predictor</h1>

//           {/* Predictor Form */}
//           <div className="bg-white rounded-lg shadow-md p-8 mb-8">
//             <form onSubmit={handlePredict} className="grid grid-cols-1 md:grid-cols-4 gap-4">
//               <div>
//                 <label className="block text-sm font-medium mb-2">Select Exam</label>
//                 <select
//                   value={exam}
//                   onChange={(e) => setExam(e.target.value)}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600"
//                 >
//                   <option value="">Choose Exam</option>
//                   {exams.map((e) => (
//                     <option key={e} value={e}>
//                       {e}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium mb-2">Enter Your Rank</label>
//                 <input
//                   type="number"
//                   value={rank}
//                   onChange={(e) => setRank(e.target.value)}
//                   placeholder="e.g. 5000"
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium mb-2">Category</label>
//                 <select
//                   value={category}
//                   onChange={(e) => setCategory(e.target.value)}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600"
//                 >
//                   {categories.map((c) => (
//                     <option key={c} value={c}>
//                       {c}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="flex items-end">
//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
//                 >
//                   {loading ? 'Predicting...' : 'Predict Colleges'}
//                 </button>
//               </div>
//             </form>
//           </div>

//           {/* Error Message */}
//           {error && (
//             <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-8">
//               {error}
//             </div>
//           )}

//           {/* Results */}
//           {searched && (
//             <div>
//               {loading ? (
//                 <div className="text-center py-12">
//                   <p className="text-xl text-gray-600">Loading colleges...</p>
//                 </div>
//               ) : colleges.length > 0 ? (
//                 <>
//                   <h2 className="text-2xl font-bold mb-6">
//                     Predicted Colleges for {exam} - Rank {rank}
//                   </h2>
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                     {colleges.map((college) => (
//                       <CollegeCard key={college._id} college={college} />
//                     ))}
//                   </div>
//                 </>
//               ) : (
//                 <div className="bg-yellow-100 text-yellow-700 p-4 rounded-lg text-center">
//                   <p>No colleges found for the selected exam and rank combination.</p>
//                   <p className="text-sm mt-2">Try a different rank or exam.</p>
//                 </div>
//               )}
//             </div>
//           )}

//           {!searched && (
//             <div className="bg-blue-50 p-8 rounded-lg text-center">
//               <p className="text-lg text-gray-600">
//                 Enter your exam and rank to get a list of colleges where you can get admission.
//               </p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PredictorPage;

import React, { useState } from 'react';
import axios from 'axios';
import CollegeCard from '../components/CollegeCard';

const PredictorPage = () => {
  const [exam, setExam] = useState('');
  const [rank, setRank] = useState('');
  const [category, setCategory] = useState('General');
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const exams = ['JEE Main', 'JEE Advanced', 'NEET', 'BITSAT', 'VITEEE'];
  const categories = ['General', 'OBC', 'SC', 'ST'];

  const handlePredict = async (e) => {
    e.preventDefault();

    if (!exam || !rank) {
      setError('Please select exam and enter rank');
      return;
    }

    setLoading(true);
    setError('');
    setSearched(true);

    try {
      const response = await axios.post(
        'http://localhost:5000/api/predictor/predict',
        {
          exam,
          rank: parseInt(rank),
          category,
        }
      );

      setColleges(response.data.colleges || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching colleges');
      setColleges([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-100">

      {/* Hero Section */}
      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">

          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Find Your Perfect
            <span className="text-indigo-600"> College</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Predict colleges based on your entrance exam rank and category
            using intelligent admission analysis.
          </p>

        </div>
      </div>

      {/* Predictor Card */}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <div className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 border border-gray-200">

          <form
            onSubmit={handlePredict}
            className="grid grid-cols-1 md:grid-cols-4 gap-6"
          >

            {/* Exam */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Select Exam
              </label>

              <select
                value={exam}
                onChange={(e) => setExam(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              >
                <option value="">Choose Exam</option>

                {exams.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </div>

            {/* Rank */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Enter Rank
              </label>

              <input
                type="number"
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                placeholder="e.g. 5000"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Button */}
            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-lg transition duration-300 disabled:opacity-50"
              >
                {loading ? 'Predicting...' : 'Predict Colleges'}
              </button>
            </div>

          </form>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="max-w-4xl mx-auto px-4 mb-6">
          <div className="bg-red-100 border border-red-300 text-red-700 px-5 py-4 rounded-2xl">
            {error}
          </div>
        </div>
      )}

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 pb-20">

        {searched && (
          <>
            {loading ? (
              <div className="text-center py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto"></div>

                <p className="mt-6 text-lg text-gray-600">
                  Analyzing colleges...
                </p>
              </div>
            ) : colleges.length > 0 ? (
              <>
                <div className="mb-10 text-center">
                  <h2 className="text-3xl font-bold text-gray-900">
                    Predicted Colleges
                  </h2>

                  <p className="text-gray-600 mt-2">
                    Based on {exam} rank {rank}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                  {colleges.map((college) => (
                    <CollegeCard key={college._id} college={college} />
                  ))}
                </div>
              </>
            ) : (
              <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 p-6 rounded-2xl text-center">
                <p className="text-lg font-semibold">
                  No colleges found
                </p>

                <p className="mt-2">
                  Try changing exam, rank, or category.
                </p>
              </div>
            )}
          </>
        )}

        {!searched && (
          <div className="text-center py-20">
            <div className="bg-white shadow-xl rounded-3xl p-10 max-w-3xl mx-auto">

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Start Your Prediction
              </h3>

              <p className="text-gray-600 text-lg">
                Enter your entrance exam details to discover colleges
                where you have strong admission chances.
              </p>

            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PredictorPage;