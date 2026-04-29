import { apiGet } from './apiClient.js';

const FOURSQUARE_BASE = import.meta.env.VITE_FOURSQUARE_BASE_URL || 'https://api.foursquare.com/v3/places/search';

export async function getAttractions(lat, lon) {
  const key = import.meta.env.VITE_FOURSQUARE_API_KEY;
  if (!key) {
    throw new Error('Foursquare API key missing. Add VITE_FOURSQUARE_API_KEY to .env');
  }

  const params = {
    ll: `${lat},${lon}`,
    limit: 10,
    radius: 10000,
    sort: 'POPULARITY',
    categories: '16000',
  };

  const result = await apiGet(FOURSQUARE_BASE, {
    params,
    headers: {
      Authorization: key,
      Accept: 'application/json',
    },
  });

  return result.results || [];
}
