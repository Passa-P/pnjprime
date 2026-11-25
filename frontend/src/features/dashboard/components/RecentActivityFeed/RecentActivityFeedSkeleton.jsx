import Button from '@/components/ui/Button/Button';
import parentStyles from './RecentActivityFeed.module.css';
import styles from './RecentActivityFeedSkeleton.module.css';

export default function RecentActivityFeedSkeleton({ rows = 4 }) {
  return (
    <div className={parentStyles.card}>
      {/* Header Tetap Asli */}
      <div className={parentStyles.header}>
        <h3>Aktivitas Terbaru</h3>
      </div>

      <hr className={parentStyles.divider} />

      {/* Feed List (4 Baris Skeleton) */}
      <div className={parentStyles.feedList}>
        {Array.from({ length: rows }).map((_, index) => (
          <div key={index} className={parentStyles.feedItem}>
            {/* Lingkaran Ikon */}
            <div className={`${styles.shimmer} ${styles.iconCircle}`} />

            {/* Judul, Deskripsi, & Waktu */}
            <div className={parentStyles.content}>
              <div className={`${styles.shimmer} ${styles.titlePlaceholder}`} />
              <div className={`${styles.shimmer} ${styles.descPlaceholder}`} />
              <div className={`${styles.shimmer} ${styles.timePlaceholder}`} />
            </div>
          </div>
        ))}
      </div>

      <hr className={parentStyles.divider} />

      {/* Tombol Bawah Tetap Asli */}
      <Button variant="default" className={parentStyles.fullLogBtn} disabled>
        LIHAT LOG LENGKAP
      </Button>
    </div>
  );
}