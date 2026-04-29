import axios from 'axios';

let globalErrorHandler = (error) => {
  console.error('[API]', error.message || error);
};

export function setGlobalErrorHandler(handler) {
  globalErrorHandler = handler;
}

const client = axios.create({ timeout: 10000 });

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (globalErrorHandler) {
      globalErrorHandler(error);
    }
    return Promise.reject(error);
  },
);

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function buildFriendlyError(error) {
  const status = error?.response?.status;
  const message =
    status === 429
      ? 'Too many requests. Please wait a moment and try again.'
      : status === 401
      ? 'Unauthorized request. Check your API keys.'
      : status >= 500
      ? 'Server error. Please try again later.'
      : error.message || 'Request failed.';

  const friendlyError = new Error(message);
  friendlyError.status = status;
  return friendlyError;
}

async function retryRequest(requestFn, retries = 2, backoff = 500) {
  try {
    const response = await requestFn();
    return response.data;
  } catch (error) {
    const status = error?.response?.status;

    if (status === 429) {
      throw buildFriendlyError(error);
    }

    if (retries > 0 && (!status || status >= 500)) {
      await delay(backoff);
      return retryRequest(requestFn, retries - 1, backoff * 1.5);
    }

    throw buildFriendlyError(error);
  }
}

export function apiGet(url, config = {}) {
  return retryRequest(() => client.get(url, config));
}
