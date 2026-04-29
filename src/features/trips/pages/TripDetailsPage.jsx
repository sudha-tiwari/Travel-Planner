import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useContext } from 'react';
import { TripsContext } from '../contexts/TripsContext.jsx';

export default function TripDetailsPage() {
  const { tripId } = useParams();
  const { getTrip } = useContext(TripsContext);
  const trip = getTrip(tripId);

  const details = useMemo(
    () => trip || null,
    [trip],
  );

  if (!details) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/90">
        <h1 className="text-3xl font-semibold">Trip not found</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">Open the home page and save a trip first.</p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-green-600 px-5 py-2 text-white hover:bg-green-700"
        >
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/90">
        <h1 className="text-3xl font-semibold">{details.cityName}, {details.countryName}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Saved on {new Date(details.savedAt).toLocaleDateString()}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800">
          <h2 className="text-xl font-semibold">Weather summary</h2>
          <div className="mt-4 space-y-3 text-slate-700 dark:text-slate-200">
            <div>Description: {details.weather.description}</div>
            <div>Temperature: {details.weather.temperature}°C</div>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800">
          <h2 className="text-xl font-semibold">Country details</h2>
          <div className="mt-4 space-y-3 text-slate-700 dark:text-slate-200">
            <div>Region: {details.country.region}</div>
            <div>Population: {details.country.population?.toLocaleString()}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
