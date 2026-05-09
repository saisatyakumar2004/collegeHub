import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

// College APIs
export const collegeAPI = {
  getColleges: (params) => api.get('/colleges', { params }),
  getCollegeById: (id) => api.get(`/colleges/${id}`),
  getLocations: () => api.get('/colleges/locations'),
  getFeeRange: () => api.get('/colleges/fee-range'),
};

// User APIs
export const userAPI = {
  saveCollege: (collegeId) => api.post('/user/save-college', { collegeId }),
  getSavedColleges: () => api.get('/user/saved-colleges'),
  removeCollege: (collegeId) => api.delete(`/user/saved-colleges/${collegeId}`),
  createComparison: (data) => api.post('/user/comparisons', data),
  getUserComparisons: () => api.get('/user/comparisons'),
  getComparison: (id) => api.get(`/user/comparisons/${id}`),
  deleteComparison: (id) => api.delete(`/user/comparisons/${id}`),
};

export default api;
