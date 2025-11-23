import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token && !user) {
      refreshProfile();
    }
  }, [token, user, refreshProfile]);

  const persistSession = (session) => {
    setUser(session.user);
    setToken(session.token);
    localStorage.setItem('token', session.token);
    localStorage.setItem('user', JSON.stringify(session.user));
  };

  const login = async (credentials) => {
    setLoading(true);
    try {
      const { data } = await api.post('/api/auth/login', credentials);
      persistSession(data);
      return data.user;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post('/api/auth/signup', payload);
      persistSession(data);
      return data.user;
    } finally {
      setLoading(false);
    }
  };

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!token) return;
    try {
      const { data } = await api.get('/api/students/me');
      setUser(data);
      localStorage.setItem('user', JSON.stringify(data));
    } catch (error) {
      console.error('Failed to refresh profile', error);
      logout();
    }
  }, [token, logout]);

  const value = {
    user,
    token,
    loading,
    isAuthenticated: Boolean(user && token),
    login,
    signup,
    logout,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};
