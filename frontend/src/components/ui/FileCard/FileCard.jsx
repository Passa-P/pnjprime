import { Download, Loader2 } from 'lucide-react';
import styles from './FileCard.module.css';

export default function FileCard({ nama, onDownload, onView, loading = false }) {
  const ext = (nama?.split('.').pop() || 'FILE').slice(0, 4).toUpperCase();

  return (
    <div className={styles.card}>
      <button
        type="button"
        className={styles.view}
        onClick={onView}
        disabled={!onView}
        title={onView ? 'Lihat file' : nama}
      >
        <span className={styles.badge}>{ext}</span>
        <span className={styles.name}>{nama}</span>
      </button>
      <button
        type="button"
        className={styles.btn}
        onClick={onDownload}
        disabled={loading}
        aria-label={`Unduh ${nama}`}
      >
        {loading ? <Loader2 size={16} className={styles.spin} /> : <Download size={16} />}
      </button>
    </div>
  );
}
