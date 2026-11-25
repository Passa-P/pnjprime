import pageStyles from './UserEdit.module.css';
import styles from './UserEditSkeleton.module.css';

export default function UserEditSkeleton() {
  return (
    <div className={pageStyles.container}>
      {/* 1. HEADER CARD SKELETON (Variant Edit: 3 Tombol Kanan) */}
      <div className={styles.headerCard}>
        <div className={styles.headerLeft}>
          <div className={`${styles.shimmer} ${styles.avatarCircle}`} />
          <div className={styles.headerMeta}>
            <div className={styles.nameRow}>
              <div className={`${styles.shimmer} ${styles.userName}`} />
              <div className={`${styles.shimmer} ${styles.statusPill}`} />
            </div>
            <div className={`${styles.shimmer} ${styles.userIdText}`} />
            <div className={styles.badgeRow}>
              <div className={`${styles.shimmer} ${styles.roleChip}`} />
              <div className={`${styles.shimmer} ${styles.categoryChip}`} />
            </div>
          </div>
        </div>

        <div className={styles.headerActions}>
          <div className={`${styles.shimmer} ${styles.btnShort}`} />
          <div className={`${styles.shimmer} ${styles.btnMedium}`} />
          <div className={`${styles.shimmer} ${styles.btnWide}`} />
        </div>
      </div>

      {/* 2. FORM INFORMASI PERSONAL SKELETON */}
      <div className={styles.formCard}>
        <div className={styles.cardHeader}>
          <div className={`${styles.shimmer} ${styles.cardTitle}`} />
          <div className={`${styles.shimmer} ${styles.editIcon}`} />
        </div>

        <div className={styles.cardBody}>
          {/* 3 Baris Input 2 Kolom (Nama & ID, Email & No Telp, No KTP & No NPWP) */}
          <div className={styles.twoColGrid}>
            {[1, 2, 3, 4, 5, 6].map((field) => (
              <div key={field} className={styles.fieldGroup}>
                <div className={`${styles.shimmer} ${styles.fieldLabel}`} />
                <div className={`${styles.shimmer} ${styles.inputBox}`} />
              </div>
            ))}
          </div>

          {/* Full-width Textarea Alamat */}
          <div className={styles.fieldGroup}>
            <div
              className={`${styles.shimmer} ${styles.fieldLabel} ${styles.labelShort}`}
            />
            <div className={`${styles.shimmer} ${styles.textareaBox}`} />
          </div>
        </div>
      </div>

      {/* 3. FORM INFORMASI AKUN SKELETON */}
      <div className={styles.formCard}>
        <div className={styles.cardHeader}>
          <div className={`${styles.shimmer} ${styles.cardTitleShort}`} />
          <div className={`${styles.shimmer} ${styles.editIcon}`} />
        </div>

        <div className={styles.cardBody}>
          {/* Full-width Select Role + Helper Text */}
          <div className={styles.fieldGroup}>
            <div
              className={`${styles.shimmer} ${styles.fieldLabel} ${styles.labelShort}`}
            />
            <div className={`${styles.shimmer} ${styles.inputBox}`} />
            <div className={`${styles.shimmer} ${styles.helperText}`} />
          </div>

          {/* 2 Kolom: Password Baru & Konfirmasi Password */}
          <div className={styles.twoColGrid}>
            <div className={styles.fieldGroup}>
              <div
                className={`${styles.shimmer} ${styles.fieldLabel} ${styles.labelWide}`}
              />
              <div className={`${styles.shimmer} ${styles.inputBox}`} />
            </div>
            <div className={styles.fieldGroup}>
              <div className={`${styles.shimmer} ${styles.fieldLabel}`} />
              <div className={`${styles.shimmer} ${styles.inputBox}`} />
            </div>
          </div>

          {/* Status Akun Toggle Box */}
          <div className={styles.fieldGroup}>
            <div
              className={`${styles.shimmer} ${styles.fieldLabel} ${styles.labelWide}`}
            />
            <div className={`${styles.shimmer} ${styles.statusSwitchBox}`} />
          </div>
        </div>
      </div>

      {/* 4. ACTION CARD BOTTOM SKELETON */}
      <div className={pageStyles.actionCard}>
        <div className={`${styles.shimmer} ${styles.cancelBtn}`} />
        <div className={`${styles.shimmer} ${styles.saveBtn}`} />
      </div>
    </div>
  );
}