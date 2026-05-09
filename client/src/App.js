import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import useAuth from './utils/useAuth';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import CollegeDetailPage from './pages/CollegeDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SavedCollegesPage from './pages/SavedCollegesPage';
import ComparisonPage from './pages/ComparisonPage';
import ComparisonsListPage from './pages/ComparisonsListPage';
import PredictorPage from './pages/PredictorPage';
import QAPage from './pages/QAPage';

function App() {
  const { user, token, isLoading, login, logout } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <Router>
      <Navbar user={user} onLogout={logout} />
      <Routes>
        <Route path="/" element={<HomePage user={user} />} />
        <Route path="/college/:id" element={<CollegeDetailPage user={user} />} />
        <Route path="/login" element={<LoginPage onLoginSuccess={login} />} />
        <Route path="/register" element={<RegisterPage onLoginSuccess={login} />} />
        <Route path="/saved" element={<SavedCollegesPage user={user} />} />
        <Route path="/comparison/:comparisonId" element={<ComparisonPage user={user} />} />
        <Route path="/comparisons" element={<ComparisonsListPage user={user} />} />
        <Route path="/predictor" element={<PredictorPage user={user} />} />
        <Route path="/qa" element={<QAPage user={user} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
