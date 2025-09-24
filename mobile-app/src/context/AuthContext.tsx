import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import client from '@/api/client';

type User = {
  id: number;
  email: string;
  phone?: string;
  role_id: number;
  is_active: boolean;
};

type AuthState = {
  user?: User | null;
  token?: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthState>({} as AuthState);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    (async () => {
      try {
        const s = await AsyncStorage.getItem('@dantify_user');
        const t = await AsyncStorage.getItem('@dantify_token');
        if (s) setUser(JSON.parse(s));
        if (t) setToken(t);
      } catch (e) {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await client.post('/auth/login', { email, password });
      // Expecting response as provided in your example
      const data = res.data;
      if (!data || !data.user || !data.token) {
        return { ok: false, message: 'Invalid response from server' };
      }
      const u: User = data.user;
      const tok = data.token;

      // store
      await AsyncStorage.setItem('@dantify_user', JSON.stringify(u));
      await AsyncStorage.setItem('@dantify_token', tok);

      setUser(u);
      setToken(tok);

      return { ok: true };
    } catch (err: any) {
      // parse common axios error
      const message = err?.response?.data?.message || err.message || 'Login failed';
      return { ok: false, message };
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem('@dantify_user');
    await AsyncStorage.removeItem('@dantify_token');
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
