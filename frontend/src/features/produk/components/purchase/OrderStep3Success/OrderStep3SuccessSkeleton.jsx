import Card from '@/components/ui/Card/Card';
import parentStyles from './OrderStep3Success.module.css';
import styles from './OrderStep3SuccessSkeleton.module.css';

export default function OrderStep3SuccessSkeleton({
  isAdmin = false,
  isDirektur = false,
}) {
  return (
    <div className={parentStyles.stepContainer}>
      {/* 1. Hero Card Skeleton */}
      <Card variant="softGradient" className={parentStyles.heroCard}>
        <div className={`${styles.shimmer} ${styles.heroIcon}`} />
        <div className={`${styles.shimmer} ${styles.heroTitle}`} />
        <div className={`${styles.shimmer} ${styles.heroSubtitle}`} />
        <div
          className={`${styles.shimmer} ${styles.heroSubtitle} ${styles.heroSubtitleShort}`}
        />
        <div className={`${styles.shimmer} ${styles.statusPill}`} />

        {/* Summary Grid Box (Nomor Pesanan & Status Pemesanan) */}
        <div className={parentStyles.gridSummaryContainer}>
          <div className={parentStyles.summaryGridBox}>
            <div className={parentStyles.summaryItem}>
              <div className={`${styles.shimmer} ${styles.summaryMiniLabel}`} />
              <div className={styles.copySkeletonRow}>
                <div className={`${styles.shimmer} ${styles.orderCodeBig}`} />
                <div className={`${styles.shimmer} ${styles.copyMiniBtn}`} />
              </div>
            </div>

            <div className={parentStyles.summaryItem}>
              <div className={`${styles.shimmer} ${styles.summaryMiniLabel}`} />
              <div className={`${styles.shimmer} ${styles.approvalBadge}`} />
            </div>
          </div>
        </div>
      </Card>

      {/* 2. Detail Card Skeleton */}
      <Card variant="noBorder" className={parentStyles.detailCard}>
        {/* Baris 1: Nomor Pesanan & Tanggal Pesanan */}
        <div className={parentStyles.gridHeader}>
          <div>
            <div className={`${styles.shimmer} ${styles.labelHint}`} />
            <div className={`${styles.shimmer} ${styles.orderNumber}`} />
          </div>
          <div className={styles.rightAlignCol}>
            <div className={`${styles.shimmer} ${styles.labelHint}`} />
            <div className={`${styles.shimmer} ${styles.orderDate}`} />
          </div>
        </div>

        {/* Baris 2: Metode Pembayaran & Metode Pengiriman */}
        <div className={parentStyles.gridHeader}>
          <div className={parentStyles.metaItem}>
            <div className={`${styles.shimmer} ${styles.labelHintWide}`} />
            <div className={styles.metaValueRow}>
              <div className={`${styles.shimmer} ${styles.miniIcon}`} />
              <div className={`${styles.shimmer} ${styles.metaValue}`} />
            </div>
            <div className={`${styles.shimmer} ${styles.verifiedText}`} />
          </div>

          <div className={`${parentStyles.metaItem} ${styles.rightAlignCol}`}>
            <div className={`${styles.shimmer} ${styles.labelHintWide}`} />
            <div className={styles.metaValueRow}>
              <div className={`${styles.shimmer} ${styles.miniIcon}`} />
              <div className={`${styles.shimmer} ${styles.metaValueShort}`} />
            </div>
          </div>
        </div>

        {/* Alamat Pengiriman */}
        <div className={parentStyles.addressSection}>
          <div className={`${styles.shimmer} ${styles.labelHintWide}`} />
          <div className={`${styles.shimmer} ${styles.addressName}`} />
          <div className={`${styles.shimmer} ${styles.addressPhone}`} />
          <div className={`${styles.shimmer} ${styles.addressFull}`} />
        </div>

        {/* Catatan */}
        <div className={parentStyles.notesSection}>
          <div className={`${styles.shimmer} ${styles.labelHintShort}`} />
          <div className={`${styles.shimmer} ${styles.notesLine}`} />
        </div>

        {/* Banner Informasi */}
        <div className={styles.infoBannerSkeleton}>
          <div className={`${styles.shimmer} ${styles.infoBannerIcon}`} />
          <div className={styles.infoBannerTextGroup}>
            <div className={`${styles.shimmer} ${styles.infoBannerTitle}`} />
            <div className={`${styles.shimmer} ${styles.infoBannerDesc}`} />
          </div>
        </div>

        {/* Action Row */}
        <div className={parentStyles.actionRow}>
          {isAdmin || isDirektur ? (
            <>
              <div className={`${styles.shimmer} ${styles.actionBtnOutline}`} />
              <div className={styles.adminActionSkeleton}>
                <div className={`${styles.shimmer} ${styles.actionBtn}`} />
                {isAdmin && (
                  <div className={`${styles.shimmer} ${styles.actionBtn}`} />
                )}
              </div>
            </>
          ) : (
            <>
              <div className={`${styles.shimmer} ${styles.actionBtn}`} />
              <div className={`${styles.shimmer} ${styles.actionBtnSmall}`} />
            </>
          )}
        </div>
      </Card>
    </div>
  );
}