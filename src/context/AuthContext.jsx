import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Helper: extract error message from axios or regular errors
const getErrorMessage = (error) => {
  return (
    error?.response?.data?.message || // backend error message
    error?.response?.data?.error ||   // alternative backend format
    error?.message ||                  // regular JS error
    'Something went wrong'
  );
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);

          // ✅ Verify token is still valid with backend
          const freshUser = await authService.getCurrentUser();
          if (freshUser) {
            setUser(freshUser);
            localStorage.setItem('user', JSON.stringify(freshUser));
          } else {
            // Token expired or invalid
            setUser(null);
            localStorage.removeItem('user');
          }
        }
      } catch (error) {
        // Token invalid or expired → logout
        console.error('Session expired:', error);
        setUser(null);
        localStorage.removeItem('user');
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (credentials) => {
    try {
      const userData = await authService.login(credentials);
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return { success: true, user: userData };
    } catch (error) {
      return { success: false, error: getErrorMessage(error) }; // ✅
    }
  };

  const register = async (userData) => {
    try {
      const newUser = await authService.register(userData);
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: getErrorMessage(error) }; // ✅
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout API failed:', error);
    } finally {
      // ✅ Always clear local state regardless of API response
      setUser(null);
      localStorage.removeItem('user');
    }
    return { success: true };
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user, // ✅ helper بسيط للاستخدام في أي مكان
  };

  return (
    <AuthContext.Provider value={value}>
      { children}
    </AuthContext.Provider>
  );
};