import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import ThemeToggle from '../../features/preferences/components/ThemeToggle.jsx';
import { AuthContext } from '../../features/auth/contexts/AuthContext.jsx';

const baseNavClasses = 'rounded-full px-4 py-2 text-sm transition';
const activeNavClasses = 'bg-blue-600 text-white hover:bg-blue-700';
const inactiveNavClasses = 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';

export default function PageShell({ children }) {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-6 md:px-8">
        <header className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 md:flex-row md:items-center md:justify-between">
          <div>
            <Link to="/" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Travel Planner
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Search cities, view weather, save trips, and open country details.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <NavLink
              to={user ? '/home' : '/login'}
              className={({ isActive }) => `${baseNavClasses} ${isActive ? activeNavClasses : inactiveNavClasses}`}
            >
              Home
            </NavLink>
            {user && (
              <NavLink
                to="/search"
                className={({ isActive }) => `${baseNavClasses} ${isActive ? activeNavClasses : inactiveNavClasses}`}
              >
                Search Results
              </NavLink>
            )}
            {user && (
              <NavLink
                to="/trips"
                className={({ isActive }) => `${baseNavClasses} ${isActive ? activeNavClasses : inactiveNavClasses}`}
              >
                Trips
              </NavLink>
            )}
            {user ? (
              <>
                <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
                  Login
                </Link>
                <Link to="/signup" className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
                  Sign up
                </Link>
              </>
            )}
            <ThemeToggle />
          </div>
        </header>
        <div>{children}</div>
      </div>
    </div>
  );
}
