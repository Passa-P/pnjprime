import { CheckCircle2, AlertCircle } from 'lucide-react';
import avatarPlaceholder from '@/assets/images/avatar-placeholder.png';
import styles from './UserActivityLogTable.module.css';

export default function UserActivityLogTable({ logs = [], onViewDetail }) {
  const renderActivityIcon = (type) => {
    switch (type) {
      case 'green':
        return (
          <div className={`${styles.statusIcon} ${styles.iconGreen}`}>
            <CheckCircle2 size={16} />
          </div>
        );
      case 'red':
        return (
          <div className={`${styles.statusIcon} ${styles.iconRed}`}>
            <AlertCircle size={16} />
          </div>
        );
      case 'blue':
      default:
        return (
          <div className={`${styles.statusIcon} ${styles.iconBlue}`}>
            <CheckCircle2 size={16} />
          </div>
        );
    }
  };

  return (
    <div className={styles.tableResponsive}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>WAKTU</th>
            <th>ID</th>
            <th>PELAKU</th>
            <th>AKTIVITAS TERAKHIR</th>
          </tr>
        </thead>
        <tbody>
          {logs.length > 0 ? (
            logs.map((log) => (
              <tr key={log.id}>
                <td>
                  <div className={styles.timeCell}>
                    <span className={styles.bold}>{log.date}</span>
                    <span className={styles.subText}>{log.time}</span>
                  </div>
                </td>

                <td>
                  <span className={styles.bold}>{log.code || log.id}</span>
                </td>

                <td>
                  <div className={styles.userCell}>
                    <img
                      src={log.user?.avatar || avatarPlaceholder}
                      alt={log.user?.name || 'User'}
                      className={styles.avatar}
                    />
                    <div className={styles.userText}>
                      <span className={styles.userName}>{log.user?.name || 'Sistem'}</span>
                      <span className={styles.userEmail}>{log.user?.email || '-'}</span>
                    </div>
                  </div>
                </td>

                {/* Aktivitas Terakhir */}
                <td>
                  <div className={styles.activityCellWrapper}>
                    <div className={styles.activityMainGroup}>
                      {renderActivityIcon(log.statusType)}
                      <div className={styles.actionCellGroup}>
                        <span className={styles.bold}>{log.action}</span>
                        <span className={styles.subText}>{log.target}</span>
                      </div>
                    </div>
                    {log.relativeTime && (
                      <span className={styles.relativeTimeText}>
                        {log.relativeTime}
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} style={{ textAlign: 'center', padding: '32px', color: '#6b7280' }}>
                Tidak ada log aktivitas yang ditemukan.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
