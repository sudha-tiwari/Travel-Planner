import { useCallback, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFetch } from '../../../hooks/useFetch.js';
import useDebounce from '../../../hooks/useDebounce.js';
import { searchCities } from '../../../api/cityApi.js';
import { useSearchContext } from '../contexts/SearchContext.jsx';

export default function HomePage() {
  const navigate = useNavigate();
  const { query, setQuery } = useSearchContext();
  const debouncedQuery = useDebounce(query, 400);

  const { data: suggestions, loading, error } = useFetch(
    () => searchCities(debouncedQuery),
    [debouncedQuery],
    debouncedQuery.length >= 2,
  );

  const onSelectCity = useCallback(
    (city) => {
      navigate(
        `/search?cityId=${city.id}&cityName=${encodeURIComponent(city.city || city.name)}&countryCode=${city.countryCode}&countryName=${encodeURIComponent(city.country)}&lat=${city.latitude}&lon=${city.longitude}`,
      );
    },
    [navigate],
  );

  const suggestionList = useMemo(() => suggestions || [], [suggestions]);

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/90">
        <h1 className="text-3xl font-semibold tracking-tight">Find your next destination</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Type a city name to see weather, country details, and add trips.
        </p>

        <div className="mt-6 space-y-3">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Search city</label>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Enter a city name"
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-500/20"
          />
        </div>

        {loading && <div className="mt-4 text-slate-600 dark:text-slate-300">Loading cities…</div>}
        {error && <div className="mt-4 text-sm text-rose-500">{error.message}</div>}

        {suggestionList.length > 0 && (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {suggestionList.map((city) => (
              <li key={city.id}>
                <button
                  type="button"
                  onClick={() => onSelectCity(city)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-left transition hover:border-blue-400 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-500 dark:hover:bg-slate-800"
                >
                  <div className="font-semibold text-slate-900 dark:text-slate-100">{city.city}, {city.region}</div>
                  <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">{city.country}</div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-700 dark:border-slate-700 dark:bg-slate-950/40 dark:text-slate-300">
        <p>
          Saved trips are managed on the <Link to="/trips" className="font-semibold text-blue-600 dark:text-blue-400">Trips page</Link>.
        </p>
      </div>
    </section>
  );
}
