import { createContext, useCallback, useEffect, useMemo, useState } from 'react';

export const TripsContext = createContext(null);
const STORAGE_KEY = 'travel_planner_saved_trips';

export function TripsProvider({ children }) {
  const [trips, setTrips] = useState(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return [];
    }
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  }, [trips]);

  const saveTrip = useCallback((trip) => {
    setTrips((current) => {
      if (current.some((item) => item.id === trip.id)) {
        return current;
      }
      return [trip, ...current];
    });
  }, []);

  const deleteTrip = useCallback((tripId) => {
    setTrips((current) => current.filter((trip) => trip.id !== tripId));
  }, []);

  const getTrip = useCallback((id) => trips.find((trip) => trip.id === id), [trips]);

  const value = useMemo(() => ({ trips, saveTrip, deleteTrip, getTrip }), [trips, saveTrip, deleteTrip, getTrip]);

  return <TripsContext.Provider value={value}>{children}</TripsContext.Provider>;
}
