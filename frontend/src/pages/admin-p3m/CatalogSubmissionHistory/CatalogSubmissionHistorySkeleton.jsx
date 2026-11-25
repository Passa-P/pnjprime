import pageStyles from './CatalogSubmissionHistory.module.css'; 
import styles from './CatalogSubmissionHistorySkeleton.module.css';

export default function CatalogSubmissionHistorySkeleton({ rows = 5 }) {
  return (
    <main className={pageStyles.container}>
      <section className={pageStyles.mainCard}>
        {/* 1. Filter Bar Skeleton */}
        <div className={styles.filterWrapper}>
          {/* Baris 1: Search Bar & Tombol Reset */}
          <div className={styles.searchRow}>
            <div className={`${styles.shimmer} ${styles.searchInput}`} />
            <div className={`${styles.shimmer} ${styles.resetBtn}`} />
          </div>

          {/* Baris 2: 5 Category Chips & Total Ajuan Katalog */}
          <div className={styles.bottomRow}>
            <div className={styles.chipsGroup}>
              <div className={`${styles.shimmer} ${styles.chipShort}`} />
              <div className={`${styles.shimmer} ${styles.chipMedium}`} />
              <div className={`${styles.shimmer} ${styles.chipShort}`} />
              <div className={`${styles.shimmer} ${styles.chipWide}`} />
              <div className={`${styles.shimmer} ${styles.chipMedium}`} />
            </div>

            <div className={`${styles.shimmer} ${styles.totalText}`} />
          </div>
        </div>

        {/* 2. Table Skeleton (Header Netral + 5 Baris) */}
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
                  <div className={`${styles.shimmer} ${styles.thLineWide}`} />
                </th>
                <th>
                  <div className={`${styles.shimmer} ${styles.thLineShort}`} />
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
                  {/* No Produk */}
                  <td>
                    <div className={`${styles.shimmer} ${styles.noProduk}`} />
                  </td>

                  {/* Produk (Thumb + Title) */}
                  <td>
                    <div className={styles.produkCell}>
                      <div className={`${styles.shimmer} ${styles.thumb}`} />
                      <div
                        className={`${styles.shimmer} ${styles.produkTitle}`}
                      />
                    </div>
                  </td>

                  {/* Tanggal Pengajuan */}
                  <td>
                    <div className={`${styles.shimmer} ${styles.dateBadge}`} />
                  </td>

                  {/* Status */}
                  <td>
                    <div className={`${styles.shimmer} ${styles.statusPill}`} />
                  </td>

                  {/* Aksi (Hapus + Detail) */}
                  <td>
                    <div className={styles.actionCell}>
                      <div
                        className={`${styles.shimmer} ${styles.deleteBtn}`}
                      />
                      <div
                        className={`${styles.shimmer} ${styles.detailBtn}`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}