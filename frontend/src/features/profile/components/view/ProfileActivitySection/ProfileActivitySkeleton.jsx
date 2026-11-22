import parentStyles from './ProfileActivitySection.module.css';
import styles from './ProfileActivitySkeleton.module.css';

export default function ProfileActivitySkeleton({ count = 5 }) {
  return (
    <div className={parentStyles.activityList}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={parentStyles.activityItem}>
          {/* Ikon Bulat Kiri */}
          <div className={`${styles.shimmer} ${styles.iconCircle}`} />

          {/* Konten Aktivitas */}
          <div className={parentStyles.actContent}>
            <div className={parentStyles.actTitleGroup}>
              <div className={`${styles.shimmer} ${styles.titlePlaceholder}`} />
              <div className={`${styles.shimmer} ${styles.timePlaceholder}`} />
            </div>
            <div className={`${styles.shimmer} ${styles.descPlaceholder}`} />
          </div>
        </div>
      ))}
    </div>
  );
}