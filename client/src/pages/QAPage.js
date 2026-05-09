// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import Navbar from '../components/Navbar';

// const QAPage = ({ user }) => {
//   const [questions, setQuestions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [showForm, setShowForm] = useState(false);
//   const [activeQuestion, setActiveQuestion] = useState(null);
//   const [selectedCategory, setSelectedCategory] = useState('');
//   const [searchTerm, setSearchTerm] = useState('');
//   const navigate = useNavigate();

//   // Form states
//   const [formData, setFormData] = useState({
//     title: '',
//     description: '',
//     category: 'General',
//   });
//   const [answerText, setAnswerText] = useState('');
//   const [answerLoading, setAnswerLoading] = useState(false);

//   const categories = ['General', 'College', 'Exam', 'Admission', 'Career'];

//   useEffect(() => {
//     fetchQuestions();
//   }, []);

//   const fetchQuestions = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get('http://localhost:5000/api/qa', {
//         params: {
//           category: selectedCategory,
//           search: searchTerm,
//         },
//       });
//       setQuestions(response.data);
//       setError('');
//     } catch (err) {
//       setError('Error fetching questions');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreateQuestion = async (e) => {
//     e.preventDefault();

//     if (!user) {
//       alert('Please login to ask a question');
//       navigate('/login');
//       return;
//     }

//     try {
//       const response = await axios.post(
//         'http://localhost:5000/api/qa',
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem('token')}`,
//           },
//         }
//       );

//       setQuestions([response.data, ...questions]);
//       setFormData({ title: '', description: '', category: 'General' });
//       setShowForm(false);
//       setError('');
//     } catch (err) {
//       setError(err.response?.data?.message || 'Error creating question');
//     }
//   };

//   const handleAddAnswer = async (questionId) => {
//     if (!user) {
//       alert('Please login to answer');
//       navigate('/login');
//       return;
//     }

//     if (!answerText.trim()) {
//       setError('Answer cannot be empty');
//       return;
//     }

//     try {
//       setAnswerLoading(true);
//       const response = await axios.post(
//         `http://localhost:5000/api/qa/${questionId}/answers`,
//         { content: answerText },
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem('token')}`,
//           },
//         }
//       );

//       setQuestions(questions.map((q) => (q._id === questionId ? response.data : q)));
//       setAnswerText('');
//       setActiveQuestion(null);
//       setError('');
//     } catch (err) {
//       setError(err.response?.data?.message || 'Error adding answer');
//     } finally {
//       setAnswerLoading(false);
//     }
//   };

//   const handleDeleteQuestion = async (questionId) => {
//     if (!window.confirm('Are you sure you want to delete this question?')) return;

//     try {
//       await axios.delete(`http://localhost:5000/api/qa/${questionId}`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       });

//       setQuestions(questions.filter((q) => q._id !== questionId));
//       setError('');
//     } catch (err) {
//       setError('Error deleting question');
//     }
//   };

//   const handleDeleteAnswer = async (questionId, answerId) => {
//     if (!window.confirm('Are you sure you want to delete this answer?')) return;

//     try {
//       const response = await axios.delete(
//         `http://localhost:5000/api/qa/${questionId}/answers/${answerId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem('token')}`,
//           },
//         }
//       );

//       setQuestions(questions.map((q) => (q._id === questionId ? response.data : q)));
//       setError('');
//     } catch (err) {
//       setError('Error deleting answer');
//     }
//   };

//   return (
//     <div>
//       <Navbar />
//       <div className="min-h-screen bg-gray-50 py-8">
//         <div className="max-w-4xl mx-auto px-4">
//           <div className="flex justify-between items-center mb-8">
//             <h1 className="text-4xl font-bold">Q&A Discussion</h1>
//             {user && (
//               <button
//                 onClick={() => setShowForm(!showForm)}
//                 className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
//               >
//                 {showForm ? 'Cancel' : 'Ask Question'}
//               </button>
//             )}
//           </div>

