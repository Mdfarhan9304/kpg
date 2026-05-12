import axios, {AxiosError, AxiosInstance, AxiosRequestConfig} from 'axios';
import {API_BASE_URL} from '../utils/constants';

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    if (__DEV__) {
      console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`, config.params);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    if (__DEV__) {
      console.error(
        `[API Error] ${error.config?.method?.toUpperCase()} ${error.config?.url}`,
        {
          status: error.response?.status,
          message: error.message,
        },
      );
    }

    if (error.response) {
      const status = error.response.status;
      if (status === 404) {
        return Promise.reject(new Error('Resource not found'));
      }
      if (status >= 500) {
        return Promise.reject(new Error('Server error. Please try again later.'));
      }
    } else if (error.code === 'ECONNABORTED') {
      return Promise.reject(new Error('Request timed out. Check your connection.'));
    } else if (!error.response) {
      return Promise.reject(
        new Error('Network error. Please check your internet connection.'),
      );
    }

    return Promise.reject(error);
  },
);

export default apiClient;

export async function apiGet<T>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<T> {
  const response = await apiClient.get<T>(url, config);
  return response.data;
}
