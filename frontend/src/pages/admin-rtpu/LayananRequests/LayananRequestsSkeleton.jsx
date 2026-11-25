import pageStyles from './LayananRequests.module.css'; 
import styles from './LayananRequestsSkeleton.module.css';

export default function LayananRequestsSkeleton({ rows = 5 }) {
  return (
    <div className={pageStyles.container}>
      <div className={pageStyles.cardContainer}>
        {/* 1. Filter Bar Skeleton */}
        <div className={styles.filterWrapper}>
          {/* Baris 1: Search Bar, Tombol Reset & Total Katalog */}
          <div className={styles.topRow}>
            <div className={`${styles.shimmer} ${styles.searchInput}`} />
            <div className={`${styles.shimmer} ${styles.resetBtn}`} />
            <div className={`${styles.shimmer} ${styles.totalText}`} />
          </div>

          {/* Baris 2: 5 Category Chips & 2 Dropdown Filter */}
          <div className={styles.bottomRow}>
            <div className={styles.chipsGroup}>
              <div className={`${styles.shimmer} ${styles.chipShort}`} />
              <div className={`${styles.shimmer} ${styles.chipMedium}`} />
              <div className={`${styles.shimmer} ${styles.chipShort}`} />
              <div className={`${styles.shimmer} ${styles.chipWide}`} />
              <div className={`${styles.shimmer} ${styles.chipMedium}`} />
            </div>

            <div className={styles.dropdownGroup}>
              <div className={`${styles.shimmer} ${styles.dropdownInput}`} />
              <div className={`${styles.shimmer} ${styles.dropdownInput}`} />
            </div>
          </div>
        </div>

        {/* 2. Table Skeleton (Header Netral + 5 Baris Konten) */}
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

                  {/* Produk (Thumb + Title + Lokasi + Date Badge) */}
                  <td>
                    <div className={styles.produkCell}>
                      <div className={`${styles.shimmer} ${styles.thumb}`} />
                      <div className={styles.produkMeta}>
                        <div
                          className={`${styles.shimmer} ${styles.produkTitle}`}
                        />
                        <div
                          className={`${styles.shimmer} ${styles.produkLocation}`}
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
                      <div
                        className={`${styles.shimmer} ${styles.accountDash}`}
                      />
                    </div>
                  </td>

                  {/* Aksi (1 Tombol Detail) */}
                  <td>
                    <div className={styles.actionCell}>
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