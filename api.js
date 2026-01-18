import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000'; // Adjust for production

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  getProfile: () => api.get('/auth/profile'),
};

export const leadsAPI = {
  getLeads: () => api.get('/leads'),
};

export const attendanceAPI = {
  punch: (latitude, longitude, type) => api.post('/attendance/punch', { latitude, longitude, type }),
  getAttendance: () => api.get('/attendance'),
};

export const visitsAPI = {
  checkIn: (lead_id, latitude, longitude) => api.post('/visits/checkin', { lead_id, latitude, longitude }),
  checkOut: (lead_id, latitude, longitude) => api.post('/visits/checkout', { lead_id, latitude, longitude }),
  getVisits: (lead_id) => api.get('/visits', { params: { lead_id } }),
};

export default api;