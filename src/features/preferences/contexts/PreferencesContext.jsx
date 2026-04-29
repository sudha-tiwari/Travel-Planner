import { createContext, useEffect, useMemo, useState } from 'react';

export const PreferencesContext = createContext(null);
const STORAGE_KEY = 'travel_planner_theme';

export function PreferencesProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return window.localStorage.getItem(STORAGE_KEY) || 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  const value = useMemo(() => ({ theme, toggleTheme }), [theme]);

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}
