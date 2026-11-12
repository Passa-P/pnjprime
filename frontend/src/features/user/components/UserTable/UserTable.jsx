import { useNavigate } from 'react-router-dom';
import { FaEye } from 'react-icons/fa';
import {
  FaPenToSquare,
  FaUserCheck,
  FaUserXmark,
  FaTrashCan,
} from 'react-icons/fa6';

import Badge from '@/components/ui/Badge/Badge';
import { ROUTES } from '@/constants/routes.constants';
import avatarPlaceholder from '@/assets/images/avatar-placeholder.png';
import styles from './UserTable.module.css';

/**
 * Menampilkan tabel pengguna dari data API backend.
 *
 * Properti user dari API:
 *  - id_user, nama_user, email, status ('aktif'/'nonaktif'), role?.nama_role,
 *    created_at, foto_ktp (dipakai sebagai avatar placeholder)
 */
export default function UserTable({
  users = [],
  isLoading,
  canEdit = true,
  canDelete = true,
  onToggleStatus,
  onDelete,
}) {
  const navigate = useNavigate();

  const handleGoToDetail = (userId) => {
    navigate(ROUTES.USER_DETAIL.replace(':id', userId));
  };

  const handleGoToEdit = (userId) => {
    navigate(ROUTES.USER_EDIT.replace(':id', userId));
  };

  const isActive = (status) => String(status).toLowerCase() === 'aktif';

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className={styles.tableResponsive}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID PENGGUNA</th>
              <th>INFO PERSONAL</th>
              <th>ROLE</th>
              <th>STATUS</th>
              <th>DIBUAT</th>
              <th className={styles.right}>AKSI</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>
                Memuat data...
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className={styles.tableResponsive}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>ID PENGGUNA</th>
            <th>INFO PERSONAL</th>
            <th>ROLE</th>
            <th>STATUS</th>
            <th>DIBUAT</th>
            <th className={styles.right}>AKSI</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>
                Tidak ada pengguna ditemukan.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id_user}>
                <td
                  className={`${styles.bold} ${styles.clickable}`}
                  onClick={() => handleGoToDetail(user.id_user)}
                >
                  {user.id_user}
                </td>
                <td>
                  <div
                    className={`${styles.userCell} ${styles.clickable}`}
                    onClick={() => handleGoToDetail(user.id_user)}
                  >
                    <img
                      src={avatarPlaceholder}
                      alt={user.nama_user}
                      className={styles.avatar}
                    />
                    <div className={styles.userText}>
                      <span className={styles.userName}>{user.nama_user}</span>
                      <span className={styles.userEmail}>{user.email}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <Badge variant="cyan">{user.role?.nama_role ?? '-'}</Badge>
                </td>
                <td>
                  <span
                    className={
                      isActive(user.status)
                        ? styles.statusActive
                        : styles.statusInactive
                    }
                  >
                    ● {isActive(user.status) ? 'Aktif' : 'Nonaktif'}
                  </span>
                </td>
                <td className={styles.dateCell}>{formatDate(user.created_at)}</td>
                <td>
                  <div className={styles.actionCell}>
                    <button
                      className={styles.iconBtnBlue}
                      title="Lihat Detail"
                      onClick={() => handleGoToDetail(user.id_user)}
                    >
                      <FaEye size={18} />
                    </button>
                    {canEdit && (
                      <button
                        className={styles.iconBtnPurple}
                        title="Edit User"
                        onClick={() => handleGoToEdit(user.id_user)}
                      >
                        <FaPenToSquare size={18} />
                      </button>
                    )}
                    {canEdit && (
                      <button
                        className={
                          isActive(user.status)
                            ? styles.iconBtnRed
                            : styles.iconBtnGreen
                        }
                        title={isActive(user.status) ? 'Nonaktifkan' : 'Aktifkan'}
                        onClick={() => onToggleStatus?.(user)}
                      >
                        {isActive(user.status) ? (
                          <FaUserXmark size={18} />
                        ) : (
                          <FaUserCheck size={18} />
                        )}
                      </button>
                    )}
                    {canDelete && (
                      <button
                        className={styles.iconBtnRed}
                        title="Hapus Pengguna"
                        onClick={() => onDelete?.(user.id_user)}
                      >
                        <FaTrashCan size={18} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
