import pageStyles from './RuanganBooking.module.css'; // Sesuaikan path CSS halaman RuanganBooking
import styles from './RuanganBookingSkeleton.module.css';

export default function RuanganBookingSkeleton({ isAdmin = false }) {
  return (
    <div className={pageStyles.pageWrapper}>
      <div className={styles.bookingGrid}>
        {/* Kolom Kiri */}
        <div className={styles.leftColumn}>
          {/* 1. Stepper Card Skeleton (4 Step sesuai STEP_LABELS RuanganBooking) */}
          {!isAdmin && (
            <div className={styles.stepperCard}>
              <div className={styles.stepperTrack}>
                {[1, 2, 3, 4].map((step, index) => (
                  <div key={step} className={styles.stepItemWrapper}>
                    <div className={styles.stepNode}>
                      <div className={`${styles.shimmer} ${styles.stepCircle}`} />
                      <div className={`${styles.shimmer} ${styles.stepLabel}`} />
                    </div>
                    {index < 3 && <div className={styles.stepLine} />}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. Detail Booking Form Card Skeleton */}
          <div className={styles.card}>
            <div className={`${styles.shimmer} ${styles.sectionTitle}`} />
            <div className={`${styles.shimmer} ${styles.sectionSubtitle}`} />

            {/* Box Info Ruangan Terpilih */}
            <div className={styles.selectedRoomBox}>
              <div className={`${styles.shimmer} ${styles.selectedRoomTitle}`} />
              <div className={`${styles.shimmer} ${styles.selectedRoomType}`} />
            </div>

            {/* Form Fields (Single Column Stack) */}
            <div className={styles.formStack}>
              {[1, 2, 3, 4, 5].map((field) => (
                <div key={field} className={styles.fieldGroup}>
                  <div className={`${styles.shimmer} ${styles.fieldLabel}`} />
                  <div className={`${styles.shimmer} ${styles.inputBox}`} />
                </div>
              ))}

              {/* Textarea Tujuan Pemesanan */}
              <div className={styles.fieldGroup}>
                <div className={`${styles.shimmer} ${styles.fieldLabel}`} />
                <div className={`${styles.shimmer} ${styles.textareaBox}`} />
              </div>

              {/* Input Kode Marketing */}
              <div className={styles.fieldGroup}>
                <div
                  className={`${styles.shimmer} ${styles.fieldLabel} ${styles.labelWide}`}
                />
                <div className={`${styles.shimmer} ${styles.inputBox}`} />
              </div>

              {/* Textarea Permintaan Tambahan */}
              <div className={styles.fieldGroup}>
                <div className={`${styles.shimmer} ${styles.fieldLabel}`} />
                <div className={`${styles.shimmer} ${styles.textareaBox}`} />
              </div>
            </div>

            {/* Tombol Lanjut */}
            <div className={`${styles.shimmer} ${styles.nextBtn}`} />
          </div>
        </div>

        {/* Kolom Kanan (Rincian Bookingan Summary Card) */}
        <div className={styles.rightColumn}>
          <div className={styles.card}>
            <div className={`${styles.shimmer} ${styles.summaryHeader}`} />

            <div className={styles.divider} />

            {/* Item Ruangan */}
            <div className={styles.itemRow}>
              <div className={`${styles.shimmer} ${styles.itemThumb}`} />
              <div className={styles.itemMeta}>
                <div className={`${styles.shimmer} ${styles.itemName}`} />
                <div
                  className={`${styles.shimmer} ${styles.itemName} ${styles.shortName}`}
                />
                <div className={`${styles.shimmer} ${styles.itemCategory}`} />
              </div>
              <div className={`${styles.shimmer} ${styles.itemPrice}`} />
            </div>

            <div className={styles.divider} />

            {/* Banner Estimasi Bookingan */}
            <div className={`${styles.shimmer} ${styles.estimateBanner}`} />
          </div>
        </div>
      </div>
    </div>
  );
}