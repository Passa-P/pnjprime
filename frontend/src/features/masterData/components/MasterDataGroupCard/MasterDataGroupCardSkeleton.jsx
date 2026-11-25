import parentStyles from './MasterDataGroupCard.module.css';
import styles from './MasterDataGroupCardSkeleton.module.css';

export default function MasterDataGroupCardSkeleton({ rows = 4 }) {
  return (
    <div className={parentStyles.card}>
      {/* Card Header */}
      <div className={parentStyles.cardHeader}>
        <div className={parentStyles.headerText}>
          <div className={`${styles.shimmer} ${styles.titlePlaceholder}`} />
          <div className={`${styles.shimmer} ${styles.subtitlePlaceholder}`} />
        </div>

        <div className={`${styles.shimmer} ${styles.addBtnPlaceholder}`} />
      </div>

      {/* Mini Table (Header Netral + Skeleton) */}
      <div className={parentStyles.tableResponsive}>
        <table className={parentStyles.table}>
          <thead>
            <tr className={styles.neutralHeaderRow}>
              <th className={parentStyles.colNo}>
                <div className={`${styles.shimmer} ${styles.thLineShort}`} />
              </th>
              <th>
                <div className={`${styles.shimmer} ${styles.thLineWide}`} />
              </th>
              <th>
                <div className={`${styles.shimmer} ${styles.thLineMedium}`} />
              </th>
              <th className={parentStyles.right}>
                <div
                  className={`${styles.shimmer} ${styles.thLineShort} ${styles.thRight}`}
                />
              </th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }).map((_, index) => (
              <tr key={index}>
                {/* NO */}
                <td className={parentStyles.noCell}>
                  <div className={`${styles.shimmer} ${styles.noText}`} />
                </td>

                {/* NAMA DATA */}
                <td>
                  <div
                    className={`${styles.shimmer} ${
                      index % 2 === 0 ? styles.nameWide : styles.nameNormal
                    }`}
                  />
                </td>

                {/* STATUS */}
                <td>
                  <div className={`${styles.shimmer} ${styles.statusText}`} />
                </td>

                {/* AKSI (2 Ikon) */}
                <td>
                  <div className={parentStyles.actionCell}>
                    <div className={`${styles.shimmer} ${styles.actionIcon}`} />
                    <div className={`${styles.shimmer} ${styles.actionIcon}`} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Card Footer */}
      <div className={parentStyles.cardFooter}>
        <div className={`${styles.shimmer} ${styles.footerPlaceholder}`} />
      </div>
    </div>
  );
}
