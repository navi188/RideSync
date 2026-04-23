import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { fetchCurrentUser, loginUser, registerUser } from '../services/auth';

const AuthContext = createContext(null);
const STORAGE_KEY = 'ridesync-auth';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return null;
    }

    try {
      const parsed = JSON.parse(stored);
      return parsed.token || null;
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(Boolean(token));
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    if (token && user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [token, user]);

  useEffect(() => {
    async function restoreSession() {
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetchCurrentUser(token);
        setUser(response.user);
      } catch (error) {
        setToken(null);
        setUser(null);
        setAuthError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    restoreSession();
  }, [token]);

  const saveAuthSession = (payload) => {
    setToken(payload.token);
    setUser(payload.user);
    setAuthError('');
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isLoading,
      authError,
      login: async (payload) => {
        const response = await loginUser(payload);
        saveAuthSession(response);
        return response.user;
      },
      register: async (payload) => {
        const response = await registerUser(payload);
        saveAuthSession(response);
        return response.user;
      },
      clearAuthError: () => setAuthError(''),
      logout: () => {
        setToken(null);
        setUser(null);
        setAuthError('');
      },
    }),
    [authError, isLoading, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}
