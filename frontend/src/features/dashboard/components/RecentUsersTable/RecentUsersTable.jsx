import { useNavigate } from 'react-router-dom';
import { SquarePen } from 'lucide-react';
import RecentUsersTableSkeleton from './RecentUsersTableSkeleton';
import Badge from '@/components/ui/Badge/Badge';
import { ROUTES } from '@/constants/routes.constants';
import avatarPlaceholder from '@/assets/images/avatar-placeholder.png';
import styles from './RecentUsersTable.module.css';

export default function RecentUsersTable({
  users = [],
  loading = false,
  isInView = false,
  animationDelay = 0,
}) {
  const navigate = useNavigate();

  if (loading) {
    return <RecentUsersTableSkeleton />;
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>Pengguna Terbaru</h3>
        <button
          className={styles.viewAllBtn}
          onClick={() => navigate(ROUTES.USER_MANAGEMENT)}
        >
          Lihat Semua
        </button>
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
            {users.length > 0 ? (
              users.slice(0, 5).map((user, index) => (
                <tr
                  key={user.id}
                  className={`${styles.animatedRow} ${
                    isInView ? 'slide-down' : ''
                  }`}
                  style={{
                    animationDelay: `${animationDelay + index * 0.15}s`,
                  }}
                >
                  <td>
                    <div className={styles.userCell}>
                      <img
                        src={user.avatar || avatarPlaceholder}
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
                    <button
                      className={styles.actionBtn}
                      title="Edit Pengguna"
                      onClick={() =>
                        navigate(
                          ROUTES.USER_EDIT.replace(
                            ':id',
                            user.raw_id || user.id
                          )
                        )
                      }
                    >
                      <SquarePen size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  style={{
                    textAlign: 'center',
                    padding: '24px',
                    color: '#6b7280',
                  }}
                >
                  Belum ada data pengguna terbaru.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
