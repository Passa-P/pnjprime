import { useEffect, useState } from 'react';

/**
 * Memuat satu item katalog berdasarkan id.
 * `fetcher` harus fungsi yang stabil (didefinisikan di luar komponen).
 */
export default function useCatalogDetail(fetcher, id) {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(null);
    setItem(null);

    fetcher(id)
      .then((data) => {
        if (!cancelled) setItem(data);
      })
      .catch(() => {
        if (!cancelled) setError('Data tidak ditemukan atau belum bisa dimuat.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [fetcher, id]);

  return { item, loading, error };
}
