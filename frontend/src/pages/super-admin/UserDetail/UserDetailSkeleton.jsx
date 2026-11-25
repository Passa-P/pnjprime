import pageStyles from './UserDetail.module.css'; 
import styles from './UserDetailSkeleton.module.css';

export default function UserDetailSkeleton() {
  return (
    <div className={pageStyles.container}>
      {/* 1. HEADER CARD SKELETON */}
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
          <div className={`${styles.shimmer} ${styles.btnMedium}`} />
          <div className={`${styles.shimmer} ${styles.btnWide}`} />
        </div>
      </div>

      {/* 2. INFORMASI PERSONAL & INFORMASI AKUN */}
      <div className={pageStyles.twoColumnGrid}>
        {/* Informasi Personal */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={`${styles.shimmer} ${styles.cardTitle}`} />
          </div>
          <div className={styles.cardBody}>
            <div className={styles.infoGrid}>
              {[1, 2, 3, 4, 5, 6, 7].map((item) => (
                <div key={item} className={styles.infoItem}>
                  <div className={`${styles.shimmer} ${styles.infoLabel}`} />
                  <div
                    className={`${styles.shimmer} ${
                      item % 2 === 0
                        ? styles.infoValueShort
                        : styles.infoValueWide
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Informasi Akun */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={`${styles.shimmer} ${styles.cardTitleShort}`} />
          </div>
          <div className={styles.cardBody}>
            <div className={`${styles.shimmer} ${styles.accountBoxLarge}`} />
            <div className={styles.accountRowTwo}>
              <div className={`${styles.shimmer} ${styles.accountBoxSmall}`} />
              <div className={`${styles.shimmer} ${styles.accountBoxSmall}`} />
            </div>
            <div className={`${styles.shimmer} ${styles.accountBoxMedium}`} />
          </div>
        </div>
      </div>

      {/* 3. INFORMASI EKSTERNAL, DOKUMEN, RIWAYAT AKTIVITAS & HAK AKSES */}
      <div className={pageStyles.twoColumnGrid}>
        <div className={pageStyles.leftColumn}>
          {/* Informasi Eksternal */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={`${styles.shimmer} ${styles.cardTitle}`} />
            </div>
            <div className={styles.cardBody}>
              <div className={styles.infoGrid}>
                {[1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className={styles.infoItem}>
                    <div className={`${styles.shimmer} ${styles.infoLabel}`} />
                    <div
                      className={`${styles.shimmer} ${styles.infoValueWide}`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Dokumen */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={`${styles.shimmer} ${styles.cardTitleShort}`} />
            </div>
            <div className={styles.cardBody}>
              <div className={styles.docList}>
                {[1, 2].map((doc) => (
                  <div key={doc} className={styles.docItem}>
                    <div className={styles.docLeft}>
                      <div className={`${styles.shimmer} ${styles.docIcon}`} />
                      <div className={styles.docMeta}>
                        <div
                          className={`${styles.shimmer} ${styles.docTitle}`}
                        />
                        <div className={`${styles.shimmer} ${styles.docSub}`} />
                        <div
                          className={`${styles.shimmer} ${styles.docHint}`}
                        />
                      </div>
                    </div>
                    <div className={styles.docRight}>
                      <div className={`${styles.shimmer} ${styles.docBadge}`} />
                      <div className={`${styles.shimmer} ${styles.docLink}`} />
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.infoItem}>
                <div className={`${styles.shimmer} ${styles.infoLabel}`} />
                <div className={`${styles.shimmer} ${styles.infoValueShort}`} />
              </div>
            </div>
          </div>

          {/* Riwayat Aktivitas */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={`${styles.shimmer} ${styles.cardTitle}`} />
            </div>
            <div className={styles.activityTableHeader}>
              <div className={`${styles.shimmer} ${styles.thShort}`} />
              <div className={`${styles.shimmer} ${styles.thMedium}`} />
              <div className={`${styles.shimmer} ${styles.thWide}`} />
              <div className={`${styles.shimmer} ${styles.thShort}`} />
            </div>
            <div className={styles.activityRows}>
              {[1, 2, 3].map((row) => (
                <div key={row} className={styles.activityRow}>
                  <div className={`${styles.shimmer} ${styles.tdTime}`} />
                  <div className={`${styles.shimmer} ${styles.tdAct}`} />
                  <div className={`${styles.shimmer} ${styles.tdDesc}`} />
                  <div className={`${styles.shimmer} ${styles.tdResult}`} />
                </div>
              ))}
            </div>
            <div className={styles.cardFooter}>
              <div className={`${styles.shimmer} ${styles.footerLink}`} />
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Hak Akses */}
        <div className={pageStyles.rightColumn}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={`${styles.shimmer} ${styles.cardTitleShort}`} />
            </div>
            <div className={styles.cardBody}>
              <div className={`${styles.shimmer} ${styles.infoLabel}`} />
              <div className={styles.moduleChipsGrid}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((chip) => (
                  <div
                    key={chip}
                    className={`${styles.shimmer} ${styles.moduleChip}`}
                  />
                ))}
              </div>
              <div className={styles.divider} />
              <div className={`${styles.shimmer} ${styles.matrixBtn}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}