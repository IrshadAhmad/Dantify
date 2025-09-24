import Constants from 'expo-constants';

export const API_BASE_URL =
  (Constants.manifest && (Constants.manifest as any).extra?.API_BASE_URL) ||
  process.env.API_BASE_URL ||
  'http://localhost/api';
