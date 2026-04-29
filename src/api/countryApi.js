import { apiGet } from './apiClient.js';

const REST_COUNTRIES_BASE = import.meta.env.VITE_RESTCOUNTRIES_BASE_URL || 'https://restcountries.com/v3.1';

function buildCountryUrl(code) {
  const base = REST_COUNTRIES_BASE.replace(/\/+$/, '');
  if (base.endsWith('/alpha')) {
    return `${base}/${encodeURIComponent(code)}`;
  }
  return `${base}/alpha/${encodeURIComponent(code)}`;
}

export async function getCountryInfo(code) {
  if (!code) {
    throw new Error('Country code is required.');
  }

  const url = buildCountryUrl(code);
  const result = await apiGet(url);
  return Array.isArray(result) ? result[0] : result;
}
