import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiService, getToken, setToken } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Load user on startup if token exists
  useEffect(() => {
    async function initAuth() {
      const token = getToken();
      if (token) {
        try {
          const userData = await apiService.getMe();
          if (userData && (userData.id || userData.email || userData.name)) {
            setUser(userData);
          } else {
            setToken(null);
            setUser(null);
          }
        } catch (e) {
          console.error('[Auth] Initial auth load error:', e);
          setToken(null);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    }
    initAuth();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setAuthError(null);
    try {
      const res = await apiService.login(email, password);
      if (res.success) {
        setUser(res.user);
        setLoading(false);
        return { success: true, user: res.user };
      } else {
        setAuthError(res.message || 'Invalid email or password credentials.');
        setLoading(false);
        return { success: false, message: res.message || 'Invalid credentials' };
      }
    } catch (err) {
      const msg = err.message || 'An error occurred during authentication.';
      setAuthError(msg);
      setLoading(false);
      return { success: false, message: msg };
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await apiService.logout();
    } catch (e) {
      console.warn('[Auth] Logout warning:', e);
    }
    setToken(null);
    setUser(null);
    setLoading(false);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, authError, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
