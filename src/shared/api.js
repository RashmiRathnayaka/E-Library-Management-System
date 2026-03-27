import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({ baseURL: BASE });

// ─── AUTH ──────────────────────────────────────────────────
export const authRegister = (data) => api.post('/api/auth/register', data);
export const authLogin = (data) => api.post('/api/auth/login', data);

// ─── ADMIN ────────────────────────────────────────────────
export const adminUploadBook = (formData) =>
  api.post('/api/books/admin/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

export const adminGetAllBooks = (search = '', category = '') =>
  api.get(`/api/books/admin/all?search=${search}&category=${category}`);

export const adminEditBook = (id, formData) =>
  api.put(`/api/books/admin/edit/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });

export const adminDeleteBook = (id) =>
  api.delete(`/api/books/admin/delete/${id}`);

export const adminGetDownloadHistory = () =>
  api.get('/api/downloads/admin/all');

export const getCategories = () =>
  api.get('/api/books/user/categories');

// ─── USER ─────────────────────────────────────────────────
export const userGetBooks = (search = '', studentId = '', category = '') =>
  api.get(`/api/books/user/all?search=${search}&studentId=${studentId}&category=${category}`);

export const userDownloadBook = (id, studentId) =>
  api.post(`/api/books/user/download/${id}`, { studentId }, { responseType: 'blob' });

export const userTrackRead = (id, studentId) =>
  api.post(`/api/books/user/read/${id}`, { studentId });

export const userToggleFavourite = (id, studentId) =>
  api.post(`/api/books/user/favourite/${id}`, { studentId });

export const userGetFavourites = (studentId) =>
  api.get(`/api/books/user/favourites/${studentId}`);

export const userGetHistory = (studentId) =>
  api.get(`/api/activity/history/${studentId}`);

export const userGetMostRead = () =>
  api.get('/api/activity/most-read');

export const userGetDownloadOverTime = (studentId = '') =>
  api.get(`/api/activity/download-over-time?studentId=${studentId}`);

export const userGetReadingOverTime = (studentId = '') =>
  api.get(`/api/activity/reading-over-time?studentId=${studentId}`);

export const getWeeklyLeaderboard = () =>
  api.get('/api/leaderboard/weekly');

export const getPdfUrl = (filePath) => `${BASE}/uploads/${filePath}`;
export const getCoverUrl = (coverImage) => coverImage ? `${BASE}/uploads/covers/${coverImage}` : null;

export default api;
