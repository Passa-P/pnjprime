import styles from './ActivityLogs.module.css';

export default function ActivityLogs() {
  return (
    <div className={styles.pageWrapper}>
      <div className={styles.mainCard}>
        <h2 className={styles.title}>Daftar Log Aktivitas</h2>
        <p className={styles.description}>
          Halaman log aktivitas sedang dalam tahap pengembangan.
        </p>
      </div>
    </div>
  );
}