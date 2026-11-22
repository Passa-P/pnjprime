import pageStyles from './ProdukDetail.module.css';
import styles from './ProdukDetailSkeleton.module.css';

export default function ProdukDetailSkeleton() {
  return (
    <div className={`container ${pageStyles.pageWrapper}`}>
      <div className={pageStyles.detailGrid}>
        {/* Kolom Kiri */}
        <div className={pageStyles.leftColumn}>
          {/* 1. Image Gallery Skeleton (2 Badge Atas Kiri + 1 Badge Status Bawah Kiri) */}
          <div className={styles.galleryBox}>
            <div className={styles.topBadges}>
              <div className={`${styles.shimmer} ${styles.badgePlaceholder}`} />
              <div
                className={`${styles.shimmer} ${styles.badgePlaceholder} ${styles.badgeMedium}`}
              />
            </div>

            <div className={`${styles.shimmer} ${styles.bottomStatusBadge}`} />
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
                className={`${styles.shimmer} ${styles.contentLine} ${styles.subFeatureLine}`}
              />
            </div>
          </div>
        </div>

        {/* Kolom Kanan (Hanya 1 Summary Card) */}
        <div className={pageStyles.rightColumn}>
          <div className={styles.card}>
            <div className={`${styles.shimmer} ${styles.productTitle}`} />
            <div
              className={`${styles.shimmer} ${styles.productTitle} ${styles.shortTitle}`}
            />

            <div className={styles.usageRow}>
              <div className={`${styles.shimmer} ${styles.usageText}`} />
              <div className={`${styles.shimmer} ${styles.usageIcon}`} />
            </div>

            <div className={styles.divider} />

            <div className={`${styles.shimmer} ${styles.pricePlaceholder}`} />
            <div className={`${styles.shimmer} ${styles.buttonPlaceholder}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
