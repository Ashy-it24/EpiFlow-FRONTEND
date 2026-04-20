import { createContext, useContext, useState, useEffect } from 'react';
import { getMe } from '../utils/api';
import { MOCK_MANAGER, MOCK_ENGINEERS } from '../utils/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(false);

  useEffect(() => {
    getMe()
      .then((data) => {
        if (data && data._id) setUser(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const isManager = user?.role === 'manager';
  const isEngineer = user?.role === 'engineer';

  const logout = async () => {
    if (demoMode) {
      setUser(null);
      setDemoMode(false);
      return;
    }
    await fetch('/auth/logout', { credentials: 'include' });
    setUser(null);
  };

  const loginAsDemo = (role) => {
    setDemoMode(true);
    setUser(role === 'manager' ? MOCK_MANAGER : MOCK_ENGINEERS[0]);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, isManager, isEngineer, logout, demoMode, loginAsDemo }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
