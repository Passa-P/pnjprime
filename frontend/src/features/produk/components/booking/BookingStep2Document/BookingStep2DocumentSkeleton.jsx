import Card from '@/components/ui/Card/Card';
import styles from './BookingStep2DocumentSkeleton.module.css';

export default function BookingStep2DocumentSkeleton() {
  return (
    <Card variant="noBorder" className={styles.wrapperCard}>
      {/* 1. Header Judul & Subjudul */}
      <div className={`${styles.shimmer} ${styles.mainTitle}`} />
      <div className={`${styles.shimmer} ${styles.subtitle}`} />

      {/* 2. Alert Banner ("Data booking berhasil disimpan.") */}
      <div className={`${styles.shimmer} ${styles.alertBanner}`} />

      {/* 3. Section Tipe Pemesanan */}
      <div className={`${styles.shimmer} ${styles.sectionHeading}`} />

      <div className={styles.typeGrid}>
        {[1, 2].map((item) => (
          <div key={item} className={styles.typeCard}>
            <div className={styles.typeCardTop}>
              <div className={`${styles.shimmer} ${styles.typeIconBox}`} />
              <div className={styles.typeTextGroup}>
                <div className={`${styles.shimmer} ${styles.typeTitle}`} />
                <div className={`${styles.shimmer} ${styles.typeSub}`} />
              </div>
            </div>
            <div className={`${styles.shimmer} ${styles.typeRequirement}`} />
          </div>
        ))}
      </div>

      {/* 4. Info Box ("Tentang Verifikasi Dokumen:") */}
      <div className={styles.infoBox}>
        <div className={styles.infoHeader}>
          <div className={`${styles.shimmer} ${styles.infoIcon}`} />
          <div className={`${styles.shimmer} ${styles.infoTitle}`} />
        </div>
        <div className={styles.infoList}>
          <div className={`${styles.shimmer} ${styles.infoLine}`} />
          <div
            className={`${styles.shimmer} ${styles.infoLine} ${styles.lineLong}`}
          />
          <div
            className={`${styles.shimmer} ${styles.infoLine} ${styles.lineMedium}`}
          />
          <div
            className={`${styles.shimmer} ${styles.infoLine} ${styles.lineMedium}`}
          />
        </div>
      </div>

      {/* 5. Action Buttons Row */}
      <div className={styles.actionRow}>
        <div className={`${styles.shimmer} ${styles.backBtn}`} />
        <div className={`${styles.shimmer} ${styles.nextBtn}`} />
      </div>
    </Card>
  );
}