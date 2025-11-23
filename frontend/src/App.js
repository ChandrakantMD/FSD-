import React, { createContext, useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AddRide from './pages/AddRide';
import AdminDashboard from './pages/AdminDashboard';
import api from './api/axiosConfig';

export const AuthContext = createContext(null);

const App = () => {
  const location = useLocation();
  const [token, setToken] = useState(() => localStorage.getItem('ugm_token'));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ugm_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) return;
      try {
        const { data } = await api.get('/auth/me');
        setUser(data.user);
        localStorage.setItem('ugm_user', JSON.stringify(data.user));
      } catch (error) {
        handleLogout();
      }
    };
    if (!user && token) {
      fetchProfile();
    }
  }, [token]);

  const handleLogin = ({ token: newToken, user: newUser }) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('ugm_token', newToken);
    localStorage.setItem('ugm_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('ugm_token');
    localStorage.removeItem('ugm_user');
  };

  const contextValue = useMemo(
    () => ({ token, user, handleLogin, handleLogout }),
    [token, user]
  );

  const shouldHideNav = ['/login', '/register'].includes(location.pathname);

  return (
    <AuthContext.Provider value={contextValue}>
      <div className="min-h-screen bg-gray-50">
        {!shouldHideNav && <Navbar />}
        <div className="max-w-5xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Navigate to={user ? '/dashboard' : '/login'} replace />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-ride"
              element={
                <ProtectedRoute>
                  <AddRide />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </AuthContext.Provider>
  );
};

export default App;
