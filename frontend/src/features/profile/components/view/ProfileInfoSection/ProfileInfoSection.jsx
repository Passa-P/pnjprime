import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes.constants';
import styles from './ProfileInfoSection.module.css';

export default function ProfileInfoSection({ profileData }) {
  const navigate = useNavigate();

  return (
    <div className={styles.sectionCard}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Informasi Dasar</h2>
        <button
          type="button"
          className={styles.btnEditLink}
          onClick={() => navigate(`${ROUTES.PROFILE_EDIT}#informasi-dasar`)}
        >
          Edit
        </button>
      </div>

      <div className={styles.infoGrid}>
        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Nama Lengkap</span>
          <span className={styles.infoValue}>{profileData.fullName}</span>
        </div>

        {/* <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Username</span>
          <span className={styles.infoValue}>{profileData.username}</span>
        </div> */}

        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Jurusan</span>
          <span className={styles.infoValue}>{profileData.jurusan}</span>
        </div>

        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Email</span>
          <span className={styles.infoValue}>{profileData.email}</span>
        </div>

        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Nomor Telepon</span>
          <span className={styles.infoValue}>{profileData.phone}</span>
        </div>

        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>NIP / NIM</span>
          <span className={styles.infoValue}>{profileData.nipNim}</span>
        </div>

        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Bergabung</span>
          <span className={styles.infoValue}>{profileData.joinedDate}</span>
        </div>
      </div>
    </div>
  );
}
