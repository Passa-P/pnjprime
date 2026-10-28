import styles from './UserExternalInfoCard.module.css';

export default function UserExternalInfoCard({ externalInfo = {} }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Informasi Eksternal</h3>

      <hr className={styles.divider} />

      <div className={styles.gridTwo}>
        <div className={styles.infoGroup}>
          <span className={styles.label}>TIPE USER</span>
          <span className={styles.value}>{externalInfo.userType || '-'}</span>
        </div>
        <div className={styles.infoGroup}>
          <span className={styles.label}>NO KTP / PASPORT</span>
          <span className={styles.value}>
            {externalInfo.idCardNumber || '-'}
          </span>
        </div>
        <div className={styles.infoGroup}>
          <span className={styles.label}>ALAMAT PRIBADI</span>
          <span className={styles.value}>{externalInfo.address || '-'}</span>
        </div>
        <div className={styles.infoGroup}>
          <span className={styles.label}>NO NPWP</span>
          <span className={styles.value}>{externalInfo.npwpNumber || '-'}</span>
        </div>
      </div>

      <div className={styles.fullRow}>
        <span className={styles.label}>TERAKHIR DIPERBARUI</span>
        <span className={styles.value}>
          {externalInfo.updatedAt || '-'}
        </span>
      </div>
    </div>
  );
}