import { useContext } from 'react';
import { PreferencesContext } from '../contexts/PreferencesContext.jsx';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useContext(PreferencesContext);

  return (
    <button
      type="button"
      className="rounded-full border px-3 py-1 text-sm transition hover:bg-slate-100 dark:hover:bg-slate-700"
      onClick={toggleTheme}
    >
      {theme === 'dark' ? 'Light mode' : 'Dark mode'}
    </button>
  );
}
