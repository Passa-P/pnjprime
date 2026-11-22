import { useEffect, useState } from 'react';

/**
 * Memuat daftar katalog sekali saat komponen tampil.
 * `fetcher` harus fungsi yang stabil (didefinisikan di luar komponen).
 */

const catalogCache = new Map();

const isSameData = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export default function useCatalogList(fetcher) {
  const [items, setItems] = useState(
    () => catalogCache.get(fetcher)?.data ?? []
  );

  const [loading, setLoading] = useState(
    () => !catalogCache.get(fetcher)?.data
  );

  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const cached = catalogCache.get(fetcher);
    const previousData = cached?.data ?? null;

    if (previousData !== null) {
      setItems(previousData);
      setLoading(false);
    } else {
      setLoading(true);
    }

    const request = cached?.promise ?? fetcher();

    if (!cached?.promise) {
      catalogCache.set(fetcher, {
        data: previousData,
        promise: request,
      });
    }

    request
      .then((data) => {
        const result = Array.isArray(data) ? data : [];

        catalogCache.set(fetcher, { data: result });

        if (cancelled) return;

        if (previousData === null || !isSameData(previousData, result)) {
          setItems(result);
        }

        setError(null);
      })
      .catch(() => {
        if (cancelled) return;

        if (previousData === null) {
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
