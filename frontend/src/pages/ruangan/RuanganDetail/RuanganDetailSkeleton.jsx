import pageStyles from './RuanganDetail.module.css';
import styles from './RuanganDetailSkeleton.module.css';

export default function RuanganDetailSkeleton() {
  return (
    <div className={`container ${pageStyles.pageWrapper}`}>
      <div className={pageStyles.detailGrid}>
        {/* Kolom Kiri */}
        <div className={pageStyles.leftColumn}>
          {/* 1. Image Gallery Skeleton */}
          <div className={styles.galleryBox}>
            <div className={`${styles.shimmer} ${styles.badgePlaceholder}`} />
          </div>

          {/* 2. Tabs Card Skeleton */}
          <div className={pageStyles.tabSection}>
            <div className={styles.tabHeaders}>
              <div className={`${styles.shimmer} ${styles.tabItem}`} />
              <div className={`${styles.shimmer} ${styles.tabItem}`} />
              <div className={`${styles.shimmer} ${styles.tabItem}`} />
            </div>
            <div className={styles.divider} />
            <div className={styles.tabBody}>
              <div className={`${styles.shimmer} ${styles.contentTitle}`} />
              <div className={`${styles.shimmer} ${styles.contentLine}`} />
              <div
                className={`${styles.shimmer} ${styles.contentLine} ${styles.shortLine}`}
              />
            </div>
          </div>
        </div>

        {/* Kolom Kanan (Summary & Info) */}
        <div className={`${pageStyles.rightColumn} ${styles.rightGap}`}>
          {/* 3. Booking Summary Card Skeleton */}
          <div className={styles.card}>
            <div className={`${styles.shimmer} ${styles.roomTitle}`} />
            <div
              className={`${styles.shimmer} ${styles.roomTitle} ${styles.halfWidth}`}
            />

            <div className={styles.timeGroup}>
              <div className={`${styles.shimmer} ${styles.subText}`} />
              <div
                className={`${styles.shimmer} ${styles.subText} ${styles.smallWidth}`}
              />
            </div>

            <div className={styles.divider} />

            <div className={`${styles.shimmer} ${styles.pricePlaceholder}`} />
            <div className={`${styles.shimmer} ${styles.buttonPlaceholder}`} />
          </div>

          {/* 4. Informasi Ruangan Card Skeleton */}
          <div className={styles.card}>
            <div className={`${styles.shimmer} ${styles.infoHeader}`} />
            <div className={styles.divider} />

            <div className={styles.infoList}>
              {[1, 2, 3].map((item) => (
                <div key={item} className={styles.infoRow}>
                  <div className={`${styles.shimmer} ${styles.iconBox}`} />
                  <div className={styles.infoTextGroup}>
                    <div className={`${styles.shimmer} ${styles.infoLabel}`} />
                    <div className={`${styles.shimmer} ${styles.infoValue}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
