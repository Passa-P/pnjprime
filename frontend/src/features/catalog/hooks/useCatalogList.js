import { useEffect, useState } from 'react';

/**
 * Memuat daftar katalog sekali saat komponen tampil.
 * `fetcher` harus fungsi yang stabil (didefinisikan di luar komponen).
 */
export default function useCatalogList(fetcher) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fetcher()
      .then((data) => {
        if (!cancelled) setItems(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!cancelled) setError('Data belum bisa dimuat. Coba lagi nanti.');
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
