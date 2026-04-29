import { Suspense, useEffect, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './features/auth/contexts/AuthContext.jsx';
import { SearchProvider } from './features/search/contexts/SearchContext.jsx';
import { TripsProvider } from './features/trips/contexts/TripsContext.jsx';
import { PreferencesProvider } from './features/preferences/contexts/PreferencesContext.jsx';
import { WeatherProvider } from './features/weather/contexts/WeatherContext.jsx';
import { CountryProvider } from './features/country/contexts/CountryContext.jsx';
import { AttractionsProvider } from './features/attractions/contexts/AttractionsContext.jsx';
import { setGlobalErrorHandler } from './api/apiClient.js';
import HomePage from './features/search/pages/HomePage.jsx';
import SearchResultsPage from './features/search/pages/SearchResultsPage.jsx';
import TripDetailsPage from './features/trips/pages/TripDetailsPage.jsx';
const TripsPage = lazy(() => import('./features/trips/pages/TripsPage.jsx'));
import LoginPage from './features/auth/pages/LoginPage.jsx';
import SignupPage from './features/auth/pages/SignupPage.jsx';
import ProtectedRoute from './features/auth/components/ProtectedRoute.jsx';
import PageShell from './shared/components/PageShell.jsx';

function App() {
  useEffect(() => {
    setGlobalErrorHandler((error) => {
      console.error('API error:', error?.message || error);
    });
  }, []);

  return (
    <AuthProvider>
      <PreferencesProvider>
        <TripsProvider>
          <SearchProvider>
            <WeatherProvider>
              <CountryProvider>
                <AttractionsProvider>
                  <BrowserRouter>
                    <PageShell>
                      <Routes>
                        <Route path="/" element={<Navigate to="/login" replace />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/signup" element={<SignupPage />} />
                        <Route
                          path="/home"
                          element={
                            <ProtectedRoute>
                              <HomePage />
                            </ProtectedRoute>
                          }
                        />
                        <Route
                          path="/search"
                          element={
                            <ProtectedRoute>
                              <SearchResultsPage />
                            </ProtectedRoute>
                          }
                        />
                        <Route
                          path="/trips"
                          element={
                            <ProtectedRoute>
                              <Suspense fallback={<div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">Loading saved trips…</div>}>
                                <TripsPage />
                              </Suspense>
                            </ProtectedRoute>
                          }
                        />
                        <Route
                          path="/trips/:tripId"
                          element={
                            <ProtectedRoute>
                              <TripDetailsPage />
                            </ProtectedRoute>
                          }
                        />
                        <Route path="*" element={<Navigate to="/" replace />} />
                      </Routes>
                    </PageShell>
                  </BrowserRouter>
                </AttractionsProvider>
              </CountryProvider>
            </WeatherProvider>
          </SearchProvider>
        </TripsProvider>
      </PreferencesProvider>
    </AuthProvider>
  );
}

export default App;
