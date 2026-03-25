import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loginApi, profileApi, registerApi } from '../api/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('crm_token');
    if (!token) {
      setLoading(false);
      return;
    }

    profileApi()
      .then(({ user }) => setUser(user))
      .catch(() => localStorage.removeItem('crm_token'))
      .finally(() => setLoading(false));
  }, []);

  const login = async (payload) => {
    const data = await loginApi(payload);
    localStorage.setItem('crm_token', data.token);
    setUser(data.user);
  };

  const register = async (payload) => {
    const data = await registerApi(payload);
    localStorage.setItem('crm_token', data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem('crm_token');
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