//           {/* Error Message */}
//           {error && (
//             <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-8">
//               {error}
//             </div>
//           )}

//           {/* Ask Question Form */}
//           {showForm && user && (
//             <div className="bg-white rounded-lg shadow-md p-6 mb-8">
//               <form onSubmit={handleCreateQuestion}>
//                 <div className="mb-4">
//                   <label className="block text-sm font-medium mb-2">Question Title</label>
//                   <input
//                     type="text"
//                     value={formData.title}
//                     onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//                     placeholder="What is your question?"
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600"
//                     required
//                   />
//                 </div>

//                 <div className="mb-4">
//                   <label className="block text-sm font-medium mb-2">Description</label>
//                   <textarea
//                     value={formData.description}
//                     onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                     placeholder="Provide more details about your question..."
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600"
//                     rows="4"
//                     required
//                   />
//                 </div>

//                 <div className="mb-4">
//                   <label className="block text-sm font-medium mb-2">Category</label>
//                   <select
//                     value={formData.category}
//                     onChange={(e) => setFormData({ ...formData, category: e.target.value })}
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600"
//                   >
//                     {categories.map((cat) => (
//                       <option key={cat} value={cat}>
//                         {cat}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <button
//                   type="submit"
//                   className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
//                 >
//                   Post Question
//                 </button>
//               </form>
//             </div>
//           )}

//           {!user && (
//             <div className="bg-yellow-50 p-4 rounded-lg mb-8 text-center">
//               <p className="text-gray-700">
//                 <a href="/login" className="text-indigo-600 hover:underline">
//                   Login
//                 </a>{' '}
//                 to ask questions and answer others
//               </p>
//             </div>
//           )}

//           {/* Filter and Search */}
//           <div className="bg-white rounded-lg shadow-md p-6 mb-8">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium mb-2">Filter by Category</label>
//                 <select
//                   value={selectedCategory}
//                   onChange={(e) => {
//                     setSelectedCategory(e.target.value);
//                     fetchQuestions();
//                   }}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg"
//                 >
//                   <option value="">All Categories</option>
//                   {categories.map((cat) => (
//                     <option key={cat} value={cat}>
//                       {cat}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium mb-2">Search Questions</label>
//                 <input
//                   type="text"
//                   value={searchTerm}
//                   onChange={(e) => {
//                     setSearchTerm(e.target.value);
//                   }}
//                   onKeyPress={(e) => {
//                     if (e.key === 'Enter') {
//                       fetchQuestions();
//                     }
//                   }}
//                   placeholder="Search..."
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Questions List */}
//           {loading ? (
//             <div className="text-center py-12">
//               <p className="text-xl text-gray-600">Loading questions...</p>
//             </div>
//           ) : questions.length === 0 ? (
//             <div className="bg-gray-100 p-8 rounded-lg text-center">
//               <p className="text-lg text-gray-600">No questions yet. Be the first to ask!</p>
//             </div>
//           ) : (
//             <div className="space-y-4">
//               {questions.map((question) => (
//                 <div key={question._id} className="bg-white rounded-lg shadow-md p-6">
//                   <div className="flex justify-between items-start mb-3">
//                     <div>
//                       <h3 className="text-xl font-bold text-gray-900">{question.title}</h3>
//                       <p className="text-sm text-gray-500">
//                         by {question.userName} - {new Date(question.createdAt).toLocaleDateString()}{' '}
//                         - {question.category}
//                       </p>
//                     </div>
//                     {user && user.id === question.userId && (
//                       <button
//                         onClick={() => handleDeleteQuestion(question._id)}
//                         className="text-red-600 hover:text-red-700 text-sm"
//                       >
//                         Delete
//                       </button>
//                     )}
//                   </div>

//                   <p className="text-gray-700 mb-4">{question.description}</p>

//                   <div className="mb-4">
//                     <p className="text-sm font-semibold text-gray-600">
//                       Answers: {question.answers.length}
//                     </p>
//                   </div>

