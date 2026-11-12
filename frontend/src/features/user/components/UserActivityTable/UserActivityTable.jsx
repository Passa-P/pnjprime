import styles from './UserActivityTable.module.css';

export default function UserActivityTable({ activities = [] }) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>Riwayat Aktivitas</h3>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>WAKTU</th>
              <th>AKTIVITAS</th>
              <th>KETERANGAN</th>
              <th>HASIL</th>
            </tr>
          </thead>
          <tbody>
            {activities.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--color-subtitle)' }}>
                  Belum ada catatan aktivitas.
                </td>
              </tr>
            ) : (
              activities.map((act) => (
                <tr key={act.id}>
                  <td className={styles.dateCell}>{act.waktu}</td>
                  <td className={styles.bold}>{act.aktivitas}</td>
                  <td className={styles.descCell}>{act.keterangan}</td>
                  <td>
                    <span
                      className={
                        act.hasil === 'Berhasil'
                          ? styles.successText
                          : styles.failedText
                      }
                    >
                      {act.hasil}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className={styles.footer}>
        <button className={styles.viewAllBtn}>Lihat Semua Aktivitas</button>
      </div>
    </div>
  );
}
