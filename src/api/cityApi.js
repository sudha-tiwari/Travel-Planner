import { apiGet } from './apiClient.js';

const GEO_DB_BASE = import.meta.env.VITE_GEODB_BASE_URL || 'https://wft-geo-db.p.rapidapi.com/v1/geo';
const OPEN_WEATHER_BASE = import.meta.env.VITE_OPENWEATHER_BASE_URL || 'https://api.openweathermap.org';
const OPEN_WEATHER_GEOCODING_BASE = `${OPEN_WEATHER_BASE}/geo/1.0/direct`;

function mapOpenWeatherGeoData(items = []) {
  return items.map((item) => ({
    id: `${item.lat}-${item.lon}`,
    city: item.name,
    region: item.state || '',
    country: item.country,
    countryCode: item.country,
    latitude: item.lat,
    longitude: item.lon,
  }));
}

async function searchCitiesWithGeoDB(query) {
  const key = import.meta.env.VITE_GEODB_API_KEY;
  if (!key) {
    throw new Error('GeoDB API key missing. Add VITE_GEODB_API_KEY to .env');
  }

  const url = `${GEO_DB_BASE}/cities`;
  const params = {
    namePrefix: query,
    limit: 6,
    sort: '-population',
  };

  const result = await apiGet(url, {
    params,
    headers: {
      'X-RapidAPI-Key': key,
      'X-RapidAPI-Host': 'wft-geo-db.p.rapidapi.com',
    },
  });

  return result.data || [];
}

async function searchCitiesWithOpenWeather(query) {
  const key = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (!key) {
    throw new Error('OpenWeatherMap API key missing. Add VITE_OPENWEATHER_API_KEY to .env');
  }

  const params = {
    q: query,
    limit: 6,
    appid: key,
  };

  const result = await apiGet(OPEN_WEATHER_GEOCODING_BASE, { params });
  return mapOpenWeatherGeoData(result || []);
}

export async function searchCities(query) {
  const geoDbKey = import.meta.env.VITE_GEODB_API_KEY;

  if (geoDbKey) {
    try {
      return await searchCitiesWithGeoDB(query);
    } catch (error) {
      if (error?.status === 429 || error?.status === 401) {
        console.warn('GeoDB is rate limited or unauthorized; falling back to OpenWeather geocoding.', error.message);
      } else {
        throw error;
      }
    }
  }

  return searchCitiesWithOpenWeather(query);
}
