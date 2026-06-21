import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import UserDashboard from '../pages/UserDashboard';
import UrlDetection from '../pages/UrlDetection';
import MessageDetection from '../pages/MessageDetection';
import EmailDetection from '../pages/EmailDetection';
import ScanHistory from '../pages/ScanHistory';
import AdminDashboard from '../pages/AdminDashboard';
import ProtectedRoute from '../components/ProtectedRoute';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* User Protected Routes */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <UserDashboard />
        </ProtectedRoute>
      } />
      <Route path="/detect/url" element={
        <ProtectedRoute>
          <UrlDetection />
        </ProtectedRoute>
      } />
      <Route path="/detect/message" element={
        <ProtectedRoute>
          <MessageDetection />
        </ProtectedRoute>
      } />
      <Route path="/detect/email" element={
        <ProtectedRoute>
          <EmailDetection />
        </ProtectedRoute>
      } />
      <Route path="/history" element={
        <ProtectedRoute>
          <ScanHistory />
        </ProtectedRoute>
      } />

      {/* Admin Protected Routes */}
      <Route path="/admin" element={
        <ProtectedRoute allowedRoles={['ADMIN']}>
          <AdminDashboard />
        </ProtectedRoute>
      } />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
