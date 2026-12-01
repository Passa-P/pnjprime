import { Image as ImageIcon } from 'lucide-react';
import Badge from '@/components/ui/Badge/Badge';
import styles from './UserDocumentsCard.module.css';

export default function UserDocumentsCard({ documents = [], updatedAt = '' }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Dokumen</h3>

      <hr className={styles.divider} />

      <div className={styles.documentList}>
        {documents.length === 0 ? (
          <p style={{ color: 'var(--color-subtitle)', fontSize: '14px', margin: '0.5rem 0' }}>
            Belum ada dokumen yang diunggah.
          </p>
        ) : (
          documents.map((doc) => (
            <div key={doc.id} className={styles.docItem}>
              <div className={styles.docLeft}>
                <div className={styles.iconBox}>
                  <ImageIcon size={20} color="var(--color-blue)" />
                </div>
                <div className={styles.docInfo}>
                  <span className={styles.docName}>{doc.name}</span>
                  <span className={styles.docNumber}>No: {doc.docNumber}</span>
                  <span className={styles.fileStatus}>
                    {doc.fileAvailable ? 'File tersedia' : 'File tidak tersedia'}
                  </span>
                </div>
              </div>

              <div className={styles.docRight}>
                <Badge variant="success" className={styles.badgeSuccess}>
                  {doc.status}
                </Badge>
                {doc.onView ? (
                  <button
                    type="button"
                    className={styles.downloadLink}
                    onClick={doc.onView}
                    disabled={!doc.fileAvailable}
                  >
                    Lihat
                  </button>
                ) : (
                  <a href={doc.downloadUrl || '#'} className={styles.downloadLink}>
                    Download
                  </a>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div className={styles.fullRow}>
        <span className={styles.label}>TERAKHIR DIPERBARUI</span>
        <span className={styles.value}>{updatedAt || '-'}</span>
      </div>
    </div>
  );
}