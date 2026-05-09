import React, { useState, useEffect } from 'react';
import { qaAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export default function QAPage() {
  const { isAuthenticated } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('General');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [newQuestion, setNewQuestion] = useState({
    title: '',
    description: '',
    category: 'General',
  });
  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');

  const categories = ['General', 'Admissions', 'Placements', 'Courses', 'Fees', 'Campus Life'];

  useEffect(() => {
    fetchQuestions();
  }, [filter, search]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const params = {
        ...(filter && { category: filter }),
        ...(search && { search }),
      };
      const response = await qaAPI.getQuestions(params);
      setQuestions(response.data || []);
    } catch (err) {
      setError('Failed to load questions');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateQuestion = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setError('Please log in to ask a question');
      return;
    }

    try {
      await qaAPI.createQuestion(newQuestion);
      setNewQuestion({ title: '', description: '', category: 'General' });
      setShowForm(false);
      fetchQuestions();
    } catch (err) {
      setError('Failed to create question');
    }
  };

  const handleExpandQuestion = async (questionId) => {
    if (expandedQuestion === questionId) {
      setExpandedQuestion(null);
    } else {
      try {
        const response = await qaAPI.getQuestion(questionId);
        setAnswers(prev => ({
          ...prev,
          [questionId]: response.data.answers || []
        }));
        setExpandedQuestion(questionId);
      } catch (err) {
        console.error('Failed to load question details');
      }
    }
  };

  const filteredQuestions = questions.filter(q =>
    q.title.toLowerCase().includes(search.toLowerCase()) ||
    q.description.toLowerCase().includes(search.toLowerCase())
  );

  if (loading && questions.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Q&A Discussion</h1>
          {isAuthenticated && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition font-semibold"
            >
              Ask Question
            </button>
          )}
        </div>

        {/* Ask Question Form */}
        {showForm && isAuthenticated && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <form onSubmit={handleCreateQuestion} className="space-y-4">
              <input
                type="text"
                placeholder="Question title"
                value={newQuestion.title}
                onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <textarea
                placeholder="Describe your question..."
                value={newQuestion.description}
                onChange={(e) => setNewQuestion({ ...newQuestion, description: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <select
                value={newQuestion.category}
                onChange={(e) => setNewQuestion({ ...newQuestion, category: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
                >
                  Post Question
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-2 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Filter & Search */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Filter by Category</label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Search Questions</label>
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* Questions List */}
        <div className="space-y-4">
          {filteredQuestions.length === 0 ? (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <p className="text-gray-600 text-lg">No questions found</p>
            </div>
          ) : (
            filteredQuestions.map(question => (
              <div key={question._id} className="bg-white rounded-lg shadow-lg p-6">
                <div
                  onClick={() => handleExpandQuestion(question._id)}
                  className="cursor-pointer hover:bg-gray-50 p-4 rounded transition"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">{question.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">
                        by <span className="font-semibold">{question.askedBy?.name || 'Anonymous'}</span> · {new Date(question.createdAt).toLocaleDateString()} · <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">{question.category}</span>
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-green-600 bg-green-100 px-3 py-1 rounded">
                      {question.answers?.length || 0} Answers
                    </span>
                  </div>
                  <p className="text-gray-700 mt-3">{question.description}</p>
                </div>

                {/* Expanded View - Answers */}
                {expandedQuestion === question._id && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h4 className="font-bold mb-4 text-gray-800">Answers ({question.answers?.length || 0})</h4>
                    
                    {question.answers && question.answers.length > 0 ? (
                      <div className="space-y-4 mb-6">
                        {question.answers.map((answer, idx) => (
                          <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-sm font-semibold text-gray-700 mb-2">
                              {answer.answeredBy?.name || 'Anonymous'}
                            </p>
                            <p className="text-gray-700">{answer.text}</p>
                            <p className="text-xs text-gray-500 mt-2">
                              {new Date(answer.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-600 mb-6">No answers yet. Be the first to answer!</p>
                    )}

                    {isAuthenticated && (
                      <button className="text-blue-600 hover:text-blue-700 font-semibold">
                        Answer Question
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
