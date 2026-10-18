import { useCallback, useMemo, useState } from 'react';

import { AuthContext } from './AuthContext';
import { MOCK_USERS } from '@/features/auth/data/mockUsers';

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = useCallback((identifier, password) => {
    const normalizedIdentifier = identifier.trim().toLowerCase();

    const matchedUser = MOCK_USERS.find(
      (item) =>
        (item.username.toLowerCase() === normalizedIdentifier ||
          item.email.toLowerCase() === normalizedIdentifier) &&
        item.password === password
    );

    if (!matchedUser) {
      return {
        success: false,
        message: 'Username/email atau kata sandi salah.',
      };
    }

    const { password: _, ...userData } = matchedUser;

    setUser(userData);

    return {
      success: true,
      user: userData,
    };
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
    [user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
