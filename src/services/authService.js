import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Attach token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ Named export عشان AuthContext يقدر يعمل import صح
export const authService = {
  login: async (credentials) => {
    const res = await api.post('/auth/login', credentials);
    // save token separately
    if (res.data.token) {
      localStorage.setItem('token', res.data.token);
    }
    return res.data.user || res.data;
  },

  register: async (userData) => {
    const res = await api.post('/auth/register', userData);
    if (res.data.token) {
      localStorage.setItem('token', res.data.token);
    }
    return res.data.user || res.data;
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('token');
    }
  },

  getCurrentUser: async () => {
    try {
      const res = await api.get('/auth/me');
      return res.data.user || res.data;
    } catch {
      return null;
    }
  },
};

export default api;