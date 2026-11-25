import { CheckCircle2, AlertCircle } from 'lucide-react';

import avatarPlaceholder from '@/assets/images/avatar-placeholder.png';
import UserActivityLogTableSkeleton from './UserActivityLogTableSkeleton';

import styles from './UserActivityLogTable.module.css';

export default function UserActivityLogTable({
  logs = [],
  onViewDetail,
  isLoading = false,
  isInView = false,
  animationDelay = 0,
}) {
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

  if (isLoading) {
    return <UserActivityLogTableSkeleton />;
  }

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
            logs.map((log, index) => (
              <tr
                key={log.id}
                className={`${styles.animatedRow} ${
                  isInView ? 'slide-down' : ''
                }`}
                style={{
                  animationDelay: `${animationDelay + index * 0.15}s`,
                }}
              >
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
                      <span className={styles.userName}>
                        {log.user?.name || 'Sistem'}
                      </span>
                      <span className={styles.userEmail}>
                        {log.user?.email || '-'}
                      </span>
                    </div>
                  </div>
                </td>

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
              <td
                colSpan={4}
                style={{
                  textAlign: 'center',
                  padding: '32px',
                  color: '#6b7280',
                }}
              >
                Tidak ada log aktivitas yang ditemukan.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
