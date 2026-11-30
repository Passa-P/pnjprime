import { useEffect, useState } from 'react';
import { Download, FileText } from 'lucide-react';
import Button from '@/components/ui/Button/Button';
import apiClient from '@/lib/apiClient';
import styles from './KontrakPreview.module.css';

export default function KontrakPreview({ idPengajuan, onBack, onApproved }) {
  const [blobUrl, setBlobUrl] = useState('');
  const [isPdf, setIsPdf] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let url = '';
    apiClient
      .get(`/pengajuan-layanan/${idPengajuan}/kontrak`, { responseType: 'blob' })
      .then((res) => {
        const tipe = res.headers?.['content-type'] || res.data?.type || '';
        setIsPdf(/pdf/i.test(tipe));
        url = window.URL.createObjectURL(res.data);
        setBlobUrl(url);
      })
      .catch(() => setLoadError('Kontrak gagal dimuat.'))
      .finally(() => setLoading(false));
    return () => {
      if (url) window.URL.revokeObjectURL(url);
    };
  }, [idPengajuan]);

  const setujui = async () => {
    setError('');
    try {
      setSubmitting(true);
      await apiClient.post(`/pengajuan-layanan/${idPengajuan}/setujui-kontrak`);
      onApproved?.();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menyimpan persetujuan.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.wrap}>
      <h3>Kontrak Pesanan</h3>
      <p className={styles.hint}>Baca kontrak berikut sebelum melanjutkan ke pembayaran.</p>

      {loading && <p>Memuat kontrak...</p>}
      {loadError && <p className={styles.error}>{loadError}</p>}

      {!loading && !loadError && (isPdf ? (
        <iframe title="Pratinjau kontrak" src={blobUrl} className={styles.frame} />
      ) : (
        <div className={styles.fallback}>
          <FileText size={32} />
          <p>Pratinjau hanya tersedia untuk PDF. Unduh kontrak untuk membacanya.</p>
          <a href={blobUrl} download="kontrak" className={styles.dl}>
            <Download size={16} /> Unduh Kontrak
          </a>
        </div>
      ))}

      <label className={styles.agree}>
        <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
        Saya telah membaca dan menyetujui kontrak ini.
      </label>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.actions}>
        <Button variant="outlineYellowDarkText" onClick={onBack} disabled={submitting}>
          Kembali
        </Button>
        <Button
          variant="yellowDarkText"
          onClick={setujui}
          disabled={!agreed || submitting || Boolean(loadError) || loading}
        >
          {submitting ? 'Menyimpan...' : 'Setujui & Lanjut Bayar'}
        </Button>
      </div>
    </div>
  );
}