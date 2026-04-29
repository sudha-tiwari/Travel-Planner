import { useEffect, useState } from 'react';

export function useFetch(fetcher, deps = [], enabled = true) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let isActive = true;
    setLoading(true);
    setError(null);

    async function runFetch() {
      try {
        const response = await fetcher();
        if (isActive) {
          setData(response);
        }
      } catch (err) {
        if (isActive) {
          setError(err);
          setData(null);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    runFetch();
    return () => {
      isActive = false;
    };
  }, deps);

  return { data, error, loading };
}
