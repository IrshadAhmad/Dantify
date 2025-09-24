import axios from 'axios';
import { API_BASE_URL } from '../config/keys';
import AsyncStorage from '@react-native-async-storage/async-storage';

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// attach token if exists
client.interceptors.request.use(async (config) => {
  try {
    const token = await AsyncStorage.getItem('@dantify_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (e) {
    // ignore
  }
  return config;
});

export default client;
