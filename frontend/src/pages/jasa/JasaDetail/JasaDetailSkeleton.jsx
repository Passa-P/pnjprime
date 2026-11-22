import pageStyles from './JasaDetail.module.css'; 
import styles from './JasaDetailSkeleton.module.css';

export default function JasaDetailSkeleton() {
  return (
    <div className={`container ${pageStyles.pageWrapper}`}>
      <div className={pageStyles.detailGrid}>
        {/* Kolom Kiri */}
        <div className={pageStyles.leftColumn}>
          {/* 1. Image Gallery Skeleton (2 Badge Atas Kiri) */}
          <div className={styles.galleryBox}>
            <div className={styles.topBadges}>
              <div className={`${styles.shimmer} ${styles.badgePrimary}`} />
              <div className={`${styles.shimmer} ${styles.badgeSecondary}`} />
            </div>
          </div>

          {/* 2. Konten Judul & Deskripsi (Tanpa Card/Tabs) */}
          <div className={styles.descriptionSection}>
            <div className={`${styles.shimmer} ${styles.mainTitle}`} />
            <div className={`${styles.shimmer} ${styles.subHeading}`} />

            <div className={styles.paragraphGroup}>
              <div className={`${styles.shimmer} ${styles.contentLine}`} />
              <div
                className={`${styles.shimmer} ${styles.contentLine} ${styles.shortLine}`}
              />
            </div>
          </div>
        </div>

        {/* Kolom Kanan (Summary Card) */}
        <div className={pageStyles.rightColumn}>
          <div className={styles.card}>
            {/* Judul Layanan */}
            <div className={`${styles.shimmer} ${styles.serviceTitle}`} />
            <div
              className={`${styles.shimmer} ${styles.serviceTitle} ${styles.mediumTitle}`}
            />

            <div className={styles.divider} />

            {/* 2 Baris Info Kategori & Jurusan */}
            <div className={styles.infoList}>
              <div className={styles.infoRow}>
                <div className={`${styles.shimmer} ${styles.iconBox}`} />
                <div className={`${styles.shimmer} ${styles.infoText}`} />
              </div>
              <div className={styles.infoRow}>
                <div className={`${styles.shimmer} ${styles.iconBox}`} />
                <div
                  className={`${styles.shimmer} ${styles.infoText} ${styles.shortInfoText}`}
                />
              </div>
            </div>

            {/* Pill Keterangan Harga & Tombol Aksi */}
            <div className={`${styles.shimmer} ${styles.priceBanner}`} />
            <div className={`${styles.shimmer} ${styles.buttonPlaceholder}`} />
          </div>
        </div>
      </div>
    </div>
  );
}