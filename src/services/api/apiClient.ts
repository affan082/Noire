import axios from 'axios';
import { apiConfig } from './apiConfig';

/**
 * Isolated Axios instance ready for future backend integration.
 * No endpoints, auth headers, or backend response formats are assumed yet.
 */
export const apiClient = axios.create({
  baseURL: apiConfig.baseURL || undefined,
  timeout: apiConfig.timeoutMs,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = {
      message: error?.response?.data?.message || error?.message || 'Unexpected network error.',
      status: error?.response?.status,
    };
    return Promise.reject(normalized);
  },
);
