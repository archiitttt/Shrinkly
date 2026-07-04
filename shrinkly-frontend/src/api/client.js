import axios from 'axios';
import { getTokenCookie, removeTokenCookie } from '../utils/cookies';

const api = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach JWT from cookie
api.interceptors.request.use(
  (config) => {
    const token = getTokenCookie();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeTokenCookie();
      // Only redirect if not already on auth pages
      if (
        !window.location.pathname.includes('/login') &&
        !window.location.pathname.includes('/register')
      ) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ─── User API ──────────────────────────────────────

export const registerUser = (data) =>
  api.post('/users/register', data);

export const loginUser = (data) =>
  api.post('/users/login', data);

export const getUserDetails = () =>
  api.get('/users/me');

export const deleteUser = () =>
  api.delete('/users');

// ─── URL API ───────────────────────────────────────

export const shortenUrl = (data) =>
  api.post('/urls/create', data);

export const updateShortUrl = (data) =>
  api.put('/urls', data);

export const deleteShortCode = (data) =>
  api.delete('/urls', { data });

export default api;
