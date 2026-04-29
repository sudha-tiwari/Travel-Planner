import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Toast from '../../../shared/components/Toast.jsx';
import { getWeather } from '../../../api/weatherApi.js';
import { getCountryInfo } from '../../../api/countryApi.js';
import { getAttractions } from '../../../api/placesApi.js';
import { useFetch } from '../../../hooks/useFetch.js';
import { useContext } from 'react';
import { TripsContext } from '../../trips/contexts/TripsContext.jsx';

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const { saveTrip } = useContext(TripsContext);

  const cityName = searchParams.get('cityName') || '';
  const countryName = searchParams.get('countryName') || '';
  const countryCode = searchParams.get('countryCode') || '';
  const lat = parseFloat(searchParams.get('lat') || '0');
  const lon = parseFloat(searchParams.get('lon') || '0');
  const cityId = searchParams.get('cityId') || '';
  const [toastMessage, setToastMessage] = useState('');

  const hasLocation = Boolean(lat && lon && cityName && countryCode);

  const { data: weather, loading: weatherLoading, error: weatherError } = useFetch(
    () => getWeather(lat, lon),
    [lat, lon],
    hasLocation,
  );
  const { data: country, loading: countryLoading, error: countryError } = useFetch(
    () => getCountryInfo(countryCode),
    [countryCode],
    Boolean(countryCode),
  );
  const { data: attractions, loading: attractionsLoading, error: attractionsError } = useFetch(
    () => getAttractions(lat, lon),
    [lat, lon],
    hasLocation,
  );

  useEffect(() => {
    if (!toastMessage) return;
    const timeoutId = window.setTimeout(() => setToastMessage(''), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  const onSaveTrip = useCallback(() => {
    if (!weather || !country) return;
    saveTrip({
      id: `${cityId}-${Date.now()}`,
      cityName,
      countryName,
      lat,
      lon,
      savedAt: new Date().toISOString(),
      weather: {
        description: weather.weather?.[0]?.description || 'N/A',
        temperature: weather.main?.temp,
      },
      country: {
        region: country.region,
        population: country.population,
      },
    });
    setToastMessage('Trip saved successfully!');
  }, [cityId, cityName, countryName, lat, lon, saveTrip, weather, country]);

  const statusMessage = useMemo(() => {
    if (!hasLocation) {
      return 'Search a city from the home page to see results here.';
    }
    if (weatherLoading || countryLoading || attractionsLoading) {
      return 'Loading details...';
    }
    return null;
  }, [countryLoading, hasLocation, attractionsLoading, weatherLoading]);

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/90">
        <h1 className="text-3xl font-semibold">Search results</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">City details and API responses for your selected destination.</p>

        {!hasLocation ? (
          <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-slate-700 dark:border-slate-700 dark:bg-slate-950/40 dark:text-slate-300">
            {statusMessage}
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Destination details</h2>
                <p className="mt-2 text-slate-600 dark:text-slate-400">City details, weather, country data, and attractions.</p>
              </div>
              <button
                type="button"
                onClick={onSaveTrip}
                className="rounded-full bg-green-600 px-4 py-2 text-sm text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                disabled={!weather || !country}
              >
                Save trip
              </button>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-6">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800">
                  <h2 className="text-xl font-semibold">{cityName}, {countryName}</h2>
                  <p className="mt-2 text-slate-600 dark:text-slate-400">Coordinates: {lat.toFixed(2)}, {lon.toFixed(2)}</p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800">
                  <h2 className="text-xl font-semibold">Weather</h2>
                  {weatherLoading ? (
                    <p className="mt-4 text-slate-600 dark:text-slate-300">Loading weather…</p>
                  ) : weatherError ? (
                    <p className="mt-4 text-rose-500">{weatherError.message}</p>
                  ) : weather ? (
                    <div className="mt-4 space-y-2 text-slate-700 dark:text-slate-200">
                      <div>Temperature: {weather.main?.temp}°C</div>
                      <div>Feels like: {weather.main?.feels_like}°C</div>
                      <div>Condition: {weather.weather?.[0]?.description}</div>
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800">
                  <h2 className="text-xl font-semibold">Country info</h2>
                  {countryLoading ? (
                    <p className="mt-4 text-slate-600 dark:text-slate-300">Loading country data…</p>
                  ) : countryError ? (
                    <p className="mt-4 text-rose-500">{countryError.message}</p>
                  ) : country ? (
                    <div className="mt-4 space-y-2 text-slate-700 dark:text-slate-200">
                      <div>Region: {country.region}</div>
                      <div>Population: {country.population.toLocaleString()}</div>
                      <div>Capital: {country.capital?.[0] || 'N/A'}</div>
                    </div>
                  ) : null}
                </div>

                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800">
                  <h2 className="text-xl font-semibold">Attractions</h2>
                  {attractionsLoading ? (
                    <p className="mt-4 text-slate-600 dark:text-slate-300">Loading attractions…</p>
                  ) : attractionsError ? (
                    <p className="mt-4 text-rose-500">{attractionsError.message}</p>
                  ) : attractions?.length ? (
                    <ul className="mt-4 space-y-3 text-slate-700 dark:text-slate-200">
                      {attractions.slice(0, 5).map((place) => (
                        <li key={place.fsq_id} className="rounded-2xl bg-white p-3 shadow-sm dark:bg-slate-900">
                          <div className="font-semibold">{place.name}</div>
                          <div className="text-sm text-slate-500 dark:text-slate-400">{place.location?.address}</div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-slate-600 dark:text-slate-300">No attractions available yet. Check your Foursquare API key or try a larger city.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </section>
  );
}
