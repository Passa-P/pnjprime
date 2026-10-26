import styles from './UserPersonalInfoCard.module.css';

export default function UserPersonalInfoCard({ user }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Informasi Personal</h3>

      <hr className={styles.divider} />
      
      <div className={styles.gridTwo}>
        <div className={styles.infoGroup}>
          <span className={styles.label}>NAMA LENGKAP</span>
          <span className={styles.value}>{user.name}</span>
        </div>
        <div className={styles.infoGroup}>
          <span className={styles.label}>ID PENGGUNA</span>
          <span className={styles.value}>{user.id}</span>
        </div>
        <div className={styles.infoGroup}>
          <span className={styles.label}>ALAMAT EMAIL</span>
          <span className={styles.value}>{user.email}</span>
        </div>
        <div className={styles.infoGroup}>
          <span className={styles.label}>NOMOR TELEPON</span>
          <span className={styles.value}>{user.phone}</span>
        </div>
        <div className={styles.infoGroup}>
          <span className={styles.label}>NIP/NIM</span>
          <span className={styles.value}>{user.nipNim || '-'}</span>
        </div>
        <div className={styles.infoGroup}>
          <span className={styles.label}>TANGGAL DIBUAT</span>
          <span className={styles.value}>{user.createdAt}</span>
        </div>
      </div>
      <div className={styles.fullRow}>
        <span className={styles.label}>TERAKHIR DIPERBARUI</span>
        <span className={styles.value}>{user.updatedAt}</span>
      </div>
    </div>
  );
}
