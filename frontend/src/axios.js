import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';
let isRedirecting = false;

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (error) => {
    const status = error?.response?.status;
    if ((status === 401 || status === 403) && !isRedirecting) {
      isRedirecting = true;
      localStorage.removeItem('access_token');
      setTimeout(() => {
        if (window.location.pathname !== '/auth') {
          window.location.replace('/auth');
        } else {
          isRedirecting = false;
        }
      }, 50);
    }
    return Promise.reject(error);
  }
);

export default api;
