import { useEffect, useState } from 'react';
import apiClient from '@/lib/apiClient';

const EMPTY = { value: '', label: 'Belum ditentukan (diisi saat verifikasi)' };

// Opsi dropdown pajak aktif. Hanya memanggil API kalau enabled = true.
export default function usePajakOptions(enabled = false) {
  const [options, setOptions] = useState([EMPTY]);

  useEffect(() => {
    if (!enabled) return;
    let alive = true;

    apiClient
      .get('/pajak-aktif')
      .then((res) => {
        if (!alive) return;
        const list = res.data?.data ?? [];
        setOptions([
          EMPTY,
          ...list.map((p) => ({
            value: String(p.id_pajak),
            label: `${p.nama_pajak} (${Number(p.persentase_pajak)}%)`,
          })),
        ]);
      })
      .catch(() => {
        if (alive) setOptions([{ value: '', label: 'Gagal memuat pajak' }]);
      });

    return () => {
      alive = false;
    };
  }, [enabled]);

  return options;
}