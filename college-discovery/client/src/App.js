import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CollegeDetailPage from './pages/CollegeDetailPage';
import ComparisonPage from './pages/ComparisonPage';
import SavedCollegesPage from './pages/SavedCollegesPage';
import ComparisonsListPage from './pages/ComparisonsListPage';
import PredictorPage from './pages/PredictorPage';
import QAPage from './pages/QAPage';

function AppContent() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/college/:id" element={<CollegeDetailPage />} />
        <Route path="/predictor" element={<PredictorPage />} />
        <Route path="/qa" element={<QAPage />} />

        {/* Protected Routes (require authentication) */}
        <Route path="/saved" element={<SavedCollegesPage />} />
        <Route path="/comparisons" element={<ComparisonsListPage />} />
        <Route path="/comparison/:comparisonId" element={<ComparisonPage />} />
        <Route path="/comparison" element={<ComparisonPage />} />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
