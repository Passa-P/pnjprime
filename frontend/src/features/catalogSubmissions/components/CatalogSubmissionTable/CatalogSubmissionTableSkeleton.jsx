import styles from './CatalogSubmissionTableSkeleton.module.css';

export default function CatalogSubmissionTableSkeleton({ rows = 5 }) {
  return (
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

              {/* Aksi (Tombol Detail) */}
              <td>
                <div className={styles.actionCell}>
                  <div className={`${styles.shimmer} ${styles.detailBtn}`} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}