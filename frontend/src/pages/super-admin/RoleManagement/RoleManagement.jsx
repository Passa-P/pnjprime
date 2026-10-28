import styles from './RoleManagement.module.css';

export default function RoleManagement() {
  return (
    <div className={styles.pageWrapper}>
      <div className={styles.mainCard}>
        <h2 className={styles.title}>Manajemen Role</h2>
        <p className={styles.description}>
          Halaman manajemen role dan konfigurasi hak akses sedang dalam tahap
          pengembangan.
        </p>
      </div>
    </div>
  );
}