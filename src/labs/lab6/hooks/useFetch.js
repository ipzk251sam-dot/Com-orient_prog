import { useState, useEffect } from 'react';

export function useFetch(url, { cachedData = null, onCache = null } = {}) {
  const [data, setData] = useState(cachedData);
  const [loading, setLoading] = useState(Boolean(url) && !cachedData);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) {
      setLoading(false);
      return;
    }

    if (cachedData) {
      setData(cachedData);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Помилка HTTP: ${res.status}`);
        }
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
        if (typeof onCache === 'function') {
          onCache(url, json);
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Не вдалося завантажити дані');
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [url, cachedData, onCache]);

  return { data, loading, error };
}