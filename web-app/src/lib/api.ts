import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the token in every request
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  const tokenType = localStorage.getItem('token_type') || 'bearer'; // Default to "bearer"

  if (token) {
    config.headers = config.headers ?? {}; // Ensure headers is an object
    config.headers.Authorization = `${tokenType} ${token}`; // Include token type
  }

  return config;
});

export default apiClient;