import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import DashboardLayout from './layouts/DashboardLayout';
import AuthLayout from './layouts/AuthLayout';

// Import Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import LiveEvents from './pages/LiveEvents';
import AgentMonitor from './pages/AgentMonitor';
import HumanApproval from './pages/HumanApproval';
import EventHistory from './pages/EventHistory';
import Settings from './pages/Settings';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? (
    <DashboardLayout>{children}</DashboardLayout>
  ) : (
    <Navigate to="/login" replace />
  );
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return !isAuthenticated ? (
    <AuthLayout>{children}</AuthLayout>
  ) : (
    <Navigate to="/" replace />
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />

          {/* Protected Routes */}
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/live-events" 
            element={
              <ProtectedRoute>
                <LiveEvents />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/agent-monitor" 
            element={
              <ProtectedRoute>
                <AgentMonitor />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/human-approval" 
            element={
              <ProtectedRoute>
                <HumanApproval />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/event-history" 
            element={
              <ProtectedRoute>
                <EventHistory />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/settings" 
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            } 
          />

          {/* Fallback Redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
