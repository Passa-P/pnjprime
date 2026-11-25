import tableStyles from './UserTable.module.css';
import styles from './UserTableSkeleton.module.css';

export default function UserTableSkeleton({ rows = 5 }) {
  return (
    <div className={tableStyles.tableResponsive}>
      <table className={tableStyles.table}>
        <thead>
          <tr>
            <th>ID PENGGUNA</th>
            <th>INFO PERSONAL</th>
            <th>ROLE</th>
            <th>STATUS</th>
            <th>DIBUAT</th>
            <th className={tableStyles.right}>AKSI</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, index) => (
            <tr key={index}>
              {/* ID Pengguna */}
              <td>
                <div className={`${styles.shimmer} ${styles.idText}`} />
              </td>

              {/* Info Personal (Avatar + Nama + Email) */}
              <td>
                <div className={tableStyles.userCell}>
                  <div className={`${styles.shimmer} ${styles.avatar}`} />
                  <div className={tableStyles.userText}>
                    <div className={`${styles.shimmer} ${styles.userName}`} />
                    <div className={`${styles.shimmer} ${styles.userEmail}`} />
                  </div>
                </div>
              </td>

              {/* Role Badge */}
              <td>
                <div className={`${styles.shimmer} ${styles.roleBadge}`} />
              </td>

              {/* Status */}
              <td>
                <div className={`${styles.shimmer} ${styles.statusText}`} />
              </td>

              {/* Dibuat */}
              <td>
                <div className={`${styles.shimmer} ${styles.dateText}`} />
              </td>

              {/* Aksi (4 Ikon) */}
              <td>
                <div className={tableStyles.actionCell}>
                  <div className={`${styles.shimmer} ${styles.actionIcon}`} />
                  <div className={`${styles.shimmer} ${styles.actionIcon}`} />
                  <div className={`${styles.shimmer} ${styles.actionIcon}`} />
                  <div className={`${styles.shimmer} ${styles.actionIcon}`} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}