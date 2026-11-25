import parentStyles from './OrderStep2Payment.module.css';
import styles from './OrderStep2PaymentSkeleton.module.css';

export default function OrderStep2PaymentSkeleton({ isManual = false }) {
  return (
    <>
      {/* 1. Header Bank & Status Badge */}
      <div className={parentStyles.vaHeader}>
        <div className={parentStyles.bankMeta}>
          <div className={`${styles.shimmer} ${styles.bankIcon}`} />
          <div className={styles.bankTitleGroup}>
            <div className={`${styles.shimmer} ${styles.bankTitle}`} />
            <div className={`${styles.shimmer} ${styles.bankSubtitle}`} />
          </div>
        </div>
        <div className={`${styles.shimmer} ${styles.statusBadge}`} />
      </div>

      {/* 2. Bill Grid (Total Tagihan & Batas Waktu) */}
      <div className={parentStyles.billGrid}>
        <div className={parentStyles.billCard}>
          <div className={`${styles.shimmer} ${styles.smallLabel}`} />
          <div className={`${styles.shimmer} ${styles.billAmount}`} />
        </div>
        <div className={parentStyles.statusCard}>
          <div className={`${styles.shimmer} ${styles.mediumLabel}`} />
          <div className={`${styles.shimmer} ${styles.timerAmount}`} />
        </div>
      </div>

      {/* 3. Nomor Virtual Account / Rekening */}
      <div className={parentStyles.vaNumberSection}>
        <div className={`${styles.shimmer} ${styles.sectionLabel}`} />
        <div className={parentStyles.vaInputWrapper}>
          <div className={`${styles.shimmer} ${styles.vaNumber}`} />
          <div className={`${styles.shimmer} ${styles.copyBtn}`} />
        </div>
      </div>

      {/* 4. Instruksi Singkat */}
      <div className={parentStyles.instructionBox}>
        <div className={`${styles.shimmer} ${styles.instructionTitle}`} />
        <div className={`${styles.shimmer} ${styles.instructionLine}`} />
        <div
          className={`${styles.shimmer} ${styles.instructionLine} ${styles.shortLine}`}
        />
      </div>

      {/* 5. Upload Bukti (Khusus Transfer Manual) */}
      {isManual && (
        <div className={parentStyles.uploadSection}>
          <div className={`${styles.shimmer} ${styles.uploadLabel}`} />
          <div className={`${styles.shimmer} ${styles.dropzoneBox}`} />
        </div>
      )}

      {/* 6. Mini Summary Grid (No Pesanan, Metode Pembayaran, Pengiriman) */}
      <div className={parentStyles.miniSummaryGrid}>
        {[1, 2, 3].map((item) => (
          <div key={item} className={parentStyles.summaryItem}>
            <div className={`${styles.shimmer} ${styles.summaryLabel}`} />
            <div className={`${styles.shimmer} ${styles.summaryValue}`} />
          </div>
        ))}
      </div>

      {/* 7. Action Row (Tombol Kembali & Status/Konfirmasi) */}
      <div className={parentStyles.actionRow}>
        <div className={`${styles.shimmer} ${styles.backBtn}`} />
        <div className={`${styles.shimmer} ${styles.rightAction}`} />
      </div>
    </>
  );
}