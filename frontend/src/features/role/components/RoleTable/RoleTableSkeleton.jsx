import tableStyles from './RoleTable.module.css';
import styles from './RoleTableSkeleton.module.css';

export default function RoleTableSkeleton({ rows = 5 }) {
  return (
    <div className={tableStyles.tableResponsive}>
      <table className={tableStyles.table}>
        <thead>
          <tr>
            <th>NAMA ROLE</th>
            <th>DESKRIPSI</th>
            <th className={tableStyles.center}>JUMLAH PENGGUNA</th>
            <th className={tableStyles.center}>JUMLAH PERMISSION</th>
            <th>STATUS</th>
            <th>TERAKHIR DIPERBARUI</th>
            <th className={tableStyles.right}>AKSI</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, index) => (
            <tr key={index}>
              {/* Nama Role */}
              <td>
                <div className={`${styles.shimmer} ${styles.roleName}`} />
              </td>

              {/* Deskripsi (2 Baris) */}
              <td>
                <div className={styles.descGroup}>
                  <div className={`${styles.shimmer} ${styles.descLine}`} />
                  <div
                    className={`${styles.shimmer} ${styles.descLine} ${styles.descShort}`}
                  />
                </div>
              </td>

              {/* Jumlah Pengguna */}
              <td>
                <div className={styles.centerCell}>
                  <div className={`${styles.shimmer} ${styles.countText}`} />
                </div>
              </td>

              {/* Jumlah Permission */}
              <td>
                <div className={styles.centerCell}>
                  <div
                    className={`${styles.shimmer} ${
                      index === 0 ? styles.badgePill : styles.countText
                    }`}
                  />
                </div>
              </td>

              {/* Status */}
              <td>
                <div className={`${styles.shimmer} ${styles.statusText}`} />
              </td>

              {/* Terakhir Diperbarui */}
              <td>
                <div className={`${styles.shimmer} ${styles.dateText}`} />
              </td>

              {/* Aksi (3 Ikon) */}
              <td>
                <div className={tableStyles.actionCell}>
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