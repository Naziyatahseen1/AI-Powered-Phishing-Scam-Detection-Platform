import React, { createContext, useState, useEffect } from 'react';
import api from '../api/axiosConfig';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if token exists in localStorage or sessionStorage
    const savedToken = localStorage.getItem('token') || sessionStorage.getItem('token');
    const savedUser = localStorage.getItem('user') || sessionStorage.getItem('user');

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      
      // Verify token/session by pulling profile
      api.get('/users/profile', {
        headers: { Authorization: `Bearer ${savedToken}` }
      })
        .then(res => {
          setUser(res.data);
          if (localStorage.getItem('token')) {
            localStorage.setItem('user', JSON.stringify(res.data));
          } else {
            sessionStorage.setItem('user', JSON.stringify(res.data));
          }
        })
        .catch(err => {
          console.error("Session verification failed", err);
          logout();
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password, rememberMe = true) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      const { token: jwtToken, email: userEmail, name, role } = res.data;
      
      const userData = { email: userEmail, name, role };
      setToken(jwtToken);
      setUser(userData);
      
      if (rememberMe) {
        localStorage.setItem('token', jwtToken);
        localStorage.setItem('user', JSON.stringify(userData));
      } else {
        sessionStorage.setItem('token', jwtToken);
        sessionStorage.setItem('user', JSON.stringify(userData));
      }
      return { success: true };
    } catch (err) {
      console.error(err);
      return { 
        success: false, 
        message: err.response?.data?.message || 'Login failed. Please check your credentials.' 
      };
    }
  };

  const register = async (name, email, password) => {
    try {
      await api.post('/auth/register', { name, email, password });
      return { success: true };
    } catch (err) {
      console.error(err);
      return { 
        success: false, 
        message: err.response?.data?.message || 'Registration failed. Try again.' 
      };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
