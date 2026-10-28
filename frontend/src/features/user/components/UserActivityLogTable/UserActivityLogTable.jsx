import { Eye } from 'lucide-react';
import Badge from '@/components/ui/Badge/Badge';
import styles from './UserActivityLogTable.module.css';

export default function UserActivityLogTable({ logs = [], onViewDetail }) {
  return (
    <div className={styles.tableResponsive}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>WAKTU</th>
            <th>PELAKU</th>
            <th>AKTIVITAS</th>
            <th>MODUL</th>
            <th>HASIL</th>
            <th className={styles.right}>AKSI</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log.id}>
              <td>
                <div className={styles.timeCell}>
                  <span className={styles.bold}>{log.date}</span>
                  <span className={styles.subText}>{log.time}</span>
                </div>
              </td>
              <td>
                <div className={styles.userCell}>
                  <img
                    src={log.user.avatar}
                    alt={log.user.name}
                    className={styles.avatar}
                  />
                  <div className={styles.userText}>
                    <span className={styles.userName}>{log.user.name}</span>
                    <span className={styles.userEmail}>{log.user.email}</span>
                  </div>
                </div>
              </td>
              <td>
                <div className={styles.actionCellGroup}>
                  <span className={styles.bold}>{log.action}</span>
                  <span className={styles.subText}>{log.target}</span>
                </div>
              </td>
              <td>
                <Badge variant={log.moduleVariant || 'cyan'}>
                  {log.module}
                </Badge>
              </td>
              <td>
                <span
                  className={
                    log.status === 'success'
                      ? styles.statusActive
                      : styles.statusInactive
                  }
                >
                  ● {log.status === 'success' ? 'Berhasil' : 'Gagal'}
                </span>
              </td>
              <td>
                <div className={styles.actionCell}>
                  <button
                    className={styles.iconBtnBlue}
                    title="Lihat Detail Log"
                    onClick={() => onViewDetail?.(log)}
                  >
                    <Eye size={18} />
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
