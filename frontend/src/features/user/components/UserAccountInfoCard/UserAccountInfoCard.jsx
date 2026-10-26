import { Clock } from 'lucide-react';
import styles from './UserAccountInfoCard.module.css';

export default function UserAccountInfoCard({ user }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Informasi Akun</h3>

      <hr className={styles.divider} />

      <div className={styles.roleBox}>
        <span className={styles.label}>ROLE SAAT INI</span>
        <div className={styles.roleContent}>
          <span className={styles.roleTitle}>{user.role}</span>
          <span className={styles.roleDesc}>{user.roleDescription}</span>
        </div>
      </div>

      <div className={styles.gridTwo}>
        <div className={styles.statusBox}>
          <span className={styles.label}>STATUS AKUN</span>
          <span
            className={
              user.status === 'active'
                ? styles.statusTextActive
                : styles.statusTextInactive
            }
          >
            {user.status === 'active' ? 'Aktif' : 'Nonaktif'}
          </span>
        </div>
        <div className={styles.statusBox}>
          <span className={styles.label}>METODE AKTIVASI</span>
          <span className={styles.valueText}>{user.activationMethod}</span>
        </div>
      </div>

      <div className={styles.loginBox}>
        <span className={styles.label}>TERAKHIR LOGIN</span>
        <div className={styles.loginRow}>
          <Clock size={16} color="var(--color-blue)" />
          <span className={styles.loginTime}>{user.lastLogin}</span>
        </div>
        <span className={styles.ipAddress}>IP Address: {user.ipAddress}</span>
      </div>
    </div>
  );
}
