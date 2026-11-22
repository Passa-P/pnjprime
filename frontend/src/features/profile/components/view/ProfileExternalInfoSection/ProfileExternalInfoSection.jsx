import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import styles from './ProfileExternalInfoSection.module.css';

export default function ProfileExternalInfoSection({ profileData }) {
  const navigate = useNavigate();

  return (
    <div className={styles.sectionCard}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Informasi Eksternal</h2>
        <button
          type="button"
          className={styles.btnEditLink}
          onClick={() => navigate(`${ROUTES.PROFILE_EDIT}#informasi-eksternal`)}
        >
          Edit
        </button>
      </div>

      <div className={styles.infoGrid}>
        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Tipe User</span>
          <span className={styles.infoValue}>
            {profileData?.userType || 'Individual'}
          </span>
        </div>

        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Nomor KTP / Pasport</span>
          <span className={styles.infoValue}>
            {profileData?.identityNumber || '5555555'}
          </span>
        </div>

        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Alamat Pribadi</span>
          <span className={styles.infoValue}>
            {profileData?.address || 'Jl. Keramat'}
          </span>
        </div>

        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Nomor NPWP</span>
          <span className={styles.infoValue}>
            {profileData?.npwpNumber || '5555555'}
          </span>
        </div>
      </div>
    </div>
  );
}
