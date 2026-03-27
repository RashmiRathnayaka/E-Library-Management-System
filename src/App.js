import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Admin pages
import AdminDashboard from './admin/pages/AdminDashboard';
import AdminHistory from './admin/pages/AdminHistory';

// User pages
import UserDashboard from './user/pages/UserDashboard';
import UserAnalytics from './user/pages/UserAnalytics';
import UserHistory from './user/pages/UserHistory';
import UserLeaderboard from './user/pages/UserLeaderboard';
import UserFavourites from './user/pages/UserFavourites';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/history" element={<AdminHistory />} />

        {/* User Routes */}
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/user/analytics" element={<UserAnalytics />} />
        <Route path="/user/history" element={<UserHistory />} />
        <Route path="/user/leaderboard" element={<UserLeaderboard />} />
        <Route path="/user/favourites" element={<UserFavourites />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
