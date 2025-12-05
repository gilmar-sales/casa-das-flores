import axios from 'axios';
import { LocalStorage, Notify } from 'quasar';

const TOKEN_KEY = '@casa-das-flores-Token';

// Create API instance
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3333',
  timeout: 10000
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = LocalStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      const status = error.response.status;
      const message = error.response.data?.message || error.message;

      // Handle 401 Unauthorized
      if (status === 401) {
        LocalStorage.remove(TOKEN_KEY);
        window.location.href = '/';
        Notify.create({
          type: 'negative',
          message: 'Session expired. Please login again.',
          position: 'top-right'
        });
      }
      // Handle other errors
      else if (status >= 500) {
        Notify.create({
          type: 'negative',
          message: 'Server error. Please try again later.',
          position: 'top-right'
        });
      } else if (status === 404) {
        Notify.create({
          type: 'warning',
          message: 'Resource not found.',
          position: 'top-right'
        });
      } else {
        Notify.create({
          type: 'negative',
          message: message,
          position: 'top-right'
        });
      }
    } else if (error.request) {
      Notify.create({
        type: 'negative',
        message: 'Network error. Please check your connection.',
        position: 'top-right'
      });
    }

    return Promise.reject(error);
  }
);
