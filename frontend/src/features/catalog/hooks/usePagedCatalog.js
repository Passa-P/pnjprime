import { useEffect, useState } from 'react';

export default function usePagedCatalog(fetcher, initial = {}) {
  const [params, setParams] = useState({ urut: 'rekomendasi', page: 1, ...initial });
  const [state, setState] = useState({ items: [], total: 0, lastPage: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    // jeda 300 ms supaya mengetik di kolom cari tidak memanggil API tiap huruf
    const timer = setTimeout(() => {
      fetcher(params)
        .then((res) => !cancelled && setState(res))
        .catch(() => !cancelled && setError('Data belum bisa dimuat. Coba lagi nanti.'))
        .finally(() => !cancelled && setLoading(false));
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [fetcher, params]);

  // ubah filter apa pun -> kembali ke halaman 1
  const update = (patch) => setParams((p) => ({ ...p, page: 1, ...patch }));
  const setPage = (page) => setParams((p) => ({ ...p, page }));

  return { ...state, params, loading, error, update, setPage };
}