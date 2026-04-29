import { createContext } from 'react';

export const AttractionsContext = createContext(null);

export function AttractionsProvider({ children }) {
  return <AttractionsContext.Provider value={{}}>{children}</AttractionsContext.Provider>;
}
