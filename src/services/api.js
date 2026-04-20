import axios from 'axios';
import { API_BASE_URL } from '../config';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export async function unwrapRequest(request) {
  const response = await request;
  return response.data;
}

export function getApiError(error, fallbackMessage) {
  return (
    error?.response?.data?.message ||
    error?.message ||
    fallbackMessage ||
    'Ocurrio un error inesperado.'
  );
}

export default api;
