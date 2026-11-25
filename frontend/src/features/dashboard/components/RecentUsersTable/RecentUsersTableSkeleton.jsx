import parentStyles from './RecentUsersTable.module.css';
import styles from './RecentUsersTableSkeleton.module.css';

export default function RecentUsersTableSkeleton({ rows = 5 }) {
  return (
    <div className={parentStyles.card}>
      {/* Header Tetap Asli */}
      <div className={parentStyles.header}>
        <h3>Pengguna Terbaru</h3>
        <button type="button" className={parentStyles.viewAllBtn} disabled>
          Lihat Semua
        </button>
      </div>

      {/* Tabel dengan Header Tetap Asli & Isi Skeleton */}
      <div className={parentStyles.tableWrapper}>
        <table className={parentStyles.table}>
          <thead>
            <tr>
              <th>ID / NAMA</th>
              <th>ROLE</th>
              <th>STATUS</th>
              <th>TANGGAL</th>
              <th>AKSI</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }).map((_, index) => (
              <tr key={index}>
                {/* ID / Nama (Avatar + ID + Nama) */}
                <td>
                  <div className={parentStyles.userCell}>
                    <div className={`${styles.shimmer} ${styles.avatar}`} />
                    <div className={parentStyles.userText}>
                      <div className={`${styles.shimmer} ${styles.userId}`} />
                      <div
                        className={`${styles.shimmer} ${styles.userName}`}
                      />
                    </div>
                  </div>
                </td>

                {/* Role */}
                <td>
                  <div className={`${styles.shimmer} ${styles.roleText}`} />
                </td>

                {/* Status Badge */}
                <td>
                  <div className={`${styles.shimmer} ${styles.statusPill}`} />
                </td>

                {/* Tanggal */}
                <td>
                  <div className={`${styles.shimmer} ${styles.dateText}`} />
                </td>

                {/* Aksi */}
                <td>
                  <div className={`${styles.shimmer} ${styles.actionIcon}`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}