import { useCallback, useMemo, useState } from 'react';

import { AuthContext } from './AuthContext';

const MOCK_USER = {
  name: 'Putrangr',
  email: 'putrangr@example.com',
  role: 'External User',
};

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = useCallback((userData = MOCK_USER) => {
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, login, logout],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}