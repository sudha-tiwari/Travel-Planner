import { createContext } from 'react';

export const WeatherContext = createContext(null);

export function WeatherProvider({ children }) {
  return <WeatherContext.Provider value={{}}>{children}</WeatherContext.Provider>;
}
