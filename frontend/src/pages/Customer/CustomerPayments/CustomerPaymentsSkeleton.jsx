import pageStyles from './CustomerPayments.module.css'; 
import styles from './CustomerPaymentsSkeleton.module.css';

export default function CustomerPaymentsSkeleton({ rows = 5 }) {
  return (
    <div className={pageStyles.container}>
      {/* 1. Stat Cards Grid (4 Kartu Statistik) */}
      <div className={pageStyles.statGrid}>
        {[1, 2, 3, 4].map((card) => (
          <div key={card} className={styles.statCard}>
            <div className={styles.statTop}>
              <div className={styles.statInfo}>
                <div className={`${styles.shimmer} ${styles.statTitle}`} />
                <div className={`${styles.shimmer} ${styles.statCount}`} />
              </div>
              <div className={`${styles.shimmer} ${styles.statIcon}`} />
            </div>
            <div className={styles.statDivider} />
            <div className={`${styles.shimmer} ${styles.statSubtext}`} />
          </div>
        ))}
      </div>

      {/* 2. Main Card Container (Filter Bar + Table) */}
      <div className={pageStyles.cardContainer}>
        {/* Filter Bar Skeleton */}
        <div className={styles.filterWrapper}>
          {/* Baris 1: Full-width Search Bar */}
          <div className={styles.searchRow}>
            <div className={`${styles.shimmer} ${styles.searchInput}`} />
          </div>

          {/* Baris 2: 5 Category Chips & Total Katalog */}
          <div className={styles.chipsRow}>
            <div className={styles.chipsGroup}>
              <div className={`${styles.shimmer} ${styles.chipShort}`} />
              <div className={`${styles.shimmer} ${styles.chipMedium}`} />
              <div className={`${styles.shimmer} ${styles.chipShort}`} />
              <div className={`${styles.shimmer} ${styles.chipWide}`} />
              <div className={`${styles.shimmer} ${styles.chipMedium}`} />
            </div>
            <div className={`${styles.shimmer} ${styles.totalCatalogText}`} />
          </div>
        </div>

        {/* Table Skeleton (Header Netral + 5 Baris Konten) */}
        <div className={styles.tableResponsive}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>
                  <div className={`${styles.shimmer} ${styles.thLine}`} />
                </th>
                <th>
                  <div className={`${styles.shimmer} ${styles.thLineShort}`} />
                </th>
                <th>
                  <div className={`${styles.shimmer} ${styles.thLine}`} />
                </th>
                <th>
                  <div className={`${styles.shimmer} ${styles.thLineShort}`} />
                </th>
                <th>
                  <div className={`${styles.shimmer} ${styles.thLine}`} />
                </th>
                <th className={styles.right}>
                  <div
                    className={`${styles.shimmer} ${styles.thLineShort} ${styles.thRight}`}
                  />
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: rows }).map((_, index) => (
                <tr key={index}>
                  {/* No Pesanan */}
                  <td>
                    <div className={`${styles.shimmer} ${styles.bookingNo}`} />
                  </td>

                  {/* Produk */}
                  <td>
                    <div className={styles.produkCell}>
                      <div className={`${styles.shimmer} ${styles.thumb}`} />
                      <div className={styles.produkMeta}>
                        <div
                          className={`${styles.shimmer} ${styles.produkTitle}`}
                        />
                        <div
                          className={`${styles.shimmer} ${styles.produkSub}`}
                        />
                        <div
                          className={`${styles.shimmer} ${styles.dateBadge}`}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Total Harga */}
                  <td>
                    <div className={`${styles.shimmer} ${styles.priceText}`} />
                  </td>

                  {/* Status */}
                  <td>
                    <div className={`${styles.shimmer} ${styles.statusPill}`} />
                  </td>

                  {/* Pembayaran */}
                  <td>
                    <div className={styles.paymentCol}>
                      <div
                        className={`${styles.shimmer} ${styles.paymentPill}`}
                      />
                      <div
                        className={`${styles.shimmer} ${styles.bankName}`}
                      />
                    </div>
                  </td>

                  {/* Aksi */}
                  <td>
                    <div className={styles.actionCell}>
                      <div
                        className={`${styles.shimmer} ${styles.actionBtnPrimary}`}
                      />
                      <div
                        className={`${styles.shimmer} ${styles.actionBtnDetail}`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}