//                   {/* Answers */}
//                   {question.answers.length > 0 && (
//                     <div className="bg-gray-50 p-4 rounded-lg mb-4 space-y-3">
//                       {question.answers.map((answer) => (
//                         <div key={answer._id} className="bg-white p-3 rounded border-l-4 border-indigo-600">
//                           <p className="text-sm font-semibold text-gray-700">{answer.userName}</p>
//                           <p className="text-gray-700 mt-2">{answer.content}</p>
//                           <p className="text-xs text-gray-500 mt-2">
//                             {new Date(answer.createdAt).toLocaleDateString()}
//                           </p>
//                           {user && user.id === answer.userId && (
//                             <button
//                               onClick={() => handleDeleteAnswer(question._id, answer._id)}
//                               className="text-red-600 hover:text-red-700 text-xs mt-2"
//                             >
//                               Delete Answer
//                             </button>
//                           )}
//                         </div>
//                       ))}
//                     </div>
//                   )}

//                   {/* Add Answer */}
//                   {activeQuestion === question._id ? (
//                     <div className="bg-gray-50 p-4 rounded-lg">
//                       <textarea
//                         value={answerText}
//                         onChange={(e) => setAnswerText(e.target.value)}
//                         placeholder="Write your answer..."
//                         className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 mb-3"
//                         rows="3"
//                       />
//                       <div className="flex gap-2">
//                         <button
//                           onClick={() => handleAddAnswer(question._id)}
//                           disabled={answerLoading}
//                           className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-50"
//                         >
//                           {answerLoading ? 'Posting...' : 'Post Answer'}
//                         </button>
//                         <button
//                           onClick={() => setActiveQuestion(null)}
//                           className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
//                         >
//                           Cancel
//                         </button>
//                       </div>
//                     </div>
//                   ) : (
//                     <button
//                       onClick={() => setActiveQuestion(question._id)}
//                       className="text-indigo-600 hover:underline text-sm font-medium"
//                     >
//                       Answer Question
//                     </button>
//                   )}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default QAPage;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const QAPage = ({ user }) => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General',
  });

  const [answerText, setAnswerText] = useState('');
  const [answerLoading, setAnswerLoading] = useState(false);

  const categories = ['General', 'College', 'Exam', 'Admission', 'Career'];

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        'http://localhost:5000/api/qa',
        {
          params: {
            category: selectedCategory,
            search: searchTerm,
          },
        }
      );

      setQuestions(response.data);
      setError('');
    } catch (err) {
      setError('Error fetching questions');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateQuestion = async (e) => {
    e.preventDefault();

    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:5000/api/qa',
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      setQuestions([response.data, ...questions]);

      setFormData({
        title: '',
        description: '',
        category: 'General',
      });

      setShowForm(false);

    } catch (err) {
      setError(err.response?.data?.message || 'Error creating question');
    }
  };

  const handleAddAnswer = async (questionId) => {
    if (!answerText.trim()) return;

    try {
      setAnswerLoading(true);

      const response = await axios.post(
        `http://localhost:5000/api/qa/${questionId}/answers`,
        { content: answerText },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      setQuestions(
        questions.map((q) =>
          q._id === questionId ? response.data : q
        )
      );

      setAnswerText('');
      setActiveQuestion(null);

    } catch (err) {
      setError('Error adding answer');
    } finally {
      setAnswerLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-100">

      {/* Hero */}
      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">

          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900">
            CollegeHub
            <span className="text-indigo-600"> Q&A</span>
          </h1>

          <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
            Ask questions, share knowledge, and help students make
            smarter college decisions.
          </p>

          {user && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-2xl shadow-lg transition duration-300 font-semibold"
            >
              {showForm ? 'Close Form' : 'Ask Question'}
            </button>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 pb-20">

        {/* Error */}
        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 px-5 py-4 rounded-2xl mb-8">
            {error}
          </div>
        )}

        {/* Ask Form */}
        {showForm && (
          <div className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 mb-10 border border-gray-200">

            <h2 className="text-2xl font-bold mb-6">
              Ask a Question
            </h2>

            <form onSubmit={handleCreateQuestion}>

              <div className="mb-5">
                <label className="block font-semibold mb-2">
                  Question Title
                </label>

                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      title: e.target.value,
                    })
                  }
                  placeholder="Enter your question"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>

              <div className="mb-5">
                <label className="block font-semibold mb-2">
                  Description
                </label>

                <textarea
                  rows="5"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                  placeholder="Explain your question clearly..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block font-semibold mb-2">
                  Category
                </label>

                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      category: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  {categories.map((cat) => (
                    <option key={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-semibold transition"
              >
                Post Question
              </button>
            </form>
          </div>
        )}

        {/* Search + Filter */}
        <div className="bg-white shadow-xl rounded-3xl p-6 mb-10">

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="block font-semibold mb-2">
                Search Questions
              </label>

              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Category
              </label>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300"
              >
                <option value="">All Categories</option>

                {categories.map((cat) => (
                  <option key={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <button
            onClick={fetchQuestions}
            className="mt-5 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl"
          >
            Search
          </button>

        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto"></div>

            <p className="mt-5 text-gray-600 text-lg">
              Loading discussions...
            </p>
          </div>
        ) : questions.length === 0 ? (
          <div className="bg-white shadow-xl rounded-3xl p-12 text-center">
            <h3 className="text-2xl font-bold text-gray-800">
              No Questions Found
            </h3>

            <p className="text-gray-600 mt-3">
              Be the first person to start a discussion.
            </p>
          </div>
        ) : (
          <div className="space-y-8">

            {questions.map((question) => (

              <div
                key={question._id}
                className="bg-white shadow-xl rounded-3xl p-8 border border-gray-100"
              >

                <div className="mb-4">

                  <div className="flex justify-between items-start gap-4">

                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        {question.title}
                      </h2>

                      <p className="text-sm text-gray-500 mt-2">
                        {question.userName} • {question.category} •{' '}
                        {new Date(
                          question.createdAt
                        ).toLocaleDateString()}
                      </p>
                    </div>

                  </div>

                </div>

                <p className="text-gray-700 leading-relaxed mb-6">
                  {question.description}
                </p>

                {/* Answers */}
                {question.answers.length > 0 && (
                  <div className="space-y-4 mb-6">

                    {question.answers.map((answer) => (

                      <div
                        key={answer._id}
                        className="bg-gray-50 border-l-4 border-indigo-600 p-5 rounded-2xl"
                      >

                        <p className="font-semibold text-gray-800">
                          {answer.userName}
                        </p>

                        <p className="text-gray-700 mt-2">
                          {answer.content}
                        </p>

                        <p className="text-xs text-gray-500 mt-3">
                          {new Date(
                            answer.createdAt
                          ).toLocaleDateString()}
                        </p>

                      </div>
                    ))}
                  </div>
                )}

                {/* Add Answer */}
                {activeQuestion === question._id ? (
                  <div className="bg-gray-50 rounded-2xl p-5">

                    <textarea
                      rows="4"
                      value={answerText}
                      onChange={(e) =>
                        setAnswerText(e.target.value)
                      }
                      placeholder="Write your answer..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 mb-4"
                    />

                    <div className="flex gap-3">

                      <button
                        onClick={() =>
                          handleAddAnswer(question._id)
                        }
                        disabled={answerLoading}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl"
                      >
                        {answerLoading
                          ? 'Posting...'
                          : 'Post Answer'}
                      </button>

                      <button
                        onClick={() =>
                          setActiveQuestion(null)
                        }
                        className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-3 rounded-xl"
                      >
                        Cancel
                      </button>

                    </div>

                  </div>
                ) : (
                  <button
                    onClick={() =>
                      setActiveQuestion(question._id)
                    }
                    className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-5 py-2 rounded-xl font-medium transition"
                  >
                    Answer Question
                  </button>
                )}

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default QAPage;