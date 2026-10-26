import { useNavigate } from 'react-router-dom';
import { FaEye } from 'react-icons/fa';
import {
  FaPenToSquare,
  FaUserCheck,
  FaUserXmark,
  FaKey,
} from 'react-icons/fa6';

import Badge from '@/components/ui/Badge/Badge';
import { ROUTES } from '@/constants/routes.constants';
import styles from './UserTable.module.css';

export default function UserTable({
  users = [],
  onToggleStatus,
  onResetPassword,
}) {
  const navigate = useNavigate();

  const handleGoToDetail = (userId) => {
    navigate(ROUTES.USER_DETAIL.replace(':id', userId));
  };

  const handleGoToEdit = (userId) => {
    navigate(ROUTES.USER_EDIT.replace(':id', userId));
  };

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
          {users.map((user) => (
            <tr key={user.id}>
              <td
                className={`${styles.bold} ${styles.clickable}`}
                onClick={() => handleGoToDetail(user.id)}
              >
                {user.id}
              </td>
              <td>
                <div
                  className={`${styles.userCell} ${styles.clickable}`}
                  onClick={() => handleGoToDetail(user.id)}
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className={styles.avatar}
                  />
                  <div className={styles.userText}>
                    <span className={styles.userName}>{user.name}</span>
                    <span className={styles.userEmail}>{user.email}</span>
                  </div>
                </div>
              </td>
              <td>
                <Badge variant={user.roleVariant || 'cyan'}>{user.role}</Badge>
              </td>
              <td>
                <span
                  className={
                    user.status === 'active'
                      ? styles.statusActive
                      : styles.statusInactive
                  }
                >
                  ● {user.status === 'active' ? 'Aktif' : 'Nonaktif'}
                </span>
              </td>
              <td className={styles.dateCell}>{user.createdAt}</td>
              <td>
                <div className={styles.actionCell}>
                  <button
                    className={styles.iconBtnBlue}
                    title="Lihat Detail"
                    onClick={() => handleGoToDetail(user.id)}
                  >
                    <FaEye size={18} />
                  </button>
                  <button
                    className={styles.iconBtnPurple}
                    title="Edit User"
                    onClick={() => handleGoToEdit(user.id)}
                  >
                    <FaPenToSquare size={18} />
                  </button>
                  <button
                    className={
                      user.status === 'active'
                        ? styles.iconBtnRed
                        : styles.iconBtnGreen
                    }
                    title={
                      user.status === 'active' ? 'Nonaktifkan' : 'Aktifkan'
                    }
                    onClick={() => onToggleStatus?.(user)}
                  >
                    {user.status === 'active' ? (
                      <FaUserXmark size={18} />
                    ) : (
                      <FaUserCheck size={18} />
                    )}
                  </button>
                  <button
                    className={styles.iconBtnDark}
                    title="Reset Password"
                    onClick={() => onResetPassword?.(user)}
                  >
                    <FaKey size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
