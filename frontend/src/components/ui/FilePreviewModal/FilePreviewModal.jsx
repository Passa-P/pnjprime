import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, X } from 'lucide-react';
import styles from './FilePreviewModal.module.css';

export default function FilePreviewModal({ open, nama, fetchFile, onDownload, onClose }) {
  const [url, setUrl] = useState('');
  const [tipe, setTipe] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    let objectUrl = '';
    let cancelled = false;
    setLoading(true);
    setError('');
    setUrl('');

    fetchFile()
      .then((blob) => {
        if (cancelled) return;
        objectUrl = window.URL.createObjectURL(blob);
        setTipe(blob.type || '');
        setUrl(objectUrl);
      })
      .catch(() => {
        if (!cancelled) setError('Dokumen gagal dimuat.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      if (objectUrl) window.URL.revokeObjectURL(objectUrl);
      setUrl('');
      setTipe('');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const isImage = /^image\//i.test(tipe);
  const isPdf = /pdf/i.test(tipe);

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3 className={styles.title}>{nama}</h3>
          <div className={styles.actions}>
            {onDownload && (
              <button type="button" className={styles.iconBtn} onClick={onDownload} aria-label="Unduh">
                <Download size={18} />
              </button>
            )}
            <button type="button" className={styles.iconBtn} onClick={onClose} aria-label="Tutup">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className={styles.body}>
          {loading && <p className={styles.info}>Memuat dokumen...</p>}
          {error && <p className={styles.error}>{error}</p>}
          {!loading && !error && url && isImage && (
            <img src={url} alt={nama} className={styles.image} />
          )}
          {!loading && !error && url && isPdf && (
            <iframe title={nama} src={url} className={styles.frame} />
          )}
          {!loading && !error && url && !isImage && !isPdf && (
            <p className={styles.info}>Pratinjau tidak tersedia untuk tipe file ini. Gunakan tombol unduh.</p>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
