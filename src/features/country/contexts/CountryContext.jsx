import { createContext } from 'react';

export const CountryContext = createContext(null);

export function CountryProvider({ children }) {
  return <CountryContext.Provider value={{}}>{children}</CountryContext.Provider>;
}
