'use client';

import { create } from 'zustand';
import api from '../services/api';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  signup:      (name: string, email: string, password: string) => Promise<void>;
  login:       (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  googleLogin: () => Promise<void>;
  logout:      () => void;
  checkAuth:   () => Promise<void>;
  clearError:  () => void;
}

const TOKEN_KEY = 'pathpilot_token';

const saveToken = (token: string, persist = true) => {
  if (typeof window === 'undefined') return;
  persist ? localStorage.setItem(TOKEN_KEY, token) : sessionStorage.setItem(TOKEN_KEY, token);
};

const loadToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
};

const clearToken = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: loadToken(),
  isAuthenticated: false,
  isLoading: false,
  error: null,

  signup: async (name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/api/auth/signup', { name, email, password });
      const { token, user } = response.data;
      saveToken(token, true);
      set({ token, user, isAuthenticated: true, isLoading: false });
    } catch (err: any) {
      const message = err.response?.data?.message || 'Registration failed.';
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  login: async (email, password, rememberMe = true) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/api/auth/login', { email, password });
      const { token, user } = response.data;
      saveToken(token, rememberMe);
      set({ token, user, isAuthenticated: true, isLoading: false });
    } catch (err: any) {
      const message = err.response?.data?.message || 'Invalid credentials.';
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  googleLogin: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/api/auth/google', {
        name: 'Sufiyan Mansoor',
        email: 'sufukhan8281@gmail.com',
        googleId: 'google_mock_123456',
        avatar: ''
      });
      const { token, user } = response.data;
      saveToken(token, true);
      set({ token, user, isAuthenticated: true, isLoading: false });
    } catch (err: any) {
      const message = err.response?.data?.message || 'Google authentication failed.';
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  logout: () => {
    clearToken();
    set({ user: null, token: null, isAuthenticated: false, error: null });
  },

  checkAuth: async () => {
    const token = loadToken();
    if (!token) {
      set({ isAuthenticated: false, isLoading: false });
      return;
    }
    set({ isLoading: true, token });
    try {
      const response = await api.get('/api/auth/me');
      set({ user: response.data.user, isAuthenticated: true, isLoading: false });
    } catch {
      clearToken();
      set({ token: null, user: null, isAuthenticated: false, isLoading: false });
    }
  },

  clearError: () => set({ error: null })
}));