import pageStyles from './CatalogVerificationDetail.module.css'; 
import styles from './CatalogVerificationDetailSkeleton.module.css';

export default function CatalogVerificationDetailSkeleton() {
  return (
    <main className={pageStyles.container}>
      {/* 1. Bagian Atas: Main Preview + 5 Thumbnails & Kartu Identitas */}
      <div className={pageStyles.transparentContainer}>
        <div className={pageStyles.mainGrid}>
          {/* Kolom Kiri: Main Preview + 5 Thumbnail Lengkap */}
          <div className={styles.galleryWrapper}>
            <div className={`${styles.shimmer} ${styles.mainPreview}`} />
            <div className={styles.thumbnailRow}>
              {[1, 2, 3, 4, 5].map((thumb) => (
                <div
                  key={thumb}
                  className={`${styles.shimmer} ${styles.thumbnailBox}`}
                />
              ))}
            </div>
          </div>

          {/* Kolom Kanan: Card Identitas & Pengelompokan */}
          <div className={pageStyles.cardContainer}>
            {/* Header Judul Section */}
            <div className={styles.sectionHeader}>
              <div className={`${styles.shimmer} ${styles.headerIcon}`} />
              <div className={`${styles.shimmer} ${styles.headerTitle}`} />
            </div>

            {/* Kategori Produk */}
            <div className={styles.fieldGroup}>
              <div className={`${styles.shimmer} ${styles.labelShort}`} />
              <div className={`${styles.shimmer} ${styles.categoryValue}`} />
            </div>

            {/* Row 1: Nama lengkap produk & Kode SKU */}
            <div className={styles.twoColGrid}>
              <div className={styles.fieldGroup}>
                <div className={`${styles.shimmer} ${styles.labelMedium}`} />
                <div className={`${styles.shimmer} ${styles.inputBox}`} />
              </div>
              <div className={styles.fieldGroup}>
                <div className={`${styles.shimmer} ${styles.labelMedium}`} />
                <div className={`${styles.shimmer} ${styles.inputBox}`} />
              </div>
            </div>

            {/* Row 2: Jenis Produk (1 Kolom) */}
            <div className={styles.twoColGrid}>
              <div className={styles.fieldGroup}>
                <div className={`${styles.shimmer} ${styles.labelShort}`} />
                <div className={`${styles.shimmer} ${styles.inputBox}`} />
              </div>
            </div>

            {/* Row 3: Status Produk & Durasi PO */}
            <div className={styles.twoColGrid}>
              <div className={styles.fieldGroup}>
                <div className={`${styles.shimmer} ${styles.labelShort}`} />
                <div className={`${styles.shimmer} ${styles.inputBox}`} />
              </div>
              <div className={styles.fieldGroup}>
                <div className={`${styles.shimmer} ${styles.labelWide}`} />
                <div className={`${styles.shimmer} ${styles.inputBox}`} />
              </div>
            </div>

            {/* Tabs (Deskripsi / Spesifikasi) & Textarea */}
            <div className={styles.tabSection}>
              <div className={styles.tabBar}>
                <div className={`${styles.shimmer} ${styles.tabItem}`} />
                <div className={`${styles.shimmer} ${styles.tabItem}`} />
              </div>
              <div className={`${styles.shimmer} ${styles.textareaBox}`} />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Card Pricing / Informasi Harga */}
      <div className={pageStyles.cardContainer}>
        <div className={styles.sectionHeader}>
          <div className={`${styles.shimmer} ${styles.headerIcon}`} />
          <div className={`${styles.shimmer} ${styles.headerTitleShort}`} />
        </div>

        <div className={styles.twoColGrid}>
          <div className={styles.fieldGroup}>
            <div className={`${styles.shimmer} ${styles.labelMedium}`} />
            <div className={`${styles.shimmer} ${styles.inputBox}`} />
          </div>
          <div className={styles.fieldGroup}>
            <div className={`${styles.shimmer} ${styles.labelMedium}`} />
            <div className={`${styles.shimmer} ${styles.inputBox}`} />
          </div>
        </div>
      </div>

      {/* 3. Action Buttons Row */}
      <div className={pageStyles.actionRow}>
        <div className={`${styles.shimmer} ${styles.backBtn}`} />

        <div className={pageStyles.actionGroup}>
          <div className={`${styles.shimmer} ${styles.rejectBtn}`} />
          <div className={`${styles.shimmer} ${styles.verifyBtn}`} />
        </div>
      </div>
    </main>
  );
}