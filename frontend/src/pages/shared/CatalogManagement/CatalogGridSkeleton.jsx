import parentStyles from './CatalogManagement.module.css';
import styles from './CatalogGridSkeleton.module.css';

export default function CatalogGridSkeleton({ count = 8 }) {
  return (
    <div className={parentStyles.produkGrid}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={styles.skeletonCard}>
          {/* Bagian Atas: Gambar + Badge Kiri + Tombol Edit/Hapus Kanan */}
          <div className={styles.skeletonImageArea}>
            <div className={styles.skeletonTopLeft}>
              <div className={`${styles.shimmer} ${styles.skeletonBadge}`} />
              <div
                className={`${styles.shimmer} ${styles.skeletonBadge} ${styles.skeletonBadgeSmall}`}
              />
            </div>

            <div className={styles.skeletonTopRight}>
              <div className={`${styles.shimmer} ${styles.skeletonCircleBtn}`} />
              <div className={`${styles.shimmer} ${styles.skeletonCircleBtn}`} />
            </div>

            <div
              className={`${styles.shimmer} ${styles.skeletonBottomBadge}`}
            />
          </div>

          {/* Bagian Bawah: Judul, Kategori, Harga, Deskripsi */}
          <div className={styles.skeletonBody}>
            <div className={`${styles.shimmer} ${styles.skeletonTitle}`} />
            <div
              className={`${styles.shimmer} ${styles.skeletonTitle} ${styles.skeletonTitleShort}`}
            />

            <div className={styles.skeletonCategoryRow}>
              <div className={`${styles.shimmer} ${styles.skeletonMiniIcon}`} />
              <div className={`${styles.shimmer} ${styles.skeletonCategory}`} />
            </div>

            <div className={`${styles.shimmer} ${styles.skeletonPrice}`} />

            <div className={styles.skeletonDescGroup}>
              <div className={`${styles.shimmer} ${styles.skeletonDesc}`} />
              <div
                className={`${styles.shimmer} ${styles.skeletonDesc} ${styles.skeletonDescShort}`}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}