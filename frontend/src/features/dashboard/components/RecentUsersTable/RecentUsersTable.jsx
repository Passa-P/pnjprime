import { SquarePen } from 'lucide-react';
import Badge from '@/components/ui/Badge/Badge';
import styles from './RecentUsersTable.module.css';

export default function RecentUsersTable({ users = [] }) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>Pengguna Terbaru</h3>
        <button className={styles.viewAllBtn}>Lihat Semua</button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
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
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className={styles.userCell}>
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className={styles.avatar}
                    />
                    <div className={styles.userText}>
                      <span className={styles.userId}>{user.id}</span>
                      <span className={styles.userName}>{user.name}</span>
                    </div>
                  </div>
                </td>
                <td className={styles.roleCell}>{user.role}</td>
                <td>
                  <Badge
                    variant={user.status === 'active' ? 'success' : 'danger'}
                  >
                    {user.status === 'active' ? 'Aktif' : 'Nonaktif'}
                  </Badge>
                </td>
                <td className={styles.dateCell}>{user.date}</td>
                <td>
                  <button className={styles.actionBtn}>
                    <SquarePen size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
