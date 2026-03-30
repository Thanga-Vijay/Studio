import axios from 'axios';

const defaultBaseUrl =
  window.location.hostname === 'localhost' ? 'http://localhost:8080/api' : '/api';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || defaultBaseUrl
});

export const getBooks = async () => {
  const { data } = await api.get('/books');
  return data;
};

export const createBook = async (payload) => {
  const { data } = await api.post('/books', payload);
  return data;
};

export const getActiveBorrows = async () => {
  const { data } = await api.get('/borrows/active');
  return data;
};

export const borrowBook = async (payload) => {
  const { data } = await api.post('/borrows', payload);
  return data;
};

export const returnBook = async (recordId) => {
  const { data } = await api.post(`/borrows/${recordId}/return`);
  return data;
};
