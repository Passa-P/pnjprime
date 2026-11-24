import { Image as ImageIcon } from 'lucide-react';
import Badge from '@/components/ui/Badge/Badge';
import styles from './UserDocumentsCard.module.css';

export default function UserDocumentsCard({ documents = [] }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Dokumen Saya</h3>

      <div className={styles.documentList}>
        {documents.length === 0 ? (
          <div className={styles.emptyState}>
            <ImageIcon size={28} color="var(--color-blue)" />
            <span>Belum ada dokumen yang diunggah.</span>
          </div>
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
                    {doc.fileAvailable
                      ? 'File tersedia'
                      : 'File tidak tersedia'}
                  </span>
                </div>
              </div>

              <div className={styles.docRight}>
                <Badge variant="success" className={styles.badgeSuccess}>
                  {doc.status}
                </Badge>
                <a
                  href={doc.downloadUrl || '#'}
                  className={styles.downloadLink}
                >
                  Download
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
