import {
  FaPenToSquare,
  FaUserCheck,
  FaUserXmark,
  FaTrashCan,
} from 'react-icons/fa6';
import Badge from '@/components/ui/Badge/Badge';
import Pagination from '@/components/ui/Pagination/Pagination';
import styles from './RoleTable.module.css';

export default function RoleTable({
  roles = [],
  onEdit,
  onToggleStatus,
  onDelete,
  paginationProps,
  isInView = false,
}) {
  return (
    <div className={styles.tableResponsive}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>NAMA ROLE</th>
            <th>DESKRIPSI</th>
            <th className={styles.center}>JUMLAH PENGGUNA</th>
            <th className={styles.center}>JUMLAH PERMISSION</th>
            <th>STATUS</th>
            <th>TERAKHIR DIPERBARUI</th>
            <th className={styles.right}>AKSI</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((role, index) => (
            <tr
              key={role.id}
              className={`${styles.animatedRow} ${
                isInView ? 'slide-down' : ''
              }`}
              style={{
                animationDelay: `${index * 0.15}s`,
              }}
            >
              <td className={styles.bold}>{role.roleName}</td>
              <td className={styles.descCell}>{role.description}</td>
              <td className={`${styles.bold} ${styles.center}`}>
                {role.userCount.toLocaleString('id-ID')}
              </td>
              <td className={styles.center}>
                {role.permissionCount === 'Full Access' ? (
                  <Badge variant="green">Full Access</Badge>
                ) : (
                  <span className={styles.bold}>{role.permissionCount}</span>
                )}
              </td>
              <td>
                <span
                  className={
                    role.status === 'active'
                      ? styles.statusActive
                      : styles.statusInactive
                  }
                >
                  ● {role.status === 'active' ? 'Aktif' : 'Nonaktif'}
                </span>
              </td>
              <td className={styles.dateCell}>{role.updatedAt}</td>
              <td>
                <div className={styles.actionCell}>
                  <button
                    className={
                      role.status === 'active'
                        ? styles.iconBtnRed
                        : styles.iconBtnGreen
                    }
                    title={
                      role.status === 'active' ? 'Nonaktifkan' : 'Aktifkan'
                    }
                    onClick={() => onToggleStatus?.(role)}
                  >
                    {role.status === 'active' ? (
                      <FaUserXmark size={18} />
                    ) : (
                      <FaUserCheck size={18} />
                    )}
                  </button>
                  <button
                    className={styles.iconBtnPurple}
                    title="Edit Role"
                    onClick={() => onEdit?.(role)}
                  >
                    <FaPenToSquare size={18} />
                  </button>
                  {onDelete && role.roleName?.toLowerCase() !== 'super admin' && (
                    <button
                      className={styles.iconBtnRed}
                      title="Hapus Role"
                      onClick={() => onDelete?.(role)}
                    >
                      <FaTrashCan size={18} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {paginationProps && (
        <Pagination
          currentPage={paginationProps.currentPage}
          totalPages={paginationProps.totalPages}
          totalItems={paginationProps.totalItems}
          itemsPerPage={5}
          onPageChange={paginationProps.onPageChange}
          className={styles.paginationWrapper}
        />
      )}
    </div>
  );
}
