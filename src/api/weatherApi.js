import { apiGet } from './apiClient.js';

const OPEN_WEATHER_BASE = import.meta.env.VITE_OPENWEATHER_BASE_URL || 'https://api.openweathermap.org';

export async function getWeather(lat, lon, config = {}) {
  const key = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (!key) {
    throw new Error('OpenWeatherMap API key missing. Add VITE_OPENWEATHER_API_KEY to .env');
  }

  const params = {
    lat,
    lon,
    units: 'metric',
    appid: key,
  };

  return apiGet(`${OPEN_WEATHER_BASE}/data/2.5/weather`, { params, ...config });
}
