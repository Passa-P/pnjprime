import tableStyles from './UserActivityLogTable.module.css';
import styles from './UserActivityLogTableSkeleton.module.css';

export default function UserActivityLogTableSkeleton({ rows = 5 }) {
  return (
    <div className={tableStyles.tableResponsive}>
      <table className={tableStyles.table}>
        <thead>
          <tr>
            <th>WAKTU</th>
            <th>ID</th>
            <th>PELAKU</th>
            <th>AKTIVITAS TERAKHIR</th>
          </tr>
        </thead>

        <tbody>
          {Array.from({ length: rows }).map((_, index) => (
            <tr key={index}>
              {/* WAKTU (Tanggal + Jam) */}
              <td>
                <div className={tableStyles.timeCell}>
                  <div className={`${styles.shimmer} ${styles.dateText}`} />
                  <div className={`${styles.shimmer} ${styles.timeText}`} />
                </div>
              </td>

              {/* ID */}
              <td>
                <div className={`${styles.shimmer} ${styles.codeText}`} />
              </td>

              {/* PELAKU (Avatar + Nama + Email) */}
              <td>
                <div className={tableStyles.userCell}>
                  <div className={`${styles.shimmer} ${styles.avatar}`} />
                  <div className={tableStyles.userText}>
                    <div className={`${styles.shimmer} ${styles.userName}`} />
                    <div className={`${styles.shimmer} ${styles.userEmail}`} />
                  </div>
                </div>
              </td>

              {/* AKTIVITAS TERAKHIR (Ikon Status + Judul & Target + Relative Time) */}
              <td>
                <div className={tableStyles.activityCellWrapper}>
                  <div className={tableStyles.activityMainGroup}>
                    <div
                      className={`${styles.shimmer} ${styles.statusCircle}`}
                    />
                    <div className={tableStyles.actionCellGroup}>
                      <div
                        className={`${styles.shimmer} ${styles.actionTitle}`}
                      />
                      <div
                        className={`${styles.shimmer} ${styles.actionTarget}`}
                      />
                    </div>
                  </div>

                  <div
                    className={`${styles.shimmer} ${styles.relativeTimeText}`}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}