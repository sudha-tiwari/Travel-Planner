import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Toast from '../../../shared/components/Toast.jsx';
import { TripsContext } from '../contexts/TripsContext.jsx';

export default function TripsPage() {
  const { trips, deleteTrip } = useContext(TripsContext);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!toastMessage) return;
    const timeoutId = window.setTimeout(() => setToastMessage(''), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  const handleDeleteTrip = (tripId) => {
    deleteTrip(tripId);
    setToastMessage('Trip deleted successfully.');
  };

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/90">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold">Saved trips</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Review your saved destinations and open saved trip details.</p>
          </div>
          <Link
            to="/search"
            className="inline-flex items-center rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
          >
            Search a new city
          </Link>
        </div>
      </div>

      {trips.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-slate-700 dark:border-slate-700 dark:bg-slate-950/40 dark:text-slate-300">
          <p>No trips saved yet. Use the search page to find a city and save your first trip.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {trips.map((trip) => (
            <div
              key={trip.id}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:border-blue-400 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-500 dark:hover:bg-slate-900"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <Link
                  to={`/trips/${trip.id}`}
                  className="flex-1 text-left"
                >
                  <div className="text-xl font-semibold text-slate-900 dark:text-slate-100">{trip.cityName}, {trip.countryName}</div>
                  <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">Saved on {new Date(trip.savedAt).toLocaleDateString()}</div>
                </Link>
                <div className="flex items-center gap-3">
                  <Link
                    to={`/trips/${trip.id}`}
                    className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-200"
                  >
                    View
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDeleteTrip(trip.id)}
                    className="rounded-full bg-rose-600 px-3 py-1 text-sm font-medium text-white transition hover:bg-rose-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </section>
  );
}
