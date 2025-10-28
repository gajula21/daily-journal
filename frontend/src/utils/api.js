const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Helper to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

// Auth API
export const authAPI = {
  signup: async (userData) => {
    const response = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return response.json();
  },

  login: async (credentials) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return response.json();
  }
};

// Journal API
export const journalAPI = {
  getEntries: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${API_URL}/journal?${queryString}`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  getEntry: async (id) => {
    const response = await fetch(`${API_URL}/journal/${id}`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  createEntry: async (entryData) => {
    const response = await fetch(`${API_URL}/journal`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(entryData)
    });
    return response.json();
  },

  updateEntry: async (id, entryData) => {
    const response = await fetch(`${API_URL}/journal/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(entryData)
    });
    return response.json();
  },

  deleteEntry: async (id) => {
    const response = await fetch(`${API_URL}/journal/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return response.json();
  }
};

// Analytics API
export const analyticsAPI = {
  getDashboard: async () => {
    const response = await fetch(`${API_URL}/analytics/dashboard`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  getInsights: async (period = 'month') => {
    const response = await fetch(`${API_URL}/analytics/insights?period=${period}`, {
      headers: getAuthHeaders()
    });
    return response.json();
  }
};

