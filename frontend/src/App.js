import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './AuthPage.js';
import Dashboard from './Dashboard.js';
import './index.css';

const isAuthenticated = () => !!localStorage.getItem('access_token');
const PrivateRoute = ({ children }) => (isAuthenticated() ? children : <Navigate to="/auth" replace />);

function App() {
  return (
    <Routes>
      <Route path="/auth" element={isAuthenticated() ? <Navigate to="/" replace /> : <AuthPage />} />
      <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="*" element={<Navigate to={isAuthenticated() ? '/' : '/auth'} replace />} />
    </Routes>
  );
}
export default App;
