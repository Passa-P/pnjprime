import { useEffect, useState } from 'react';

/**
 * Memuat daftar katalog sekali saat komponen tampil.
 * `fetcher` harus fungsi yang stabil (didefinisikan di luar komponen).
 */

const catalogCache = new Map();

export default function useCatalogList(fetcher) {
  const [items, setItems] = useState(
    () => catalogCache.get(fetcher)?.data ?? []
  );

  const [loading, setLoading] = useState(() => !catalogCache.has(fetcher));

  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const cached = catalogCache.get(fetcher);

    if (cached?.data) {
      setItems(cached.data);
      setLoading(false);
      return;
    }

    const request = cached?.promise ?? fetcher();

    if (!cached?.promise) {
      catalogCache.set(fetcher, { promise: request });
    }

    request
      .then((data) => {
        const result = Array.isArray(data) ? data : [];

        catalogCache.set(fetcher, { data: result });

        if (!cancelled) {
          setItems(result);
          setError(null);
        }
      })
      .catch(() => {
        if (catalogCache.get(fetcher)?.promise === request) {
          catalogCache.delete(fetcher);
        }

        if (!cancelled) {
          setError('Data belum bisa dimuat. Coba lagi nanti.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [fetcher]);

  return { items, loading, error };
}
