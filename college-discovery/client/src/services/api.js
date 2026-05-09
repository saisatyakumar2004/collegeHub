import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('token');

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

// College API
export const collegeAPI = {
  getAllColleges: (params) => api.get('/colleges', { params }),
  getCollegeById: (id) => api.get(`/colleges/${id}`),
  getLocations: () => api.get('/colleges/locations'),
  getFeeRange: () => api.get('/colleges/fee-range'),
};

// User API
export const userAPI = {
  saveCollege: (collegeId) => api.post('/user/save-college', { collegeId }),
  getSavedColleges: () => api.get('/user/saved-colleges'),
  removeCollege: (collegeId) => api.delete(`/user/saved-colleges/${collegeId}`),
  createComparison: (collegeIds) => api.post('/user/comparisons', { collegeIds }),
  getComparison: (comparisonId) => api.get(`/user/comparisons/${comparisonId}`),
  getComparisons: () => api.get('/user/comparisons'),
  deleteComparison: (comparisonId) => api.delete(`/user/comparisons/${comparisonId}`),
};

// Predictor API
export const predictorAPI = {
  getPredictors: () => api.get('/predictor'),
  predictColleges: (data) => api.post('/predictor/predict', data),
};

// Q&A API
export const qaAPI = {
  getQuestions: (params) => api.get('/qa', { params }),
  getQuestion: (id) => api.get(`/qa/${id}`),
  createQuestion: (data) => api.post('/qa', data),
  addAnswer: (questionId, data) => api.post(`/qa/${questionId}/answers`, data),
  deleteAnswer: (questionId, answerId) => api.delete(`/qa/${questionId}/answers/${answerId}`),
  deleteQuestion: (id) => api.delete(`/qa/${id}`),
};

export default api;
