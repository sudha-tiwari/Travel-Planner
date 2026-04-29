import { createContext, useCallback, useMemo, useState } from 'react';

const initialUsers = [
  { name: 'Demo User', email: 'user@example.com', password: 'password123' },
];

export const AuthContext = createContext(null);

const USER_STORAGE_KEY = 'travel_planner_current_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = window.localStorage.getItem(USER_STORAGE_KEY);
    if (!stored) return null;
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  });
  const [users, setUsers] = useState(initialUsers);

  const login = useCallback(async ({ email, password }) => {
    const matched = users.find((account) => account.email === email && account.password === password);
    if (!matched) {
      throw new Error('Invalid email or password');
    }
    const currentUser = { name: matched.name, email: matched.email, loggedAt: new Date().toISOString() };
    setUser(currentUser);
    window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(currentUser));
    return matched;
  }, [users]);

  const signup = useCallback(async ({ name, email, password }) => {
    if (users.some((account) => account.email === email)) {
      throw new Error('Email already exists');
    }
    const newUser = { name, email, password };
    setUsers((current) => [newUser, ...current]);
    const currentUser = { name: newUser.name, email: newUser.email, loggedAt: new Date().toISOString() };
    setUser(currentUser);
    window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(currentUser));
    return newUser;
  }, [users]);

  const logout = useCallback(() => {
    setUser(null);
    window.localStorage.removeItem(USER_STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      signup,
    }),
    [user, login, logout, signup],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
