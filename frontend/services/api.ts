import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
    /**
     * ✅ Prevent browsers from returning a cached 304 Not Modified
     * response instead of making a real API request.  Without this,
     * GET endpoints like /api/chat/messages or /api/resume/latest
     * silently return stale data (or nothing) on repeat visits,
     * making the pages appear broken even though the backend is fine.
     */
    'Cache-Control': 'no-cache'
  }
});

// Interceptor: inject JWT Authorization header on every outgoing request
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      // Token is stored under 'pathpilot_token' by useAuthStore
      const token =
        localStorage.getItem('pathpilot_token') ||
        sessionStorage.getItem('pathpilot_token');

      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor: handle 401 globally — clear stale token and redirect to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      typeof window !== 'undefined' &&
      error.response?.status === 401
    ) {
      // Only redirect if we're not already on a public page
      const publicPaths = ['/', '/login', '/signup'];
      if (!publicPaths.includes(window.location.pathname)) {
        localStorage.removeItem('pathpilot_token');
        sessionStorage.removeItem('pathpilot_token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
